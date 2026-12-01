import {supabase} from '@/integrations/supabase/client';
import type {Tables} from '@/integrations/supabase/types';
import {validateMemory} from './album-validation';
export type Photo = Tables<'memory_photos'> & {url: string; thumbUrl: string};
export type Memory = Tables<'memories'> & {photos: Photo[]};
export type PhotoItem = {key:string;kind:'existing';photo:Photo} | {key:string;kind:'new';file:File;url:string};

export async function loadAlbum() {
  const {data: couple,error} = await supabase.from('couples').select('*').maybeSingle();
  if(error) throw error;
  if(!couple) return {couple:null,memories:[] as Memory[],members:0};
  const [{data,error:memError},{count,error:memberError}] = await Promise.all([
    supabase.from('memories').select('*, memory_photos!memory_photos_memory_id_fkey(*)').eq('couple_id',couple.id).order('date_on',{ascending:false}),
    supabase.from('couple_members').select('*',{count:'exact',head:true}).eq('couple_id',couple.id),
  ]);
  if(memError || memberError) throw memError || memberError;
  const rows=(data ?? []).flatMap(m=>m.memory_photos);
  const urls=await signPaths(rows.flatMap(p=>p.thumb_path?[p.path,p.thumb_path]:[p.path]));
  const memories:Memory[]=(data ?? []).map(({memory_photos,...m})=>({...m,photos:[...memory_photos]
    .sort((a,b)=>a.position-b.position || a.created_at.localeCompare(b.created_at))
    .map(p=>{const url=urls.get(p.path) ?? '';return {...p,url,thumbUrl:(isFreshThumb(p.thumb_path) && urls.get(p.thumb_path!)) || url};})}));
  void backfillThumbs(memories);
  return {couple,memories,members:count ?? 0};
}

const URL_TTL=7*24*3600, CACHE_KEY='album-url-cache';
type UrlCache=Record<string,{u:string;e:number}>;
/** Reuses signed URLs across visits so the browser can serve photos from its cache. */
async function signPaths(paths:string[]) {
  const now=Date.now();let cache:UrlCache={};
  try{cache=JSON.parse(localStorage.getItem(CACHE_KEY) ?? '{}');}catch{/* ignore */}
  const out=new Map<string,string>();const missing:string[]=[];
  for(const p of paths){const c=cache[p];if(c && c.e>now+3600_000) out.set(p,c.u); else missing.push(p);}
  if(missing.length){
    const {data,error}=await supabase.storage.from('memories').createSignedUrls(missing,URL_TTL);
    if(error) throw error;
    data?.forEach(d=>{if(d.path && d.signedUrl){out.set(d.path,d.signedUrl);cache[d.path]={u:d.signedUrl,e:now+URL_TTL*1000};}});
  }
  const fresh:UrlCache={};for(const p of paths){const c=cache[p];if(c) fresh[p]=c;}
  try{localStorage.setItem(CACHE_KEY,JSON.stringify(fresh));}catch{/* ignore */}
  return out;
}
const isFreshThumb=(p:string|null)=>!!p && p.endsWith('_preview.jpg');
let backfilling=false;
/** One-time: creates small thumbnails for photos saved before thumbnails existed. */
async function backfillThumbs(memories:Memory[]) {
  if(backfilling) return;backfilling=true;
  try{
    for(const p of memories.flatMap(m=>m.photos).filter(p=>!isFreshThumb(p.thumb_path) && p.url)){
      try{
        const blob=await (await fetch(p.url)).blob();
        const thumb=await compress(blob,1200,0.85);
        const path=p.path.replace(/\.[^./]+$/,'')+'_preview.jpg';
        const up=await supabase.storage.from('memories').upload(path,thumb,{contentType:'image/jpeg',upsert:true});
        if(up.error) continue;
        await supabase.from('memory_photos').update({thumb_path:path}).eq('id',p.id);
        if(p.thumb_path) await supabase.storage.from('memories').remove([p.thumb_path]);
      }catch{/* skip */}
    }
  } finally {backfilling=false;}
}

/** Shrinks big phone photos before upload so saving is fast. */
async function compress(file:Blob,max=1920,quality=0.85):Promise<Blob> {
  try {
    const bmp=await createImageBitmap(file);
    const scale=Math.min(1,max/Math.max(bmp.width,bmp.height));
    const canvas=document.createElement('canvas');
    canvas.width=Math.round(bmp.width*scale);canvas.height=Math.round(bmp.height*scale);
    canvas.getContext('2d')!.drawImage(bmp,0,0,canvas.width,canvas.height);
    bmp.close();
    const blob=await new Promise<Blob|null>(r=>canvas.toBlob(r,'image/jpeg',quality));
    return blob && blob.size<file.size ? blob : file;
  } catch { return file; }
}

export async function saveMemory(coupleId:string,input:{country:string;date_on:string;note:string;rating:number|null},items:PhotoItem[],existing?:Memory) {
  validateMemory(input);
  const newItems=items.filter((i):i is Extract<PhotoItem,{kind:'new'}>=>i.kind==='new');
  if(newItems.some(i => !['image/jpeg','image/png','image/webp'].includes(i.file.type) || i.file.size > 25*1024*1024)) throw new Error('Wybierz zdjęcia JPG, PNG lub WebP.');
  const id=existing?.id ?? crypto.randomUUID();
  const uploaded=new Map<string,string>();const thumbs=new Map<string,string>();
  try {
    await Promise.all(newItems.map(async it=>{
      const [blob,thumb]=await Promise.all([compress(it.file),compress(it.file,1200,0.85)]);
      const ext=blob.type==='image/jpeg'?'jpg':it.file.type.split('/')[1];
      const base=`${coupleId}/${id}/${crypto.randomUUID()}`;
      const path=`${base}.${ext}`;const thumbPath=`${base}_preview.jpg`;
      const [a,b]=await Promise.all([
        supabase.storage.from('memories').upload(path,blob,{contentType:blob.type||it.file.type}),
        supabase.storage.from('memories').upload(thumbPath,thumb,{contentType:thumb.type||'image/jpeg'}),
      ]);
      if(a.error) throw a.error;
      if(!a.error) uploaded.set(it.key,path);
      if(!b.error) thumbs.set(it.key,thumbPath);
    }));
    const result=existing
      ? await supabase.from('memories').update(input).eq('id',id)
      : await supabase.from('memories').insert({...input,id,couple_id:coupleId});
    if(result.error) throw result.error;
    const rows=items.flatMap((it,position)=>it.kind==='new'?[{path:uploaded.get(it.key)!,thumb_path:thumbs.get(it.key) ?? null,memory_id:id,couple_id:coupleId,position}]:[]);
    if(rows.length) {
      const {error}=await supabase.from('memory_photos').insert(rows);
      if(error) { if(!existing) await supabase.from('memories').delete().eq('id',id); throw error; }
    }
  } catch(error) {
    if(uploaded.size) await supabase.storage.from('memories').remove([...uploaded.values(),...thumbs.values()]);
    throw error;
  }
  if(existing) {
    const kept=new Set(items.flatMap(i=>i.kind==='existing'?[i.photo.id]:[]));
    const removed=existing.photos.filter(p=>!kept.has(p.id));
    await Promise.all([
      ...removed.map(removePhoto),
      ...items.flatMap((it,position)=>it.kind==='existing' && it.photo.position!==position
        ? [supabase.from('memory_photos').update({position}).eq('id',it.photo.id).then(r=>{if(r.error) throw r.error;})] : []),
    ]);
  }
}
export async function removePhoto(photo:Photo) {
  const {error}=await supabase.storage.from('memories').remove(photo.thumb_path?[photo.path,photo.thumb_path]:[photo.path]);
  if(error) throw error;
  const result=await supabase.from('memory_photos').delete().eq('id',photo.id);
  if(result.error) throw result.error;
}
export async function removeMemory(memory:Memory) {
  if(memory.photos.length) {
    const {error}=await supabase.storage.from('memories').remove(memory.photos.flatMap(p=>p.thumb_path?[p.path,p.thumb_path]:[p.path]));
    if(error) throw error;
  }
  const {error}=await supabase.from('memories').delete().eq('id',memory.id);
  if(error) throw error;
}
