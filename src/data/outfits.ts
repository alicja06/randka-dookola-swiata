// Outfit suggestions per country. Multiple options per gender so there's always
// something do wyboru, gdy czegoś nie ma w szafie.
export const outfits: Record<string, { woman: string[]; man: string[] }> = {
  "Włochy": {
    woman: [
      "Czerwona sukienka midi, złote kolczyki, szpilki",
      "Białe lniane spodnie, jedwabna bluzka, sandały na korku",
      "Czarna dopasowana spódnica, top w paski, baleriny",
      "Kwiecista sukienka maxi, słomkowy kapelusz, espadryle",
    ],
    man: [
      "Lniana koszula, granatowe spodnie, mokasyny bez skarpetek",
      "Biały T-shirt, marynarka, jasne chinosy, sneakersy",
      "Pasiasta koszulka polo, beżowe spodnie, loafersy",
      "Granatowy sweter narzucony na ramiona, biała koszula, jeansy",
    ],
  },
  "Francja": {
    woman: [
      "Mała czarna, beret, czerwona szminka",
      "Pasiasta bluzka, jeansy mom-fit, baleriny, czerwona szminka",
      "Trencz, kaszmirowy sweter, ołówkowa spódnica, kozaki",
      "Jedwabna bluzka, czarne spodnie cygaretki, mokasyny",
    ],
    man: [
      "Pasiasta koszulka, ciemne jeansy, marynarka, szalik",
      "Biała koszula, granatowy sweter, beżowe spodnie, brogsy",
      "Czarny golf, marynarka, jeansy, sneakersy",
      "Trencz, koszula oxford, ciemne chinosy, mokasyny",
    ],
  },
  "Japonia": {
    woman: [
      "Minimalistyczna sukienka w czerni lub yukata",
      "Biała koszula oversize, czarne szerokie spodnie, sneakersy",
      "Plisowana spódnica midi, prosty top, mokasyny",
      "Beżowy trencz, czarny golf, proste jeansy, czarne buty",
    ],
    man: [
      "Czarny golf, proste spodnie, sneakersy w stylu Muji",
      "Biała koszula oversize, czarne szerokie spodnie, sandały",
      "Szara bluza, czarne chinosy, białe sneakersy",
      "Lniana koszula, beżowe spodnie, sandały",
    ],
  },
  "Hiszpania": {
    woman: [
      "Sukienka z falbanami w czerwieni, kolczyki kreole",
      "Czarna sukienka midi, czerwone szpilki, duże kolce w uszach",
      "Biała bluzka z falbaną, dżinsy, sandały na koturnie",
      "Kwiecista spódnica maxi, top na ramiączkach, espadryle",
    ],
    man: [
      "Biała koszula rozpięta, ciemne spodnie, skórzany pasek",
      "Czarny T-shirt, jeansy, skórzane buty, marynarka",
      "Lniana koszula w kolorze terakoty, beżowe spodnie, sandały",
      "Polo, chinosy, mokasyny",
    ],
  },
  "Meksyk": {
    woman: [
      "Haftowana bluzka, kolorowa spódnica, duże kolczyki",
      "Biała sukienka z haftem, sandały, kwiat we włosach",
      "Kolorowe poncho, jeansy, kozaki",
      "Czerwona sukienka, złota biżuteria, sandały",
    ],
    man: [
      "Lniana koszula guayabera, jeansy, kapelusz",
      "Biała koszula, ciemne spodnie, skórzany pasek z klamrą",
      "Polo w żywym kolorze, chinosy, mokasyny",
      "Czarna koszula, jeansy, kowbojki",
    ],
  },
  "Indie": {
    woman: [
      "Kolorowa tunika lub sari, bransoletki, biżuteria na czoło",
      "Długa kwiecista sukienka, złote kolczyki, sandały",
      "Czerwona bluzka z haftem, czarne spodnie, sandały",
      "Jedwabna spódnica maxi, top, dużo bransoletek",
    ],
    man: [
      "Kurta z lnu, ciemne spodnie, sandały",
      "Biała lniana koszula, beżowe spodnie, mokasyny",
      "Kolorowa koszula z haftem, jeansy, sandały",
      "Granatowy sweter narzucony na koszulę, chinosy, loafersy",
    ],
  },
  "Brazylia": {
    woman: [
      "Letnia sukienka w soczystych kolorach, sandały",
      "Kwiecista sukienka maxi, klapki, kwiat we włosach",
      "Top crop, jeansy, kolorowe sandały",
      "Żółta lub zielona sukienka, złote kolczyki",
    ],
    man: [
      "Lniana koszula w jasnym kolorze, krótkie spodenki lub chinosy",
      "Biały T-shirt, jeansy, sneakersy",
      "Kolorowa koszula w printy, beżowe spodnie, sandały",
      "Polo, krótkie spodenki, klapki",
    ],
  },
  "Korea Południowa": {
    woman: [
      "Wielowarstwowy, minimalistyczny look – biała bluzka, plisowana spódnica",
      "Oversize'owy sweter, mini spódniczka, białe sneakersy",
      "Pastelowa sukienka, kokardka we włosach, baleriny",
      "Czarny garnitur oversize, biały T-shirt, sneakersy",
    ],
    man: [
      "Oversize'owa marynarka, biały t-shirt, czarne spodnie, sneakersy",
      "Beżowy sweter, biała koszula, jeansy, białe sneakersy",
      "Czarna bluza oversize, czarne spodnie, sneakersy",
      "Pastelowa koszula, chinosy, mokasyny",
    ],
  },
  "Tajlandia": {
    woman: [
      "Jedwabna sukienka w żywych kolorach, kwiat we włosach",
      "Lekka kwiecista sukienka, sandały, słomkowy kapelusz",
      "Biała sukienka maxi, złote kolczyki, klapki",
      "Top z jedwabiu, lniane spodnie, sandały",
    ],
    man: [
      "Luźna lniana koszula, beżowe spodnie, sandały",
      "Kolorowa koszula, krótkie spodenki, klapki",
      "Biały T-shirt, lniane spodnie, sandały",
      "Polo, chinosy, mokasyny",
    ],
  },
  "Grecja": {
    woman: [
      "Biała zwiewna sukienka, złote sandały, błękitne dodatki",
      "Niebieska sukienka midi, słomkowy kapelusz, sandały",
      "Biały top, lniane spodnie, espadryle",
      "Sukienka maxi z odkrytymi ramionami, złota biżuteria",
    ],
    man: [
      "Biała koszula lniana, beżowe spodnie, espadryle",
      "Biały T-shirt, lniane spodnie, sandały",
      "Błękitna koszula, białe szorty, mokasyny",
      "Polo w bieli, beżowe chinosy, sandały",
    ],
  },
  "Anglia": {
    woman: [
      "Trencz, kraciasta spódnica, kozaki",
      "Tweedowa marynarka, jeansy, kalosze Hunter",
      "Mała czarna, perły, szpilki",
      "Sweter z grubego kaszmiru, plisowana spódnica, kozaki",
    ],
    man: [
      "Trencz, sweter, ciemne jeansy, oksfordki",
      "Tweedowa marynarka, koszula, chinosy, brogsy",
      "Sweter z dekoltem V, koszula, jeansy, sneakersy",
      "Granatowy garnitur, biała koszula, krawat",
    ],
  },
  "Szkocja": {
    woman: [
      "Kraciasta spódnica, gładki golf, botki",
      "Sweter, jeansy, szalik w szkocką kratę",
      "Tweedowa marynarka, proste spodnie, mokasyny",
      "Gładka sukienka, kraciasta chusta, kozaki",
    ],
    man: [
      "Koszula w kratę, ciemne jeansy, trzewiki",
      "Wełniany sweter, chinosy, szalik w tartan",
      "Tweedowa marynarka, koszula, ciemne spodnie",
      "Gładki T-shirt, jeansy, kraciasta koszula jako narzutka",
    ],
  },
  "Niemcy": {
    woman: [
      "Sukienka dirndl lub minimalistyczny look w czerni",
      "Czarna marynarka, biała koszula, ciemne jeansy, brogsy",
      "Beżowy trencz, golf, proste spodnie, kozaki",
      "Sportowa sukienka, sneakersy, plecak",
    ],
    man: [
      "Koszula w kratę, ciemne jeansy, skórzane buty (lub bawarskie lederhosen)",
      "Czarny T-shirt, jeansy, sneakersy",
      "Granatowa marynarka, biała koszula, chinosy, brogsy",
      "Sweter, koszula, ciemne spodnie, skórzane buty",
    ],
  },
  "Polska": {
    woman: [
      "Sukienka w kwiaty lub elegancka czerń, korale",
      "Biała bluzka z koronką, czerwona spódnica, kozaki",
      "Granatowa sukienka midi, perły, szpilki",
      "Sweter z motywami folkowymi, jeansy, trapery",
    ],
    man: [
      "Biała koszula, spodnie w kant, marynarka",
      "Granatowy sweter, koszula, ciemne jeansy, brogsy",
      "Czarna marynarka, biała koszula, krawat, eleganckie spodnie",
      "Lniana koszula, beżowe chinosy, mokasyny",
    ],
  },
  "Chiny": {
    woman: [
      "Sukienka qipao lub jedwabna bluzka w czerwieni",
      "Czerwona sukienka midi, złote kolczyki, szpilki",
      "Jedwabna bluzka, czarne spodnie, baleriny",
      "Czarna sukienka z czerwonymi akcentami, kok",
    ],
    man: [
      "Czarna koszula z mandarynkowym kołnierzem, proste spodnie",
      "Granatowy sweter, biała koszula, ciemne spodnie, mokasyny",
      "Czerwona koszula, czarne spodnie, eleganckie buty",
      "Lniana tunika, ciemne spodnie, sandały",
    ],
  },
  "Argentyna": {
    woman: [
      "Czerwona sukienka do tanga, szpilki, kok",
      "Czarna dopasowana sukienka z rozcięciem, szpilki",
      "Biała bluzka, czarna spódnica ołówkowa, szpilki",
      "Sukienka midi w kolorze burgund, czerwona szminka",
    ],
    man: [
      "Czarna koszula, czarne spodnie, marynarka, skórzane buty",
      "Biała koszula, czarna kamizelka, ciemne spodnie",
      "Granatowy garnitur, biała koszula, krawat",
      "Czarny golf, marynarka, ciemne jeansy, brogsy",
    ],
  },
  "Maroko": {
    woman: [
      "Kaftan z haftem, sandały, biżuteria z berberskimi motywami",
      "Długa kwiecista sukienka, złota biżuteria, sandały",
      "Lniane szerokie spodnie, kolorowy top, sandały",
      "Biała tunika z haftem, jeansy, sandały",
    ],
    man: [
      "Lniana koszula, chinosy w piasku, mokasyny",
      "Biała tunika, beżowe spodnie, sandały",
      "Granatowy sweter, biała koszula, chinosy, mokasyny",
      "Lekki kaftan, lniane spodnie, sandały",
    ],
  },
  "Egipt": {
    woman: [
      "Lniana sukienka kolumnowa, złote kolczyki, eyeliner à la Kleopatra",
      "Biała sukienka maxi, złota biżuteria, sandały",
      "Czarna sukienka, mocny eyeliner, złote bransolety",
      "Lniane spodnie, top, złote kolczyki, sandały",
    ],
    man: [
      "Biała lniana koszula, beżowe spodnie, sandały",
      "Lniana tunika, ciemne spodnie, sandały",
      "Polo w bieli, beżowe chinosy, mokasyny",
      "Lniana koszula z krótkim rękawem, szorty, sandały",
    ],
  },
  "Australia": {
    woman: [
      "Sundress, klapki, naturalny makijaż",
      "Biały top, jeansowe szorty, klapki, kapelusz",
      "Kwiecista sukienka maxi, sandały, słomkowy kapelusz",
      "Top crop, lniane spodnie, klapki",
    ],
    man: [
      "T-shirt, krótkie spodenki, klapki – luz i plaża",
      "Lniana koszula, szorty, klapki, czapka z daszkiem",
      "Polo, jeansy, sneakersy",
      "Biały T-shirt, beżowe chinosy, klapki",
    ],
  },
  "Rosja": {
    woman: [
      "Sukienka z koronką, ciężki płaszcz, futrzana czapka",
      "Czerwona sukienka midi, czarne kozaki, futrzana czapka",
      "Długi płaszcz, golf, wełniana spódnica, kozaki",
      "Czarna sukienka, perły, futrzana stola, szpilki",
    ],
    man: [
      "Czarny golf, ciemne spodnie, długi płaszcz",
      "Wełniany sweter, koszula, ciemne jeansy, trapery",
      "Granatowy garnitur, biała koszula, krawat",
      "Skórzana kurtka, czarny T-shirt, ciemne jeansy, glany",
    ],
  },
  "Turcja": {
    woman: [
      "Sukienka z bogatymi wzorami, złota biżuteria, eyeliner",
      "Czarna sukienka, mocny eyeliner, złote kolczyki",
      "Kolorowy kaftan, lniane spodnie, sandały",
      "Czerwona bluzka, czarna spódnica, złota biżuteria",
    ],
    man: [
      "Ciemna koszula, marynarka, eleganckie spodnie",
      "Biała koszula, granatowy sweter, jeansy, mokasyny",
      "Czarny T-shirt, marynarka, ciemne spodnie, brogsy",
      "Lniana koszula, beżowe chinosy, mokasyny",
    ],
  },
  "Wietnam": {
    woman: [
      "Áo dài lub jedwabna sukienka, słomkowy kapelusz",
      "Lekka biała sukienka, sandały, słomkowy kapelusz",
      "Kolorowa bluzka jedwabna, lniane spodnie, sandały",
      "Top z jedwabiu, długa spódnica, sandały",
    ],
    man: [
      "Lniana koszula, beżowe spodnie, sandały",
      "Biały T-shirt, lniane spodnie, klapki",
      "Polo, chinosy, mokasyny",
      "Lniana tunika, ciemne spodnie, sandały",
    ],
  },
  "Indonezja": {
    woman: [
      "Sukienka z batikowym wzorem, kwiat we włosach",
      "Kolorowa sarong sukienka, klapki, kwiat we włosach",
      "Lniana sukienka, sandały, naturalna biżuteria",
      "Top z batiku, lniane spodnie, sandały",
    ],
    man: [
      "Koszula batikowa, lniane spodnie, klapki",
      "Biały T-shirt, beżowe szorty, klapki",
      "Lniana koszula, chinosy, sandały",
      "Polo, jeansy, sneakersy",
    ],
  },
  "Kuba": {
    woman: [
      "Czerwona sukienka do salsy, szpilki, kolczyki kreole",
      "Kwiecista sukienka, sandały, kwiat we włosach",
      "Biała sukienka midi, kolorowe sandały, czerwona szminka",
      "Żółta spódnica, biała bluzka, sandały",
    ],
    man: [
      "Biała lniana koszula, lniane spodnie, kapelusz panama",
      "Kolorowa koszula guayabera, jeansy, mokasyny",
      "Polo, beżowe chinosy, mokasyny",
      "Biały T-shirt, lniane spodnie, sandały",
    ],
  },
  "Holandia": {
    woman: [
      "Pomarańczowy akcent, jeansy, sweter, trampki",
      "Biała koszula, jeansy mom-fit, trampki, kolorowy szal",
      "Sukienka midi, kozaki, beżowy płaszcz",
      "Sportowy look – bluza, jeansy, sneakersy",
    ],
    man: [
      "Sweter, jeansy, sneakersy, pomarańczowy szalik",
      "Biały T-shirt, jeansy, sneakersy",
      "Bluza, jeansy, sneakersy, czapka beanie",
      "Koszula, beżowe chinosy, mokasyny",
    ],
  },
  "Szwecja": {
    woman: [
      "Biała bluzka, jeansy, beżowy płaszcz – minimalizm",
      "Beżowy sweter, czarne spodnie, białe sneakersy",
      "Szary płaszcz, golf, jeansy, kozaki",
      "Sukienka midi w stonowanym kolorze, biała koszula, brogsy",
    ],
    man: [
      "Beżowy sweter, ciemne jeansy, biała koszula, sneakersy",
      "Biały T-shirt, czarne spodnie, sneakersy",
      "Szary płaszcz, golf, jeansy, brogsy",
      "Marynarka, biała koszula, chinosy, mokasyny",
    ],
  },
  "Norwegia": {
    woman: [
      "Wełniany sweter z norweskim wzorem, jeansy, kozaki",
      "Gruby beżowy sweter, leginsy, śniegowce",
      "Wełniana sukienka, rajstopy, trapery",
      "Flanelowa koszula, jeansy, trapery, czapka beanie",
    ],
    man: [
      "Sweter z norweskim wzorem, ciemne jeansy, trapery",
      "Flanelowa koszula, jeansy, trapery, czapka beanie",
      "Gruby sweter, dżinsy, śniegowce",
      "Wełniana koszula, ciemne spodnie, trapery",
    ],
  },
  "Irlandia": {
    woman: [
      "Zielony sweter, kraciasta spódnica, kozaki",
      "Gruby wełniany sweter, jeansy, trapery",
      "Trencz, golf, jeansy, brogsy",
      "Sukienka w kratę, kozaki, beret",
    ],
    man: [
      "Wełniany sweter rybacki, ciemne jeansy, skórzane buty",
      "Tweedowa marynarka, koszula, jeansy, brogsy",
      "Granatowy sweter, biała koszula, chinosy, mokasyny",
      "Flanelowa koszula, jeansy, trapery",
    ],
  },
  "Portugalia": {
    woman: [
      "Czarna sukienka inspirowana fado, czerwona szminka, chusta",
      "Biała bluzka, czarna spódnica midi, sandały",
      "Granatowa sukienka w paski (w stylu marynarskim), espadryle",
      "Kwiecista sukienka, sandały, słomkowy kapelusz",
    ],
    man: [
      "Czarna koszula, ciemne spodnie, kamizelka",
      "Biała koszula, beżowe chinosy, mokasyny",
      "Granatowy sweter w paski, jeansy, espadryle",
      "Polo, lniane spodnie, sandały",
    ],
  },
  "Szwajcaria": {
    woman: [
      "Beżowy sweter z golfem, wełniana spódnica, kozaki",
      "Granatowy płaszcz, biała koszula, jeansy, brogsy",
      "Wełniana sukienka, rajstopy, kozaki",
      "Sportowy puchowy płaszcz, jeansy, śniegowce",
    ],
    man: [
      "Wełniana marynarka, koszula, ciemne spodnie",
      "Granatowy sweter, biała koszula, jeansy, brogsy",
      "Gruby sweter, dżinsy, trapery",
      "Garnitur w odcieniu antracytu, biała koszula, krawat",
    ],
  },
  "Austria": {
    woman: [
      "Sukienka inspirowana wiedeńskim balem lub dirndl",
      "Elegancka długa suknia, włosy upięte, perły",
      "Mała czarna, szpilki, długie rękawiczki",
      "Wełniana sukienka, kozaki, beret",
    ],
    man: [
      "Garnitur w klasyczne wcięcie, biała koszula, muszka",
      "Granatowy garnitur, biała koszula, krawat, brogsy",
      "Wełniana marynarka, koszula, ciemne spodnie, mokasyny",
      "Sweter z dekoltem V, koszula, ciemne jeansy, brogsy",
    ],
  },
  "Belgia": {
    woman: [
      "Trencz, koszula, ciemne spodnie, kozaki",
      "Granatowy płaszcz, biała koszula, jeansy, brogsy",
      "Sukienka midi w stonowanym kolorze, kozaki",
      "Beżowy sweter, plisowana spódnica, kozaki",
    ],
    man: [
      "Marynarka, koszula, jeansy – elegancki casual",
      "Trencz, golf, ciemne spodnie, brogsy",
      "Sweter, biała koszula, chinosy, mokasyny",
      "Granatowy garnitur, biała koszula, krawat",
    ],
  },
  "Czechy": {
    woman: [
      "Bluzka z koronką, spódnica midi, kozaki",
      "Sukienka folkowa z haftem, kozaki, korale",
      "Granatowa sukienka midi, perły, szpilki",
      "Sweter, jeansy, trapery, beret",
    ],
    man: [
      "Wełniany sweter, ciemne spodnie, skórzane buty",
      "Biała koszula, kamizelka, ciemne spodnie",
      "Granatowa marynarka, biała koszula, jeansy, brogsy",
      "Flanelowa koszula, jeansy, trapery",
    ],
  },
  "Węgry": {
    woman: [
      "Haftowana biała bluzka, czerwona spódnica, kozaki",
      "Czerwona sukienka z haftem, czarne kozaki, korale",
      "Granatowa sukienka midi, czerwone dodatki, szpilki",
      "Wełniana sukienka, kozaki, futrzana czapka",
    ],
    man: [
      "Biała koszula z haftem, ciemne spodnie, kamizelka",
      "Granatowy garnitur, biała koszula, krawat",
      "Sweter, biała koszula, ciemne jeansy, brogsy",
      "Czarna marynarka, biała koszula, ciemne spodnie",
    ],
  },
  "Izrael": {
    woman: [
      "Biała lniana sukienka, sandały, naturalny look",
      "Lekka sukienka maxi, klapki, słomkowy kapelusz",
      "Biały top, lniane spodnie, sandały",
      "Kwiecista sukienka, sandały, naturalna biżuteria",
    ],
    man: [
      "Biała lniana koszula, chinosy, sandały",
      "Biały T-shirt, lniane spodnie, sandały",
      "Polo, beżowe szorty, klapki",
      "Lniana koszula, jeansy, mokasyny",
    ],
  },
  "Iran": {
    woman: [
      "Długa sukienka z perskim wzorem, chusta na włosy",
      "Lniana tunika z haftem, szerokie spodnie, chusta",
      "Długa kwiecista sukienka, sandały, chusta",
      "Czarna sukienka maxi, złota biżuteria, chusta",
    ],
    man: [
      "Lniana koszula, marynarka, ciemne spodnie",
      "Biała koszula, beżowe chinosy, mokasyny",
      "Granatowa koszula, ciemne spodnie, brogsy",
      "Sweter z dekoltem V, koszula, ciemne spodnie",
    ],
  },
  "Kanada": {
    woman: [
      "Flanelowa koszula, jeansy, trapery, kraciany szal",
      "Wełniany sweter, leginsy, śniegowce",
      "Puchowa kurtka, jeansy, trapery, czapka beanie",
      "Sweter z dużym kołnierzem, jeansy, kozaki",
    ],
    man: [
      "Flanelowa koszula, jeansy, trapery, czapka beanie",
      "Puchowa kurtka, jeansy, śniegowce",
      "Wełniany sweter, ciemne jeansy, trapery",
      "Sweter z norweskim wzorem, dżinsy, trapery",
    ],
  },
  "Nowa Zelandia": {
    woman: [
      "Wełniany sweter, jeansy, trapery – outdoorowy chic",
      "Flanelowa koszula, jeansy, trapery",
      "Sundress, sneakersy, kapelusz",
      "Sweter, leginsy, śniegowce",
    ],
    man: [
      "Wełniana koszula, ciemne jeansy, trapery",
      "Flanelowa koszula, jeansy, trapery, czapka beanie",
      "Polo, krótkie spodenki, sneakersy",
      "Sweter, dżinsy, trapery",
    ],
  },
  "Etiopia": {
    woman: [
      "Biała sukienka habesha kemis z kolorowym haftem",
      "Lekka biała tunika z haftem, sandały, korale",
      "Kolorowa spódnica maxi, biały top, sandały",
      "Biała sukienka maxi, złota biżuteria, sandały",
    ],
    man: [
      "Lniana koszula, beżowe spodnie, sandały",
      "Biała tunika z haftem, lniane spodnie, sandały",
      "Polo, chinosy, mokasyny",
      "Biały T-shirt, lniane spodnie, sandały",
    ],
  },
  "Nigeria": {
    woman: [
      "Kolorowy strój ankara, gele na głowę",
      "Sukienka w kolorowe printy, złota biżuteria, sandały",
      "Kolorowa spódnica maxi, biały top, korale",
      "Żółta sukienka, gele, sandały",
    ],
    man: [
      "Agbada lub kolorowa koszula z ankary, ciemne spodnie",
      "Biała koszula, beżowe chinosy, mokasyny",
      "Kolorowa koszula w printy, jeansy, sandały",
      "Polo, ciemne spodnie, brogsy",
    ],
  },
  "Kenia": {
    woman: [
      "Sukienka z kitenge w żywych kolorach, korale Masajów",
      "Kolorowa spódnica maxi, biały top, sandały",
      "Lniana sukienka, korale, sandały",
      "Czerwona sukienka, korale Masajów, sandały",
    ],
    man: [
      "Lniana koszula, beżowe spodnie, skórzane sandały",
      "Polo, chinosy, mokasyny",
      "Kolorowa koszula, jeansy, sandały",
      "Biały T-shirt, beżowe szorty, sandały",
    ],
  },
  "Peru": {
    woman: [
      "Spódnica z andyjskim wzorem, sweter z alpaki",
      "Kolorowe poncho, jeansy, kozaki, czapka chullo",
      "Sweter z alpaki, leginsy, trapery",
      "Wełniana sukienka, kozaki, kolorowy szal",
    ],
    man: [
      "Sweter z alpaki, ciemne spodnie, czapka chullo",
      "Poncho, jeansy, trapery, czapka chullo",
      "Wełniana koszula, ciemne jeansy, trapery",
      "Sweter, dżinsy, mokasyny",
    ],
  },
  "Kolumbia": {
    woman: [
      "Kolorowa sukienka, kwiat we włosach, kolczyki",
      "Czerwona sukienka do salsy, szpilki, duże kolczyki",
      "Kwiecista spódnica maxi, top, sandały",
      "Biała sukienka, kolorowe sandały, kwiat we włosach",
    ],
    man: [
      "Biała lniana koszula, jeansy, kapelusz vueltiao",
      "Kolorowa koszula, beżowe chinosy, mokasyny",
      "Polo, jeansy, sneakersy",
      "Biały T-shirt, lniane spodnie, sandały",
    ],
  },
  "Chile": {
    woman: [
      "Sukienka w kolorach ziemi, poncho na chłodne wieczory",
      "Wełniany sweter, jeansy, kozaki, poncho",
      "Lniana sukienka, sandały, naturalna biżuteria",
      "Beżowy sweter, dżinsy, trapery",
    ],
    man: [
      "Sweter, ciemne jeansy, skórzane buty",
      "Wełniana koszula, jeansy, trapery",
      "Polo, chinosy, mokasyny",
      "Granatowy sweter, biała koszula, jeansy, brogsy",
    ],
  },
  "Filipiny": {
    woman: [
      "Sukienka z bufkami inspirowana Maria Clara",
      "Biała koronkowa sukienka, sandały, kwiat we włosach",
      "Kolorowa sukienka maxi, klapki, słomkowy kapelusz",
      "Top z haftem, lniane spodnie, sandały",
    ],
    man: [
      "Koszula barong tagalog, ciemne spodnie",
      "Biała koszula, beżowe chinosy, mokasyny",
      "Polo, jeansy, sneakersy",
      "Lniana koszula, krótkie spodenki, klapki",
    ],
  },
  "Pakistan": {
    woman: [
      "Shalwar kameez w głębokich kolorach, dupatta",
      "Długa tunika z haftem, szerokie spodnie, sandały",
      "Kolorowa sukienka maxi, dupatta, złota biżuteria",
      "Czarna tunika z haftem, dupatta, sandały",
    ],
    man: [
      "Kurta z lnu, spodnie shalwar, kamizelka",
      "Biała kurta, ciemne spodnie, mokasyny",
      "Lniana koszula, beżowe chinosy, sandały",
      "Granatowy sweter, biała koszula, ciemne spodnie",
    ],
  },
  "Ukraina": {
    woman: [
      "Wyszywanka, czerwona spódnica, korale, wianek",
      "Biała bluzka z haftem, jeansy, kozaki",
      "Sukienka folkowa, kozaki, wianek",
      "Granatowa sukienka, korale, szpilki",
    ],
    man: [
      "Biała koszula wyszywanka, ciemne spodnie, pas",
      "Lniana koszula z haftem, jeansy, brogsy",
      "Granatowy sweter, biała koszula, chinosy, mokasyny",
      "Marynarka, biała koszula, ciemne spodnie",
    ],
  },
  "Islandia": {
    woman: [
      "Wełniany sweter lopapeysa, jeansy, kozaki",
      "Gruby sweter, leginsy, śniegowce",
      "Wełniana sukienka, rajstopy, trapery",
      "Puchowa kurtka, jeansy, trapery, czapka beanie",
    ],
    man: [
      "Sweter lopapeysa, ciemne jeansy, trapery",
      "Flanelowa koszula, jeansy, trapery, czapka beanie",
      "Puchowa kurtka, dżinsy, śniegowce",
      "Wełniana koszula, ciemne spodnie, trapery",
    ],
  },
  "Jamajka": {
    woman: [
      "Szydełkowy top, jeansowe szorty, klapki",
      "Luźna sukienka maxi w tropikalne wzory, sandały",
      "Top w kolorach zielony-żółty-czerwony, lniane spodnie, japonki",
      "Bikini pod siatkową narzutką, jeansowe szorty, plażowe espadryle",
    ],
    man: [
      "Luźna koszula w palmy, jeansowe szorty, klapki",
      "T-shirt z Bobem Marleyem, lniane spodnie, sneakersy",
      "Rozpięta hawajka, biały podkoszulek, szorty, klapki",
      "Czapka beanie w kolorach rasta, luźny T-shirt, joggery, sneakersy",
    ],
  },
  "Singapur": {
    woman: [
      "Elegancka koszulowa sukienka, sandały na obcasie",
      "Cheongsam-inspired top, czarne spodnie, szpilki",
      "Lekka bluzka, ołówkowa spódnica, mokasyny (klimat biurowy)",
      "Sukienka mini w pastelach, sandały na platformie",
    ],
    man: [
      "Biała koszula, granatowe chinosy, brogsy",
      "Lekka marynarka, T-shirt, jeansy, sneakersy",
      "Polo, beżowe spodnie, mokasyny",
      "Krótki rękaw w drobny wzór, jeansy, sandały skórzane",
    ],
  },
  "Nepal": {
    woman: [
      "Kurta z lekkich tkanin, szerokie spodnie, sandały",
      "Sari w pastelowych kolorach z prostymi sandałami",
      "Lekka tunika, jeansy, trapery turystyczne",
      "Sweter wełniany ręcznie robiony, jeansy, kozaki",
    ],
    man: [
      "Daura suruwal (tradycyjny strój) – wersja codzienna",
      "Lniana koszula, beżowe spodnie, sandały",
      "Wełniany sweter himalajski, jeansy, trapery",
      "T-shirt z motywem Everestu, spodnie trekkingowe, buty trekkingowe",
    ],
  },
  "Mongolia": {
    woman: [
      "Deel (mongolski płaszcz) w jaskrawym kolorze, pas, kozaki",
      "Wełniany sweter, dżinsy, kozaki za kolano",
      "Długa wełniana spódnica, sweter, trapery",
      "Puchowa kurtka, ciepłe legginsy, futrzana czapka",
    ],
    man: [
      "Deel męski, pas, wysokie skórzane buty",
      "Wełniany sweter, ciemne dżinsy, trapery",
      "Skórzana kurtka, jeansy, kozaki",
      "Puchowa kurtka, ciepłe spodnie, futrzana czapka",
    ],
  },
  "Sri Lanka": {
    woman: [
      "Sari cejlońskie z bluzką dopasowaną kolorystycznie, sandały",
      "Lekka bawełniana sukienka maxi, klapki",
      "Lniana tunika, szerokie spodnie, sandały",
      "Kwiecista bluzka, długa spódnica, sandały plażowe",
    ],
    man: [
      "Sarong z koszulą, sandały",
      "Lniana koszula, lekkie spodnie, sandały",
      "T-shirt z motywem słonia, krótkie spodenki, klapki",
      "Polo, chinosy, mokasyny",
    ],
  },
  "Uzbekistan": {
    woman: [
      "Khan-atlas (jedwabna sukienka w pasiaste tęczowe wzory)",
      "Lekka tunika z haftami, szerokie spodnie, baleriny",
      "Długa kolorowa sukienka, chusta na głowę, sandały",
      "Bluzka z elementami suzani, jeansy, mokasyny",
    ],
    man: [
      "Chapan (haftowany płaszcz), tradycyjna czapka tubeteika",
      "Lniana koszula, beżowe spodnie, sandały",
      "Polo, chinosy, mokasyny",
      "Koszula z haftami, jeansy, skórzane buty",
    ],
  },
  "Tanzania": {
    woman: [
      "Kanga lub kitenge owinięte jako sukienka, sandały",
      "Kolorowa sukienka maxi w afrykańskie wzory, klapki",
      "Lekka tunika, szerokie spodnie, sandały",
      "Bluzka z elementami kente, jeansy, sneakersy",
    ],
    man: [
      "Koszula w afrykańskie wzory, beżowe spodnie, sandały",
      "Kanzu (biała długa koszula) na specjalne okazje",
      "T-shirt safari, spodnie cargo, trapery",
      "Polo, chinosy, mokasyny",
    ],
  },
  "Senegal": {
    woman: [
      "Boubou w jaskrawych kolorach, turban dopasowany kolorem",
      "Sukienka z wax printu, sandały na koturnie",
      "Długa kolorowa spódnica, dopasowany top, klapki",
      "Bluzka z afrykańskich tkanin, jeansy, baleriny",
    ],
    man: [
      "Boubou męski w eleganckim kolorze, sandały skórzane",
      "Lniana koszula, beżowe spodnie, mokasyny",
      "Polo w afrykańskich kolorach, chinosy, sneakersy",
      "T-shirt, lekkie spodnie cargo, sandały",
    ],
  },
  "Tunezja": {
    woman: [
      "Jebba tunezyjska w bieli i niebieskim",
      "Lekka maxi sukienka w odcieniach Sidi Bou Said (biel + indygo)",
      "Lniana tunika, szerokie spodnie, sandały",
      "Bluzka z haftem, dżinsy, baleriny",
    ],
    man: [
      "Jebba męska (długa lniana szata), sandały",
      "Biała lniana koszula, beżowe spodnie, mokasyny",
      "Polo, jeansy, sneakersy",
      "Lekka marynarka, T-shirt, chinosy, brogsy",
    ],
  },
  "Boliwia": {
    woman: [
      "Pollera (boliwijska szeroka spódnica), bluzka, melonik",
      "Wełniany sweter alpakowy, jeansy, trapery",
      "Długa spódnica, ponczo z alpaki, kozaki",
      "Sukienka midi, sweter z alpaki, trapery",
    ],
    man: [
      "Ponczo z alpaki, czapka chullo, jeansy, trapery",
      "Wełniany sweter, dżinsy, trapery turystyczne",
      "Lniana koszula, beżowe spodnie, sandały",
      "T-shirt z motywem lamy, jeansy, sneakersy",
    ],
  },
  "Urugwaj": {
    woman: [
      "Lekka sukienka midi, sandały, mate w torbie",
      "Casualowy lniany komplet, espadryle",
      "Jeansy z wysokim stanem, biała koszula, mokasyny",
      "Długa spódnica, dopasowany top, sandały na obcasie",
    ],
    man: [
      "Bombachas (szerokie spodnie gaucho), biała koszula, kapelusz",
      "Polo, jeansy, mokasyny",
      "Lniana koszula, beżowe chinosy, espadryle",
      "T-shirt, lekka marynarka, jeansy, sneakersy",
    ],
  },
  "Ekwador": {
    woman: [
      "Tradycyjna bluzka z haftami otavalo, długa czarna spódnica",
      "Sweter z alpaki, jeansy, trapery",
      "Lniana tunika, szerokie spodnie, sandały",
      "Kwiecista sukienka, sandały, kapelusz panamski",
    ],
    man: [
      "Biała koszula, kapelusz panamski, ciemne spodnie, mokasyny",
      "Ponczo z alpaki, jeansy, trapery",
      "Lniana koszula, beżowe chinosy, sandały",
      "Polo, jeansy, sneakersy",
    ],
  },
  "Liban": {
    woman: [
      "Elegancka mini sukienka, szpilki, biżuteria złota (Bejrut chic)",
      "Lniana sukienka maxi, sandały na koturnie",
      "Bluzka jedwabna, ołówkowa spódnica, szpilki",
      "Jeansy z wysokim stanem, dopasowany top, sandały na obcasie",
    ],
    man: [
      "Lniana koszula rozpięta, białe spodnie, mokasyny",
      "Marynarka, biała koszula, jeansy, brogsy",
      "Polo, chinosy, sneakersy premium",
      "Lekka koszula z krótkim rękawem, szorty, sandały skórzane",
    ],
  },
  "Fidżi": {
    woman: [
      "Bula dress – sukienka w kwiatowe tropikalne wzory",
      "Pareo (sarong) jako sukienka, klapki",
      "Bikini pod tunikę z kwiatów, klapki plażowe",
      "Sulu (spódnica owinięta), bluzka, sandały",
    ],
    man: [
      "Bula shirt – koszula w tropikalne wzory, sulu (sarong)",
      "T-shirt, krótkie spodenki, klapki",
      "Lniana koszula, lekkie spodnie, sandały",
      "Sulu vakataga (męski sarong) z koszulą, sandały",
    ],
  },
  "Samoa": {
    woman: [
      "Puletasi (tradycyjny dwuczęściowy strój) w kwiatowe wzory",
      "Lavalava (sarong) jako sukienka, kwiat we włosach",
      "Sukienka maxi w hibiskusy, klapki",
      "Top, lavalava na biodrach, sandały plażowe",
    ],
    man: [
      "Ie faitaga (formalny sarong męski) z białą koszulą",
      "Koszula w kwiatowe wzory, lavalava (sarong), sandały",
      "T-shirt z motywem polinezyjskim, krótkie spodenki, klapki",
      "Lniana koszula, lavalava, sandały skórzane",
    ],
  },
  "Kostaryka": {
    woman: [
      "Lekka sukienka maxi w tropikalne kwiaty, klapki",
      "Top na ramiączkach, krótkie spodenki, sandały, słomkowy kapelusz",
      "Strój kąpielowy pod luźną sukienką, japonki",
      "Lniana sukienka koszulowa, espadryle, plecak",
    ],
    man: [
      "Koszula w palmy, jasne spodenki, klapki",
      "Biały T-shirt, beżowe szorty, sandały trekkingowe",
      "Lniana koszula rozpięta, szorty kąpielowe, panama",
      "Polo, jeansowe szorty, sneakersy płócienne",
    ],
  },
  "Watykan": {
    woman: [
      "Skromna sukienka midi z rękawkiem, zakryte ramiona, balerinki",
      "Czarna spódnica do kolan, biała bluzka, chusta na głowę",
      "Granatowy żakiet, plisowana spódnica, mokasyny",
      "Długie spodnie, koszula z długim rękawem, elegancki szal",
    ],
    man: [
      "Ciemny garnitur, biała koszula, krawat, eleganckie półbuty",
      "Granatowa marynarka, szare spodnie, koszula, mokasyny",
      "Czarna koszula z koloratką (jeśli ksiądz) lub biała koszula i spodnie chinos",
      "Sweter w serek na koszuli, eleganckie spodnie, brogsy",
    ],
  },
  "USA – Nowy Jork": {
    woman: [
      "Czarny golf, czarne jeansy, długi wełniany płaszcz, kozaki na obcasie",
      "Sportowa bluza oversize, legginsy, sneakersy, kawa w ręce",
      "Mała czarna, szpilki, mały klatch – wieczór na Manhattanie",
      "Trencz, jeansy mom, biały t-shirt, torebka crossbody",
    ],
    man: [
      "Czarny płaszcz wełniany, czarny golf, ciemne jeansy, derby",
      "Hoodie, jeansy, sneakersy Nike, czapka Yankees",
      "Granatowy garnitur, biała koszula bez krawata – Wall Street casual",
      "Skórzana kurtka, t-shirt, jeansy, glany – East Village vibe",
    ],
  },
  "USA – Luizjana": {
    woman: [
      "Sukienka w kwiaty, kowbojki, słomkowy kapelusz",
      "Biała sukienka maxi z koronką, sandały – plantation chic",
      "Jeansowe szorty, kraciasta koszula wiązana w pasie, kowbojki",
      "Sukienka koktajlowa w pastelach, perły, eleganckie szpilki – Derby Day",
    ],
    man: [
      "Kraciasta koszula, jeansy, kowbojki, kapelusz stetson",
      "Lniany jasny garnitur, biała koszula, krawat – southern gentleman",
      "Koszulka polo, krótkie spodenki khaki, mokasyny bez skarpetek",
      "Dżinsowa kurtka, t-shirt, jeansy, buty robocze",
    ],
  },
  "USA – Teksas": {
    woman: [
      "Sukienka boho z frędzlami, kowbojki, kapelusz",
      "Dżinsowe szorty, biała koszula wiązana, kowbojki, pasek z dużą klamrą",
      "Sukienka prairie midi, kowbojki, turkusowa biżuteria",
      "Skórzane spodnie, koszula w kratę, kowbojki na obcasie",
    ],
    man: [
      "Koszula western z perłowymi guzikami, jeansy, kowbojki, kapelusz stetson",
      "Biały t-shirt, jeansy Wrangler, pasek z dużą klamrą, kowbojki",
      "Kurtka jeansowa, kraciasta koszula, jeansy, buty robocze",
      "Garnitur western (bolo tie zamiast krawata), kowbojki",
    ],
  },
  "USA – Kalifornia": {
    woman: [
      "Sukienka maxi w kwiaty, sandały, słomkowy kapelusz – Coachella vibe",
      "Biały top na ramiączkach, jeansowe szorty, trampki Vans",
      "Strój kąpielowy + kimono narzutka, japonki, okulary oversize",
      "Sportowy zestaw athleisure, legginsy, sneakersy, mata do jogi",
    ],
    man: [
      "Koszulka surferska, szorty kąpielowe, klapki",
      "Biały t-shirt, jeansy, sneakersy Vans, czapka snapback",
      "Lniana koszula rozpięta, szorty, espadryle – Santa Monica chic",
      "Hoodie tech-bro, jeansy slim, sneakersy Allbirds",
    ],
  },
  "USA – Hawaje": {
    woman: [
      "Sukienka mini w hibiskusy, girlanda lei, kwiat we włosach",
      "Bikini, parasol z liści, sarong wokół bioder",
      "Biała sukienka maxi w kwiaty, sandały, kapelusz panama",
      "Top na szyję w stylu hawajskim, długa spódnica, japonki",
    ],
    man: [
      "Klasyczna 'aloha shirt' w kwiaty, beżowe szorty, japonki",
      "Lniana koszula rozpięta, szorty kąpielowe, sandały",
      "Koszulka bez rękawów, board shorts, deska pod pachą",
      "Biały lniany komplet, koszula w palmy, klapki",
    ],
  },
  "USA – Alaska": {
    woman: [
      "Puchowa kurtka parka z futerkiem, śniegowce, czapka z pomponem",
      "Sweter z norweskim wzorem, dżinsy ocieplane, traperki",
      "Polar, leginsy termiczne, kurtka outdoor, czapka beanie",
      "Wełniana sukienka, rajstopy ocieplane, kozaki za kolano, szal",
    ],
    man: [
      "Kurtka Carhartt, flanelowa koszula, dżinsy, buty robocze",
      "Puchowa parka, czapka z nausznikami, ciepłe rękawice, śniegowce",
      "Sweter z reniferem, polar, spodnie outdoor, traperki",
      "Wełniana kurtka drwala, t-shirt, dżinsy, ciężkie buty",
    ],
  },
  "USA – Pustynny Southwest": {
    woman: [
      "Sukienka boho midi z frędzlami, sandały gladiatorki, turkusowa biżuteria",
      "Cekinowa sukienka mini i szpilki – wieczór w Vegas",
      "Dżinsowe szorty, top na ramiączkach, kapelusz, okulary aviator",
      "Sukienka prairie w pustynnych kolorach, kowbojki",
    ],
    man: [
      "Western koszula, dżinsy, kowbojki, kapelusz",
      "Czarny garnitur, biała koszula – Sinatra w Vegas",
      "Lniana koszula, chinosy w kolorze piasku, mokasyny",
      "T-shirt, jeansy, bandana, buty trekkingowe – wyprawa w kanion",
    ],
  },
  "USA – Deep South": {
    woman: ["Sukienka w kwiaty, sandały, kapelusz", "Spódnica midi, lniana bluzka, perły", "Sukienka retro, kardigan, baleriny", "Jeansy, koszula w kratkę, botki"],
    man: ["Jasny garnitur seersucker, koszula, mokasyny", "Polo, chinosy, lekkie buty", "Koszula z krótkim rękawem, jeansy", "Kamizelka, koszula, spodnie materiałowe"],
  },
  "USA – Appalachy i bluegrass": {
    woman: ["Sukienka koktajlowa, duży kapelusz, baleriny", "Kraciasta koszula, jeansy, kowbojki", "Sukienka w kwiaty, sweter, botki", "Ramoneska, t-shirt country, jeansy"],
    man: ["Jasna marynarka, mucha, kapelusz", "Koszula western, jeansy, kowbojki", "Kamizelka, koszula, chinosy", "T-shirt z zespołem, jeansy, buty robocze"],
  },
  "USA – Nowa Anglia": {
    woman: [
      "Gruby sweter w warkocze, jeansy, botki – jesień w Vermont",
      "Sukienka w paski bretońskie, trampki – styl nadmorski",
      "Trencz, golf, spódnica w kratę – preppy",
      "Płaszcz, szalik w kratę, kalosze",
    ],
    man: [
      "Sweter z grubej wełny, chinosy, buty boat shoes",
      "Flanelowa koszula, kamizelka puchowa, jeansy",
      "Koszula oxford, marynarka tweedowa – styl z Harvardu",
      "Kurtka sztormiak, sweter, czapka rybacka",
    ],
  },
  "USA – Zatoka Chesapeake": {
    woman: [
      "Sukienka w paski marynarskie, espadryle",
      "Białe spodnie, koszula w paski, sandały",
      "Sukienka letnia i kardigan",
      "Szorty, bluza z kapturem, trampki – port",
    ],
    man: [
      "Koszula polo, szorty, boat shoes – żeglarz",
      "Lniana koszula, chinosy, mokasyny",
      "Bluza z Orioles, jeansy, trampki",
      "Kurtka żeglarska, t-shirt, krótkie spodenki",
    ],
  },
  "USA – Wielkie Jeziora i przemysł": {
    woman: [
      "Sukienka retro z lat 60. w stylu Motown",
      "Płaszcz, golf, jeansy, botki – Chicago",
      "Sukienka midi i skórzana kurtka",
      "Bluza sportowa, legginsy, sneakersy",
    ],
    man: [
      "Garnitur z wąskim krawatem i kapeluszem – Blues Brothers",
      "Skórzana kurtka, t-shirt, jeansy – Detroit",
      "Koszula flanelowa, chinosy, botki",
      "Bluza Bulls, jeansy, sneakersy",
    ],
  },
  "USA – Górny Midwest": {
    woman: [
      "Sweter skandynawski, jeansy, botki",
      "Flanelowa koszula, kamizelka, czapka beanie",
      "Sukienka w kratę, rajstopy, botki",
      "Kurtka puchowa, szalik, śniegowce",
    ],
    man: [
      "Flanelowa koszula, jeansy, buty robocze",
      "Sweter w norweskie wzory, chinosy",
      "Kurtka myśliwska w kratę, czapka z nausznikami",
      "Koszula, kamizelka, spodnie sztruksowe",
    ],
  },
  "USA – Wielkie Równiny": {
    woman: ["Kraciasta koszula, jeansy, kowbojki", "Sukienka prairie, kapelusz", "Jeansowa kurtka, kwiecista sukienka, botki", "Sweter, jeansy, buty western"],
    man: ["Koszula western, jeansy, kowbojki", "Flanela, ogrodniczki, buty robocze", "Kurtka jeansowa, t-shirt, kapelusz", "Koszula, jeansy, pas z klamrą"],
  },
  "USA – Góry Skaliste i Dziki Zachód": {
    woman: ["Polar, legginsy, buty trekkingowe", "Sweter, kamizelka puchowa, jeansy", "Flanela, kapelusz, botki", "Kurtka narciarska, spodnie, czapka"],
    man: ["Flanela, jeansy, buty trekkingowe", "Kurtka puchowa, beanie, spodnie outdoor", "Koszula western, kapelusz, kowbojki", "Sweter, chinosy, buty skórzane"],
  },
  "USA – Pacific Northwest": {
    woman: [
      "Flanelowa koszula, jeansy, glany – grunge",
      "Kurtka przeciwdeszczowa, sweter, kalosze",
      "Sukienka vintage, kardigan, botki",
      "Wełniany płaszcz, beanie, szalik",
    ],
    man: [
      "Flanelowa koszula, jeansy z dziurami, Dr. Martens",
      "Kurtka przeciwdeszczowa, beanie, buty trekkingowe",
      "Sweter, chinosy, okulary w grubych oprawkach – hipster",
      "Kamizelka puchowa, koszula, jeansy",
    ],
  },
  "USA – Ozarks i Indian Territory": {
    woman: ["Sukienka w kratkę, kowbojki", "Jeansy, flanelowa koszula, botki", "Sukienka letnia, kardigan, trampki", "T-shirt country, szorty, sneakersy"],
    man: ["Flanela, jeansy, buty robocze", "Koszula western, kapelusz, kowbojki", "Polo, chinosy, trampki", "T-shirt z zespołem, jeansy, czapka"],
  },
  "USA – Mid-Atlantic – miasta i imigranci": {
    woman: ["Jeansy, biały t-shirt, skórzana kurtka", "Sukienka retro, kardigan, baleriny", "Spódnica midi, golf, botki", "Bluza sportowa, jeansy, sneakersy"],
    man: ["Jeansy, t-shirt z zespołem, ramoneska", "Koszula, chinosy, mokasyny", "Bluza sportowa, jeansy, sneakersy", "Sweter, koszula oxford, buty skórzane"],
  },
  "USA – Karoliny": {
    woman: ["Lniana sukienka, sandały, słomkowy kapelusz", "Top w paski, szorty, espadryle", "Kwiecista spódnica, biała bluzka, baleriny", "Jeansy, lekka koszula, trampki"],
    man: ["Lniana koszula, szorty, mokasyny", "Polo, chinosy, boat shoes", "T-shirt, jeansy, trampki", "Jasna marynarka, koszula, lekkie spodnie"],
  },
  "USA – Górska Wirginia": {
    woman: ["Flanela, jeansy, traperki", "Sweter, sztruksowe spodnie, botki", "Sukienka w kwiaty, kardigan, półbuty", "Polar, spodnie outdoor, czapka"],
    man: ["Flanelowa koszula, jeansy, buty robocze", "Sweter, sztruksowe spodnie, traperki", "Koszula, kamizelka, chinosy", "Polar, spodnie trekkingowe, czapka"],
  },
  "USA – Kansas City – BBQ i jazz": {
    woman: ["Sukienka retro, kolczyki, baleriny", "Jeansy, koszula western, kowbojki", "Spódnica midi, bluzka, marynarka", "T-shirt jazzowy, spodnie, sneakersy"],
    man: ["Marynarka, koszula, mokasyny", "Koszula western, jeansy, kowbojki", "Kamizelka, koszula, chinosy", "T-shirt jazzowy, jeansy, trampki"],
  },
  "USA – Floryda": {
    woman: ["Kolorowa sukienka, sandały, duże kolczyki", "Lniane spodnie, top, espadryle", "Szorty, koszula w palmy, trampki", "Sukienka maxi, słomkowy kapelusz, klapki"],
    man: ["Koszula w palmy, szorty, klapki", "Guayabera, lniane spodnie, mokasyny", "T-shirt, szorty, sneakersy", "Lniana koszula, chinosy, sandały"],
  },
  "Portoryko": {
    woman: [
      "Kolorowa sukienka salsera z falbanami, sandały na obcasie, duże kolczyki",
      "Białe spodnie, top z odkrytymi ramionami, klapki, kwiat we włosach",
      "Krótka sukienka w tropikalne wzory, sandały gladiatorki, bransoletki",
      "Dżinsowe szorty, koszulka bez rękawów, sneakersy, czapka z daszkiem",
    ],
    man: [
      "Guayabera (lniana koszula), lniane spodnie, mokasyny",
      "Biała koszula rozpięta, jeansy, sneakersy, łańcuszek",
      "Kolorowa koszula tropikalna, krótkie spodenki, klapki",
      "T-shirt oversize, joggery, sneakersy, czapka snapback w stylu reggaeton",
    ],
  },
  "Dania": {
    woman: [
      "Czarny golf, prosta spódnica midi, kozaki, minimalistyczna biżuteria",
      "Beżowy sweter oversize, jeansy proste, białe sneakersy",
      "Wełniana sukienka, gruby szal, brązowe botki",
      "Trencz, biały T-shirt, mom jeans, mokasyny",
    ],
    man: [
      "Ciemny sweter, jeansy proste, białe sneakersy",
      "Wełniany płaszcz, biała koszula, ciemne chinosy, brogsy",
      "Czarny golf pod marynarką, jeansy, botki",
      "Beżowy sweter, koszula oxford, spodnie w kant, mokasyny",
    ],
  },
  "Finlandia": {
    woman: [
      "Gruby wełniany sweter z reniferem, jeansy, futrzane kozaki",
      "Ciepła flanelowa koszula, legginsy, śniegowce",
      "Prosta czarna sukienka, gruby kardigan, wełniane rajstopy",
      "Białe polo termiczne, dżinsy, sneakersy trekkingowe",
    ],
    man: [
      "Wełniany sweter z norweskim wzorem, jeansy, brązowe buty trekkingowe",
      "Flanelowa koszula w kratę, dżinsy, wysokie skarpety, botki",
      "Puchowa kamizelka na sweter, chinosy, botki zimowe",
      "Czapka z pomponem, ciepła bluza, jeansy proste, sneakersy",
    ],
  },
  "Chorwacja": {
    woman: [
      "Biała lniana sukienka maxi, sandały skórzane, słomkowy kapelusz",
      "Niebieska sukienka mini, złote kolczyki, espadryle",
      "Krótkie białe spodnie, top w paski, sandały na korku",
      "Kwiecista sukienka do kolan, sandałki, torba plażowa",
    ],
    man: [
      "Lniana koszula rozpięta, białe spodnie, mokasyny bez skarpetek",
      "Granatowa polo, beżowe szorty, sneakersy",
      "Biały T-shirt, lniane spodnie, klapki skórzane",
      "Koszula w paski, chinosy podwinięte, loafersy",
    ],
  },
  "Rumunia": {
    woman: [
      "Haftowana biała bluzka ie, spódnica trapezowa, wianek",
      "Ciemna sukienka koronkowa, aksamitna narzutka, botki",
      "Czerwona sukienka do kolan, czarne rajstopy, botki",
      "Sweter oversize, jeansy, kozaki i szal",
    ],
    man: [
      "Biała lniana koszula z haftem, ciemne spodnie, brązowe buty",
      "Czarny sweter, ciemne jeansy, botki",
      "Ciemna koszula, marynarka, chinosy, mokasyny",
      "Wełniany sweter w warkocze, jeansy, buty trekkingowe",
    ],
  },
  "Serbia": {
    woman: [
      "Ciemna sukienka koktajlowa, szpilki, duże złote kolczyki",
      "Skórzana kurtka, top, jeansy skinny, botki",
      "Sukienka z falbanką, sandały na obcasie, mocny make-up",
      "Sweter dopasowany, spódnica midi, kozaki za kolano",
    ],
    man: [
      "Czarna koszula rozpięta, ciemne jeansy, buty skórzane",
      "Marynarka, biała koszula, jeansy, brogsy",
      "Sweter z dekoltem V, chinosy, mokasyny",
      "Bluza z logo klubu, jeansy, sneakersy",
    ],
  },
  "Tajwan": {
    woman: [
      "Sukienka qipao inspirowana chińską modą, szpilki",
      "Białe sneakersy, luźna sukienka mini, torebka crossbody",
      "Bluzka z falbankami, plisowana spódnica, mokasyny",
      "T-shirt oversize, spodnie szerokie, białe sneakersy, okulary",
    ],
    man: [
      "Czarna koszula, jeansy proste, białe sneakersy",
      "Techniczna kurtka, T-shirt, joggery, sneakersy",
      "Biały T-shirt oversize, luźne spodnie, sneakersy, czapka",
      "Sweter z dekoltem, koszula pod spód, chinosy, loafersy",
    ],
  },
  "Kambodża": {
    woman: [
      "Sampot – długa jedwabna spódnica owinięta w pasie, dopasowany top",
      "Lekka lniana sukienka maxi, sandały, słomkowy kapelusz",
      "Kwiecista koszula, białe spodnie, klapki skórzane",
      "Bawełniana sukienka mini, sandałki płaskie, chusta na ramionach",
    ],
    man: [
      "Lniana koszula z krótkim rękawem, jasne spodnie, sandały",
      "Biały T-shirt, spodnie khaki, klapki",
      "Jedwabna koszula w krótki rękaw, chinosy, mokasyny",
      "Bawełniana koszula rozpięta na T-shircie, szorty, sneakersy",
    ],
  },
  "Bangladesz": {
    woman: [
      "Sari z jedwabiu w żywych kolorach, złote bransoletki, henna",
      "Salwar kameez z haftem, chusta dupatta",
      "Anarkali – długa suknia z rozkloszowaniem, kolczyki jhumka",
      "Bluzka z haftem, spodnie palazzo, sandałki",
    ],
    man: [
      "Panjabi (długa koszula) i pyjama, sandały",
      "Kurta z lnu, ciemne spodnie proste, mokasyny",
      "Biała koszula, kamizelka, chinosy, brązowe buty",
      "Sherwani na uroczystszy wieczór, ciemne spodnie",
    ],
  },
  "ZEA (Dubaj)": {
    woman: [
      "Długa elegancka suknia (kaftan) z haftem, sandały na obcasie",
      "Sukienka maxi z jedwabiu, złota biżuteria, klutch",
      "Białe spodnie palazzo, jedwabny top, sandałki",
      "Cekinowa sukienka na wieczór, szpilki, mocna biżuteria",
    ],
    man: [
      "Biała lniana koszula, ciemne chinosy, brązowe loafersy",
      "Kandura (biała dishdasha) na klimatyczny wieczór, sandały skórzane",
      "Elegancka marynarka, biała koszula, ciemne spodnie, oksfordy",
      "Polo, jasne chinosy, mokasyny, drogi zegarek",
    ],
  },
  "Gruzja": {
    woman: [
      "Ciemna sukienka do kolan, wełniany szal, kozaki",
      "Biała koronkowa bluzka, długa spódnica, botki",
      "Sweter dopasowany, spódnica midi, kozaki za kolano",
      "Aksamitna sukienka bordowa, kolczyki, szpilki",
    ],
    man: [
      "Biała koszula, kamizelka, ciemne spodnie, buty skórzane",
      "Wełniany sweter, jeansy, botki",
      "Ciemna koszula, marynarka, spodnie proste, mokasyny",
      "Golf, marynarka tweedowa, chinosy, brogsy",
    ],
  },
  "Madagaskar": {
    woman: [
      "Lamba – tradycyjna kolorowa chusta narzucona na sukienkę",
      "Lekka sukienka maxi w kwiaty, sandały, kapelusz słomkowy",
      "Białe spodnie, luźna bluzka, sandały skórzane",
      "Sukienka mini z bawełny, klapki, torba wiklinowa",
    ],
    man: [
      "Biała lniana koszula, jasne spodnie, sandały",
      "Kolorowa koszula tropikalna, szorty, klapki",
      "Polo, chinosy podwinięte, mokasyny",
      "T-shirt, lekkie spodnie khaki, sneakersy płócienne",
    ],
  },
  "Dominikana": {
    woman: [
      "Sukienka salsera z falbanami, sandały na obcasie, kwiat we włosach",
      "Kolorowa sukienka mini, klapki, duże kolczyki koła",
      "Białe spodnie, top z falbaną, sandałki, bransoletki",
      "Bikini z narzutką plażową, kapelusz, klapki",
    ],
    man: [
      "Guayabera, białe spodnie, mokasyny",
      "Kolorowa koszula rozpięta, jeansy, sneakersy",
      "Biały T-shirt, szorty, klapki, łańcuszek",
      "Polo, chinosy, mokasyny, czapka baseballowa",
    ],
  },
  "Gwatemala": {
    woman: [
      "Huipil – haftowana bluzka Majów, długa spódnica w pasy, sandały skórzane",
      "Kwiecista sukienka maxi, sandałki, chusta z wełny",
      "Biała bluzka z haftem, jeansy, botki, srebrne kolczyki",
      "Kolorowa poncho-narzutka, jeansy proste, kozaki",
    ],
    man: [
      "Lniana koszula w geometryczne wzory Majów, spodnie khaki, sandały",
      "Wełniany sweter w warkocze, jeansy, brązowe botki",
      "Biały T-shirt, koszula w kratę narzucona, jeansy, sneakersy",
      "Kapelusz słomkowy, koszula lniana, chinosy, mokasyny",
    ],
  },
  "Papua-Nowa Gwinea": {
    woman: [
      "Meri blouse w żywych kolorach, długa spódnica, sandały",
      "Kwiecista sukienka maxi, kwiat we włosach, klapki",
      "Bluzka bez rękawów z tropikalnym printem, spódnica midi, sandały",
      "Bawełniana sukienka mini, korale z muszli, klapki",
    ],
    man: [
      "Koszula w tropikalny print, białe spodnie, klapki",
      "T-shirt, szorty, sandały skórzane, korale z muszli",
      "Lniana koszula rozpięta, jasne spodnie, mokasyny",
      "Kwiecista koszula, jeansy, sneakersy płócienne",
    ],
  },
  "Bułgaria": {
    woman: [
      "Biała bluzka z ludowym haftem, czerwona spódnica, martenica na nadgarstku",
      "Czarna sukienka midi, złote kolczyki, botki",
      "Lniana sukienka w kwiaty, sandały na płaskim",
      "Dżinsowa spódnica, biały top, adidasy",
    ],
    man: [
      "Biała lniana koszula, ciemne spodnie, mokasyny",
      "Czarny sweter, jeansy, botki",
      "Koszula w kratę, chinosy, sneakersy",
      "T-shirt, marynarka, jeansy, tenisówki",
    ],
  },
  "Słowenia": {
    woman: [
      "Zielona sukienka midi (kolor alpejskich łąk), sandały korkowe",
      "Wełniany sweter, dżinsy, kozaki",
      "Kwiecista bluzka, spódnica plisowana, baleriny",
      "Lniany kombinezon, adidasy, mały plecak",
    ],
    man: [
      "Kraciasta koszula flanelowa, jeansy, buty trekkingowe",
      "Sweter wełniany, chinosy, mokasyny",
      "Biała koszula, marynarka, jeansy, sneakersy",
      "T-shirt, softshellowa kurtka, spodnie techniczne, buty w góry",
    ],
  },
  "Słowacja": {
    woman: [
      "Biała bluzka z folkowym haftem, czerwona spódnica, botki",
      "Wełniany sweter, jeansy, buty za kostkę",
      "Sukienka w kwiaty, kardigan, baleriny",
      "Czarne legginsy, długi sweter, kozaki",
    ],
    man: [
      "Wełniany sweter w warkocze, jeansy, mokasyny",
      "Koszula flanelowa, chinosy, buty trekkingowe",
      "Ciemna koszula, jeansy, marynarka, botki",
      "Bluza z kapturem, jeansy, sneakersy",
    ],
  },
  "Litwa": {
    woman: [
      "Lniana sukienka w kolorze piaskowym, bursztynowy naszyjnik",
      "Biała bluzka, spódnica maxi, sandały",
      "Wełniany sweter, jeansy, kozaki",
      "Sukienka midi z długim rękawem, botki, długi płaszcz",
    ],
    man: [
      "Biała lniana koszula, jasne spodnie, mokasyny",
      "Sweter z golfem, jeansy, botki",
      "Koszula w drobne prążki, chinosy, sneakersy",
      "T-shirt, koszula narzucona, jeansy, tenisówki",
    ],
  },
  "Łotwa": {
    woman: [
      "Biała lniana sukienka, wieniec z polnych kwiatów we włosach",
      "Wełniany kardigan, dżinsy, kozaki",
      "Bluzka z ludowym motywem, spódnica, botki",
      "Sukienka midi, długi szal, płaskie buty",
    ],
    man: [
      "Lniana koszula w kolorze naturalnym, jasne spodnie, mokasyny",
      "Sweter wełniany, jeansy, botki",
      "T-shirt, bluza, chinosy, sneakersy",
      "Koszula flanelowa, jeansy, buty za kostkę",
    ],
  },
  "Estonia": {
    woman: [
      "Minimalistyczna czarna sukienka, srebrne kolczyki, botki",
      "Wełniany sweter, jeansy, martensy",
      "Biała bluzka, spódnica plisowana, baleriny",
      "Duży sweter oversize, legginsy, kozaki",
    ],
    man: [
      "Czarny golf, jeansy, sneakersy",
      "Ciemna koszula, wełniany sweter, chinosy, botki",
      "Bluza techniczna, jeansy, buty trekkingowe",
      "Biały T-shirt, marynarka, jeansy, martensy",
    ],
  },
  "Albania": {
    woman: [
      "Czerwona sukienka mini, czarne szpilki, ciemna kredka na oczach",
      "Biała bluzka, dżinsy z wysokim stanem, sandały na obcasie",
      "Czarna sukienka koktajlowa, złote kolczyki, szpilki",
      "Kwiecista bluzka, dżinsy, botki",
    ],
    man: [
      "Czarna koszula, ciemne jeansy, mokasyny",
      "Biały T-shirt, marynarka, jeansy, sneakersy",
      "Koszula w drobne prążki, chinosy, mokasyny",
      "Polo, jeansy, białe tenisówki",
    ],
  },
  "Bośnia i Hercegowina": {
    woman: [
      "Sukienka midi w ciepłych ziemistych kolorach, chusta na ramionach",
      "Bluzka z haftem, jeansy, kozaki",
      "Długa spódnica, biały top, baleriny",
      "Czarna sukienka, srebrne kolczyki, botki",
    ],
    man: [
      "Biała koszula, kamizelka, ciemne spodnie, mokasyny",
      "Sweter wełniany, jeansy, botki",
      "Koszula w kratę, chinosy, sneakersy",
      "T-shirt, marynarka, jeansy, tenisówki",
    ],
  },
  "Malta": {
    woman: [
      "Biała lniana sukienka, złote sandały, słomkowy kapelusz",
      "Sukienka midi w kolorze morskiej wody, sandały korkowe",
      "Kwiecista sukienka, espadryle, okulary przeciwsłoneczne",
      "Krótkie szorty, biała bluzka, sandały",
    ],
    man: [
      "Lniana koszula, jasne szorty, mokasyny bez skarpetek",
      "Biały T-shirt, jasne spodnie, sneakersy",
      "Koszula w drobne paski, chinosy, sandały skórzane",
      "Polo, szorty, espadryle",
    ],
  },
  "Cypr": {
    woman: [
      "Grecko-cypryjska sukienka maxi w bieli, sandały gladiatorki",
      "Turkusowa bluzka, biała spódnica, sandały złote",
      "Kwiecista sukienka, słomkowy kapelusz, klapki",
      "Krótka sukienka, baleriny, kolczyki koła",
    ],
    man: [
      "Biała lniana koszula, beżowe spodnie, mokasyny",
      "Polo turkusowe, szorty, espadryle",
      "T-shirt, jasne chinosy, sandały skórzane",
      "Lniany komplet w kolorze piaskowym, klapki",
    ],
  },
  "Luksemburg": {
    woman: [
      "Elegancka sukienka midi w granacie, szpilki, perły",
      "Biała bluzka, spódnica ołówkowa, czółenka",
      "Płaszcz camel, jeansy, botki na obcasie",
      "Kaszmirowy sweter, spódnica plisowana, kozaki",
    ],
    man: [
      "Marynarka, biała koszula, ciemne spodnie, oksfordy",
      "Sweter w serek, koszula, chinosy, mokasyny",
      "Kaszmirowy płaszcz, jeansy, botki",
      "Elegancki golf, marynarka, spodnie garniturowe",
    ],
  },
  "Hongkong": {
    woman: [
      "Cheongsam (qipao) w nowoczesnym printie, szpilki",
      "Czarna sukienka mini, wysoki koczek, kolczyki geometryczne",
      "Biała bluzka, spódnica ołówkowa, czółenka",
      "Oversize marynarka, mini spódnica, martensy",
    ],
    man: [
      "Czarna koszula, wąskie spodnie, oksfordy",
      "Marynarka bez koszuli, T-shirt, jeansy slim, sneakersy",
      "Biała koszula, spodnie chino, mokasyny",
      "Streetwearowa bluza, cargo, high-topy",
    ],
  },
  "Laos": {
    woman: [
      "Sinh – tradycyjna długa spódnica, biała bluzka, sandały",
      "Lniana sukienka w naturalnym kolorze, płaskie sandały",
      "Kwiecista bluzka, jasne spodnie, klapki",
      "Sukienka midi z bawełny, słomkowy kapelusz",
    ],
    man: [
      "Lniana koszula, jasne spodnie, sandały",
      "T-shirt bawełniany, szorty, klapki",
      "Koszula w naturalnym kolorze, chinosy, mokasyny",
      "Bawełniana koszula z krótkim rękawem, szorty, sneakersy",
    ],
  },
  "Arabia Saudyjska": {
    woman: [
      "Elegancka długa suknia (kaftan) w bogatym kolorze, kolczyki i bransolety",
      "Długa czarna sukienka z haftem, szal na ramiona, sandały na obcasie",
      "Jedwabna tunika, szerokie spodnie, szpilki",
      "Sukienka maxi z długim rękawem, złote akcesoria, chusta",
    ],
    man: [
      "Biała koszula z długim rękawem, ciemne spodnie, mokasyny",
      "Lniana tunika, jasne spodnie, sandały skórzane",
      "Elegancki komplet: koszula, marynarka, spodnie, oksfordy",
      "Polo, chinosy, mokasyny",
    ],
  },
  "Wenezuela": {
    woman: [
      "Kolorowa sukienka z falbanami, szpilki, duże kolczyki",
      "Czerwona sukienka mini, złote sandały, wysoki koczek",
      "Biała bluzka, spódnica midi w kwiaty, sandały",
      "Krótka sukienka koktajlowa, szpilki, długie włosy w lokach",
    ],
    man: [
      "Guayabera – lniana wyszywana koszula, jasne spodnie, mokasyny",
      "Biała koszula, ciemne dżinsy, sneakersy",
      "T-shirt, marynarka, chinosy, tenisówki",
      "Kolorowa koszula, jeansy, mokasyny",
    ],
  },
  "Haiti": {
    woman: [
      "Kolorowa sukienka w karaibskim printie, chusta w turban, obręcze",
      "Biała bluzka, kwiecista spódnica midi, sandały",
      "Sukienka maxi w kwiaty, klapki, kolczyki koła",
      "Krótka sukienka w mocnym kolorze, złote sandały",
    ],
    man: [
      "Lniana koszula w kremie, ciemne spodnie, mokasyny",
      "Kolorowa koszula tropikalna, jasne spodnie, klapki",
      "T-shirt, jeansy, sneakersy, panama na głowie",
      "Biała koszula, szorty, sandały skórzane",
    ],
  },
  "Barbados": {
    woman: [
      "Sukienka mini w tropikalnym printie, sandały na koturnie",
      "Bikini pod przewiewną narzutką maxi, klapki, kapelusz",
      "Biała sukienka midi, słomkowe sandały, duże kolczyki",
      "Kolorowy komplet: top i spódnica, klapki, okulary Rihanny",
    ],
    man: [
      "Kolorowa koszula w kwiaty, białe szorty, klapki",
      "T-shirt, jasne spodnie lniane, mokasyny",
      "Polo, szorty, sandały skórzane",
      "Biały T-shirt, jeansy, sneakersy, panama",
    ],
  },
  "Malediwy": {
    woman: [
      "Zwiewna sukienka maxi w kwiaty, sandały, kwiat we włosach",
      "Lniana koszula narzucona na top, spodnie palazzo",
      "Kolorowa spódnica sarong, prosty biały top",
      "Turkusowa sukienka midi, złote bransoletki, klapki",
    ],
    man: [
      "Biała lniana koszula, jasne szorty, klapki",
      "Kolorowa koszula w liście, chinosy, espadryle",
      "Prosty T-shirt, lniane spodnie, boso w domu",
      "Koszula z krótkim rękawem, słomkowy kapelusz, sandały",
    ],
  },
  "Paragwaj": {
    woman: [
      "Biała haftowana bluzka (ñandutí), lniana spódnica",
      "Zwiewna sukienka w naturalnym kolorze, skórzane sandały",
      "Koronkowy top, jeansy, wiklinowa torebka",
      "Sukienka midi z falbaną, kolczyki z drewna",
    ],
    man: [
      "Lniana koszula, jasne spodnie, skórzane sandały",
      "Biała koszula z podwiniętymi rękawami, chinosy",
      "Polo, jeansy, kapelusz z szerokim rondem",
      "T-shirt, spodnie cargo, mokasyny",
    ],
  },
  "Panama": {
    woman: [
      "Kolorowa sukienka z falbaną w stylu pollera",
      "Biały top, kwiecista spódnica midi, kwiat we włosach",
      "Lniany komplet w pastelu, sandały",
      "Sukienka koszulowa, wiklinowa torebka, klapki",
    ],
    man: [
      "Biała koszula guayabera, jasne spodnie, kapelusz panama",
      "Lniana koszula w paski, chinosy, mokasyny",
      "Polo, szorty, espadryle",
      "Biały T-shirt, lniana marynarka, jeansy",
    ],
  },
  "Armenia": {
    woman: [
      "Bordowa sukienka z długim rękawem, złota biżuteria",
      "Czarna spódnica midi, haftowana bluzka",
      "Granatowa sukienka kopertowa, szpilki",
      "Sweter w kolorze wina, spodnie z kantem, chusta",
    ],
    man: [
      "Ciemna koszula, czarne spodnie, skórzane buty",
      "Sweter z golfem, marynarka, jeansy",
      "Biała koszula, kamizelka, spodnie garniturowe",
      "Granatowy sweter, chinosy, brązowe buty",
    ],
  },
  "Białoruś": {
    woman: [
      "Biała bluzka z czerwonym haftem, spódnica midi",
      "Lniana sukienka w naturalnym kolorze, wianek",
      "Ciepły sweter, wełniana spódnica, kozaki",
      "Biała sukienka z czerwonym paskiem, warkocz",
    ],
    man: [
      "Biała lniana koszula z haftowanym kołnierzem, ciemne spodnie",
      "Sweter w warkocze, jeansy, skórzane buty",
      "Kraciasta koszula, spodnie sztruksowe",
      "Prosty biały T-shirt, kamizelka, chinosy",
    ],
  },
  "Czarnogóra": {
    woman: [
      "Czarna sukienka midi, złote kolczyki koła",
      "Biała lniana koszula, spodnie palazzo, sandały",
      "Sukienka w morskie paski, espadryle",
      "Czerwony top, dżinsowa spódnica, okulary przeciwsłoneczne",
    ],
    man: [
      "Czarna koszula, jasne spodnie, mokasyny",
      "Biały T-shirt, lniana marynarka, jeansy",
      "Polo w paski, szorty, sneakersy",
      "Granatowa koszula z podwiniętymi rękawami, chinosy",
    ],
  },
  "Macedonia Północna": {
    woman: [
      "Haftowana bluzka w czerwone wzory, czarna spódnica",
      "Zwiewna sukienka midi, skórzany pasek, sandały",
      "Bordowy sweter, jeansy, kolczyki z monetami",
      "Biała sukienka z haftem, plecione sandały",
    ],
    man: [
      "Biała koszula, ciemna kamizelka, spodnie proste",
      "Czarny sweter, jeansy, skórzane buty",
      "Koszula w kratę, chinosy, mokasyny",
      "Prosty T-shirt, marynarka, ciemne spodnie",
    ],
  },
  "Liechtenstein": {
    woman: ["Wełniany sweter, spódnica midi, botki", "Dirndl lub sukienka w kratkę", "Kurtka puchowa, jeansy, czapka", "Bluzka z haftem, kamizelka, buty trekkingowe"],
    man: ["Flanelowa koszula, sweter, jeansy", "Kamizelka w stylu alpejskim, chinosy", "Polar, spodnie outdoorowe, buty trekkingowe", "Koszula w kratę, sztruksy, botki"],
  },
  "Monako": {
    woman: ["Biała sukienka midi, perły, szpilki", "Granatowy komplet w marynarskim stylu", "Jedwabna bluzka, spodnie z wysokim stanem", "Mała czarna, okulary przeciwsłoneczne"],
    man: ["Granatowa marynarka, biała koszula, chinosy", "Polo, lniane spodnie, mokasyny", "Garnitur w jasnym kolorze", "Koszula w paski, szorty, espadryle"],
  },
  "San Marino": {
    woman: ["Bordowa sukienka, złoty naszyjnik", "Lniana bluzka, spódnica midi", "Sweter, jeansy, płaszcz", "Sukienka w drobne kwiaty, sandały"],
    man: ["Koszula, kamizelka, ciemne spodnie", "Sweter, chinosy, skórzane buty", "Lniana koszula, jasne spodnie", "Marynarka, T-shirt, jeansy"],
  },
  "Mołdawia": {
    woman: ["Biała bluzka z czerwonym haftem", "Bordowa sukienka midi", "Sweter, wełniana spódnica, kozaki", "Kwiecista sukienka, chusta"],
    man: ["Biała koszula z haftem, ciemne spodnie", "Sweter w kolorze wina, jeansy", "Koszula, kamizelka, skórzane buty", "Lniana koszula, chinosy"],
  },
  "Kosowo": {
    woman: ["Czerwona bluzka, czarna spódnica", "Elegancka czarna sukienka, złote kolczyki", "Sweter, jeansy, botki", "Sukienka midi, skórzany pasek"],
    man: ["Czarna koszula, ciemne jeansy", "Biała koszula, czarna kamizelka", "Sweter, chinosy, mokasyny", "T-shirt, skórzana kurtka, jeansy"],
  },
  "Andora": {
    woman: ["Kurtka narciarska, legginsy, ciepła czapka", "Gruby sweter, spódnica, kozaki", "Flanelowa koszula, jeansy", "Polar, spodnie outdoorowe"],
    man: ["Kurtka puchowa, jeansy", "Sweter z golfem, sztruksy", "Polar, spodnie trekkingowe", "Flanelowa koszula, chinosy"],
  },
  "Ameryka Środkowa – kultura majańska": {
    woman: ["Haftowana bluzka, kolorowa spódnica", "Sukienka w intensywnych barwach", "Biały top, spódnica midi, sandały", "Lniany komplet, kolorowa chusta"],
    man: ["Guayabera, jasne spodnie", "Lniana koszula, chinosy", "Koszula w kolorowe wzory, jeansy", "T-shirt, słomkowy kapelusz"],
  },
  "Małe Antyle – Karaiby anglojęzyczne": {
    woman: ["Kolorowa sukienka maxi", "Top, spódnica w tropikalne wzory", "Lniany komplet, sandały", "Sukienka w kratkę madras"],
    man: ["Koszula w kwiaty, lniane spodnie", "Polo, szorty, espadryle", "Biała koszula, jasne chinosy", "T-shirt, słomkowy kapelusz"],
  },
  "Trynidad i Tobago": {
    woman: ["Kolorowa sukienka z falbaną", "Top z cekinami, spódnica", "Saree lub tunika z haftem", "Sukienka maxi, duże kolczyki"],
    man: ["Koszula w jaskrawe wzory, jasne spodnie", "Kurta, chinosy", "Lniana koszula, szorty", "T-shirt w barwach karnawału"],
  },
  "Bahamy": {
    woman: ["Turkusowa sukienka maxi", "Biały top, kolorowa spódnica", "Sukienka w muszle, sandały", "Lniany komplet, kapelusz"],
    man: ["Koszula w tropikalne wzory, szorty", "Lniana koszula, jasne spodnie", "Polo, chinosy, espadryle", "T-shirt, słomkowy kapelusz"],
  },
  "Gujany": {
    woman: ["Saree lub tunika z haftem", "Kolorowa sukienka midi", "Bluzka kreolska, spódnica", "Lniany komplet, złote bransoletki"],
    man: ["Kurta, jasne spodnie", "Koszula w kolorowe wzory", "Lniana koszula, chinosy", "T-shirt, lekkie spodnie"],
  },
  "Państwa Zatoki Perskiej": {
    woman: ["Długa abaja lub maxi sukienka", "Kaftan z haftem", "Szeroka tunika, spodnie palazzo", "Długa spódnica, bluzka z długim rękawem"],
    man: ["Biała dishdasha lub długa koszula", "Lniana koszula, jasne spodnie", "Kurta, chinosy", "Koszula z długim rękawem, mokasyny"],
  },
  "Azja Centralna – kultury turkijskie": {
    woman: ["Haftowana kamizelka, długa sukienka", "Sweter, spódnica midi", "Tunika z wzorem ikat", "Płaszcz, wełniana chusta"],
    man: ["Kamizelka, koszula, ciemne spodnie", "Sweter, jeansy, filcowy kapelusz", "Koszula z wzorem ikat", "Kurtka, chinosy, botki"],
  },
  "Tadżykistan": {
    woman: ["Sukienka z wzorem ikat", "Tunika, szerokie spodnie", "Długa spódnica, haftowana bluzka", "Kolorowa chusta, sukienka midi"],
    man: ["Chapan lub długi płaszcz", "Koszula, kamizelka, spodnie", "Sweter, chinosy", "Tunika, jasne spodnie"],
  },
  "Azerbejdżan": {
    woman: ["Bordowa sukienka, złota biżuteria", "Haftowana bluzka, czarna spódnica", "Sweter, spodnie z kantem", "Sukienka z geometrycznym wzorem"],
    man: ["Ciemna koszula, marynarka", "Sweter, chinosy", "Biała koszula, kamizelka", "Koszula, skórzane buty"],
  },
  "Irak": {
    woman: ["Długa sukienka z haftem", "Tunika, szerokie spodnie", "Kaftan, złote bransoletki", "Bluzka z długim rękawem, spódnica"],
    man: ["Długa koszula lub dishdasha", "Koszula, ciemne spodnie", "Kurta, chinosy", "Lniana koszula, mokasyny"],
  },
  "Jemen": {
    woman: ["Długa czarna sukienka z haftem", "Kolorowa tunika, spodnie", "Kaftan, srebrna biżuteria", "Maxi spódnica, bluzka"],
    man: ["Długa koszula, marynarka", "Koszula, spodnie", "Kurta, chusta", "Lniana koszula, jasne spodnie"],
  },
  "Oman": {
    woman: ["Kolorowa tunika, szerokie spodnie", "Kaftan z haftem", "Abaja lub długa sukienka", "Bluzka z długim rękawem, maxi spódnica"],
    man: ["Biała dishdasha lub długa koszula", "Kurta, jasne spodnie", "Lniana koszula, mokasyny", "Koszula, chinosy"],
  },
  "Syria": {
    woman: ["Sukienka midi z haftem", "Bluzka, spódnica, chusta", "Elegancka sukienka, złote kolczyki", "Sweter, spodnie z kantem"],
    man: ["Biała koszula, ciemne spodnie", "Kamizelka, koszula", "Sweter, chinosy", "Marynarka, T-shirt"],
  },
  "Bhutan": {
    woman: ["Kira lub długa spódnica, żakiet", "Sukienka midi, haftowana kurtka", "Sweter, długa spódnica", "Kolorowa chusta, płaszcz"],
    man: ["Gho lub długi szlafrokowy płaszcz", "Koszula, kamizelka, spodnie", "Sweter, chinosy", "Polar, spodnie trekkingowe"],
  },
  "Brunei": {
    woman: ["Baju kurung lub długa tunika", "Sukienka maxi, chusta", "Bluzka z długim rękawem, spódnica", "Kaftan w złote wzory"],
    man: ["Baju melayu lub koszula z długim rękawem", "Koszula batik, spodnie", "Kurta, chinosy", "Lniana koszula, mokasyny"],
  },
  "Mjanma": {
    woman: ["Longyi lub spódnica wiązana, bluzka", "Sukienka w pastelach", "Lniana bluzka, spódnica midi", "Tunika, sandały"],
    man: ["Longyi lub spódnica wiązana, koszula", "Lniana koszula, jasne spodnie", "Polo, chinosy", "T-shirt, sandały"],
  },
  "Timor Wschodni": {
    woman: ["Spódnica z tkaniny tais", "Kolorowa sukienka midi", "Biała bluzka, długa spódnica", "Lniany komplet, sandały"],
    man: ["Koszula, szal tais", "Lniana koszula, spodnie", "Polo, chinosy", "T-shirt, lekkie spodnie"],
  },
  "Korea Północna": {
    woman: ["Hanbok lub długa sukienka", "Bluzka, spódnica midi", "Sweter, spodnie z kantem", "Płaszcz, prosta sukienka"],
    man: ["Koszula, ciemne spodnie", "Marynarka, biała koszula", "Sweter, chinosy", "Płaszcz, spodnie garniturowe"],
  },
};
