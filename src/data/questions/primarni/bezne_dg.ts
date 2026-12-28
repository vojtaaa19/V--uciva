import type { QuizQuestion } from '../../../types/quiz';

export const PP_BEZNE_DG_QUESTIONS: QuizQuestion[] = [
  {
    id: 'pp_dg_01',
    topic: 'pp_bezne_dg',
    question: 'Které lymfatické struktury tvoří tzv. Waldeyerův lymfatický okruh v oblasti nosohltanu a hltanu?',
    options: [
      'Patrové, nosohltanové, jazykové a tubární mandle',
      'Štítná žláza a příštítná tělíska',
      'Slzní a příušní slinné žlázy',
      'Plícní hily a nadledviny',
    ],
    correctIndices: [0],
    explanation:
      'Waldeyerův okruh představuje první imunitní bariéru na vstupu do dýchacích a trávicích cest; při infekci dochází k zánětu zejména patrových mandlí (angína / tonzilitida).',
  },
  {
    id: 'pp_dg_02',
    topic: 'pp_bezne_dg',
    question: 'Jaké je základní klinické rozdělení angín?',
    options: [
      'Samostatné (primární, např. bakteriální) a sdružené (při jiném onemocnění, např. infekční mononukleóze či spále)',
      'Pouze letní a zimní',
      'Pouze jednostranné a oboustranné',
      'Výhradně virové a traumatické',
    ],
    correctIndices: [0],
    explanation:
      'Rozlišujeme angíny samostatné a sdružené (např. u EBV mononukleózy, hematologických chorob nebo jiných systémových infekcí) — odlišení určuje léčbu i prognózu.',
    image: './images/primarni/dg_angina_foto.jpg',
    imageAlt: 'Klinický obraz hnisavé angíny (akutní tonzilitidy) s čepy na mandlích',
    imageCaption: 'Akutní tonzilitida (angína): hyperémie a bělavé povlaky/čepy na patrových mandlích',
  },
  {
    id: 'pp_dg_03',
    topic: 'pp_bezne_dg',
    question: 'Jaký je lék první volby a doporučená délka léčby u streptokokové bakteriální angíny?',
    options: [
      'Penicilin po dobu 7–10 dnů',
      'Ibuprofen po dobu 2 dnů',
      'Amoxicilin pouze na 1 jednorázovou dávku',
      'Antimykotika na 3 měsíce',
    ],
    correctIndices: [0],
    explanation:
      'Lékem první volby zůstává klasický penicilin (7–10 dní) pro vynikající citlivost Streptococcus pyogenes; při alergii se volí makrolidy. Důležité je odlišit bakteriální angínu (CRP, streptest) od virové.',
  },
  {
    id: 'pp_dg_04',
    topic: 'pp_bezne_dg',
    question: 'Které příznaky jsou typické pro nebezpečnou komplikaci angíny — peritonzilární absces? (vyber 3)',
    options: [
      'Výrazná jednostranná bolest v krku a vyklenutí patrového oblouku s odtlačením čípku',
      'Trismus (bolestivé omezení otevírání úst)',
      'Zahuhňaný hlas („horký brambor v ústech“) a obtížné polykání slin',
      'Zlepšení příznaků do 2 hodin bez jakékoli léčby',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Peritonzilární absces (a vzácnější tonzilogenní sepse) vyžaduje neodkladné vyšetření na ORL (punkce/incize, ATB). Typickým varovným příznakem je trismus a asymetrie patrových oblouků.',
    image: './images/primarni/dg_peritonzilarni_absces.jpg',
    imageAlt: 'Klinický obraz peritonzilárního abscesu s asymetrickým vyklenutím a odtlačením uvuly',
    imageCaption: 'Peritonzilární absces: asymetrie patrového oblouku a odtlačení čípku',
  },
  {
    id: 'pp_dg_05',
    topic: 'pp_bezne_dg',
    question: 'Kdy typicky kulminuje sezóna chřipky v ČR a od jaké nemocnosti se mluví o chřipkové epidemii?',
    options: [
      'Maximum prosinec–březen; epidemie při > 2000 nemocných na 100 000 obyvatel',
      'Maximum červen–srpen; epidemie při > 10 nemocných na 100 000',
      'Celoročně stejně; epidemie neexistuje',
      'Pouze v říjnu; epidemie při > 50 000 na 100 000',
    ],
    correctIndices: [0],
    explanation:
      'Sezónní maximum chřipky v ČR spadá mezi prosinec a březen; za hranici epidemie se považuje výskyt převyšující 2000 případů na 100 000 obyvatel.',
  },
  {
    id: 'pp_dg_06',
    topic: 'pp_bezne_dg',
    question: 'Za jak dlouho po očkování proti chřipce se obvykle vytvoří ochranná imunita?',
    options: ['Ihned za 2 hodiny', 'Přibližně za 14 dní', 'Až za 6 měsíců', 'Za 2 roky'],
    correctIndices: [1],
    explanation:
      'Ochranné protilátky se vytvoří zhruba do 2 týdnů od aplikace vakcíny; ideální dobou k očkování je podzim (září–listopad) ještě před vrcholem sezóny.',
  },
  {
    id: 'pp_dg_07',
    topic: 'pp_bezne_dg',
    question: 'O kolik snižuje očkování proti chřipce u kardiaků riziko cévní mozkové příhody (CMP) a infarktu myokardu (IM) podle přednášky?',
    options: [
      '↓ CMP o 55 % a ↓ IM o 67 %',
      '↓ CMP o 2 % a ↑ IM o 10 %',
      'Nemá žádný vliv na srdečně-cévní příhody',
      '↓ CMP o 99 % a ↓ IM o 100 %',
    ],
    correctIndices: [0],
    explanation:
      'Těžká chřipková infekce výrazně zatěžuje kardiovaskulární systém a destabilizuje aterosklerotické pláty. Očkování přináší kardiakům výrazný ochranný efekt.',
  },
  {
    id: 'pp_dg_08',
    topic: 'pp_bezne_dg',
    question: 'Proč se dětem a dospívajícím při chřipce a jiných virózách nesmějí podávat salicyláty (kyselina acetylsalicylová)?',
    options: [
      'Pro riziko vzniku život ohrožujícího Reyeova syndromu (poškození jater a mozku)',
      'Protože okamžitě způsobují alergii na lepek',
      'Protože zvyšují tělesnou teplotu nad 42 °C',
      'Protože ničí účinek vitaminu C',
    ],
    correctIndices: [0],
    explanation:
      'Podání kyseliny acetylsalicylové při virových infekcích u dětí a dospívajících (do cca 15–16 let) je spojeno s rizikem Reyeova syndromu; volí se paracetamol nebo ibuprofen.',
  },
  {
    id: 'pp_dg_09',
    topic: 'pp_bezne_dg',
    question: 'Kdy byl v České republice potvrzen první případ onemocnění COVID-19?',
    options: ['1. března 2020', '1. ledna 2018', '15. srpna 2022', '10. listopadu 2015'],
    correctIndices: [0],
    explanation:
      'První potvrzené případy COVID-19 v ČR byly hlášeny 1. března 2020. Onemocnění se může projevit od mírného kataru až po závažnou oboustrannou virovou pneumonii.',
    image: './images/primarni/dg_covid_ct.jpg',
    imageAlt: 'CT obraz plic s typickými opacitami mléčného skla u pneumonie COVID-19',
    imageCaption: 'COVID-19: typický CT nález oboustranných opacit mléčného skla',
  },
  {
    id: 'pp_dg_10',
    topic: 'pp_bezne_dg',
    question: 'Jakým mechanismem působí antivirotikum Paxlovid a na jaký důležitý problém musí sestra s lékařem vždy pamatovat?',
    options: [
      'Inhibuje virovou proteázu (brání množení viru); má četné závažné lékové interakce (ritonavir)',
      'Je to antibiotikum proti bakteriím; nemá žádné lékové interakce',
      'Působí jako vitamin D bez nutnosti kontroly chronické medikace',
      'Rozpouští krevní sraženiny v plicích',
    ],
    correctIndices: [0],
    explanation:
      'Paxlovid (nirmatrelvir + ritonavir) se nasazuje včas rizikovým pacientům, ale ritonavir silně inhibuje CYP3A4 — před předpisem je vždy nutné důkladně zkontrolovat všechny chronické léky pacienta.',
  },
  {
    id: 'pp_dg_11',
    topic: 'pp_bezne_dg',
    question: 'Které základní bezpečnostní pravidlo platí bezprostředně po podání jakékoli očkovací látky?',
    options: [
      'Pacient zůstává pod dohledem v čekárně (poblíž ordinace) minimálně 30 minut pro případ anafylaktické reakce',
      'Pacient okamžitě odchází běžet maraton',
      'Očkovaný může hned po vpichu odejít bez čekání, pokud spěchá',
      'Dohlíží se pouze po prvním očkování v dětství',
    ],
    correctIndices: [0],
    explanation:
      'Půlhodinový dohled po vakcinaci je klíčovým bezpečnostním opatřením, protože většina závažných alergických (anafylaktických) reakcí nastupuje v prvních minutách po aplikaci.',
    image: './images/primarni/dg_vakcinace_im.jpg',
    imageAlt: 'Správná technika intramuskulární aplikace vakcíny do deltového svalu',
    imageCaption: 'Intramuskulární aplikace vakcíny do deltového svalu + 30 min dohled',
  },
  {
    id: 'pp_dg_12',
    topic: 'pp_bezne_dg',
    question: 'Jaké minimální odstupy se obecně dodržují mezi různými očkováními (pokud nejsou podána současně)?',
    options: [
      'Po živé vakcíně 1 měsíc (u BCG 2 měsíce); po inaktivované (neživé) 14 dní',
      'Po každé vakcíně vždy 5 let',
      'Nikdy nelze aplikovat dvě vakcíny v jednom dni',
      'Mezi všemi vakcínami stačí 12 hodin',
    ],
    correctIndices: [0],
    explanation:
      'Zapamatuj si základní intervaly: inaktivovaná (neživá) vakcína = 14 dní, živá oslabená = 1 měsíc (4 týdny), BCG = 2 měsíce. Zároveň se řada vakcín dá podat simultánně do různých míst.',
  },
  {
    id: 'pp_dg_13',
    topic: 'pp_bezne_dg',
    question: 'Jaké je základní očkovací schéma proti tetanu u dosud neočkovaného dospělého a interval přeočkování?',
    options: [
      'Základní schéma: 0 / 6–10 týdnů / 6–10 měsíců; přeočkování každých 10–15 let (nad 60 let po 10 letech)',
      'Pouze 1 dávka na celý život bez přeočkování',
      'Každý měsíc po dobu 5 let',
      'Přeočkování až po 40 letech',
    ],
    correctIndices: [0],
    explanation:
      'Základní očkování má 3 dávky (0, 6–10 týdnů, 6–10 měsíců). Přeočkování u dospělých se provádí po 10–15 letech a u osob nad 60 let častěji — každých 10 let.',
    image: './images/primarni/dg_ockovaci_kalendar_dospeli.jpg',
    imageAlt: 'Přehled očkovacího kalendáře a doporučených vakcín pro dospělé v ČR',
    imageCaption: 'Očkovací kalendář dospělých v ČR: povinné i doporučené vakcíny',
  },
  {
    id: 'pp_dg_14',
    topic: 'pp_bezne_dg',
    question: 'Kdo je autorem zdiskreditované a stažené studie z roku 1998, která vyvolala mýtus o souvislosti vakcíny MMR s autismem?',
    options: ['Andrew Wakefield', 'Robert Koch', 'Louis Pasteur', 'Edward Jenner'],
    correctIndices: [0],
    explanation:
      'Článek Andrewa Wakefielda z roku 1998 byl pro hrubé manipulace s daty a střet zájmů časopisem Lancet zcela stažen a autor přišel o lékařskou licenci; rozsáhlé studie žádnou souvislost s autismem nepotvrdily.',
  },
  {
    id: 'pp_dg_15',
    topic: 'pp_bezne_dg',
    question: 'Co platí pro hlášení nežádoucích účinků vakcín na SÚKL v ČR?',
    options: [
      'Hlášena jsou podezření na závažné či neočekávané reakce (přibližně 0,1 % aplikací); každé hlášení se pečlivě vyhodnocuje',
      'Po očkování neexistuje možnost hlásit nežádoucí účinky',
      'Hlásí se 100 % očkovaných jako těžká reakce',
      'Nežádoucí účinky se hlásí na policii',
    ],
    correctIndices: [0],
    explanation:
      'Farmakovigilance (SÚKL) nepřetržitě sleduje bezpečnost očkovacích látek. Běžná lokální bolest či subfebrilie jsou očekávanou známkou imunitní odpovědi; hlášení se týká přibližně 0,1 % případů.',
  },
  {
    id: 'pp_dg_16',
    topic: 'pp_bezne_dg',
    question: 'Jakou celoživotní prevalenci mají bolesti zad (VAS — vertebrogenní algický syndrom) a jakou část pracovních neschopností tvoří?',
    options: [
      'Prevalence 60–90 % populace; přibližně 1/3 všech pracovních neschopností',
      'Prevalence méně než 1 %; zanedbatelný dopad na PN',
      'Prevalence 5 % pouze u dětí',
      'Tvoří 99 % všech úmrtí v ČR',
    ],
    correctIndices: [0],
    explanation:
      'Bolesti zad patří k nejčastějším důvodům návštěvy praktického lékaře i pracovní neschopnosti (cca třetina PN), přesto mají ve většině případů příznivou prognózu při správné péči.',
  },
  {
    id: 'pp_dg_17',
    topic: 'pp_bezne_dg',
    question: 'Kolik obratlů tvoří krční, hrudní a bederní páteř (typické počty)?',
    options: [
      'C7 (krční), Th12 (hrudní), L5 (bederní)',
      'C5, Th10, L8',
      'C12, Th5, L7',
      'C3, Th7, L12',
    ],
    correctIndices: [0],
    explanation:
      'Lidská páteř obsahuje 7 krčních (C1–C7), 12 hrudních (Th1–Th12) a 5 bederních (L1–L5) obratlů, dále kost křížovou a kostrč.',
  },
  {
    id: 'pp_dg_18',
    topic: 'pp_bezne_dg',
    question: 'Ze kterých dvou hlavních částí se skládá meziobratlová ploténka?',
    options: [
      'Vazivový prstenec (anulus fibrosus) a rosolovité jádro (nucleus pulposus)',
      'Sklovina a dentin',
      'Kortikalis a periost',
      'Perikard a endokard',
    ],
    correctIndices: [0],
    explanation:
      'Pružné rosolovité jádro (nucleus pulposus) tlumí nárazy a pevný vnější vazivový prstenec (anulus fibrosus) je udržuje uvnitř ploténky.',
    image: './images/primarni/dg_plotenka_anatomie.jpg',
    imageAlt: 'Anatomické schéma meziobratlové ploténky: anulus fibrosus a nucleus pulposus',
    imageCaption: 'Anatomie meziobratlové ploténky (anulus fibrosus + nucleus pulposus)',
  },
  {
    id: 'pp_dg_19',
    topic: 'pp_bezne_dg',
    question: 'Co nastává při výhřezu meziobratlové ploténky (hernii disku)?',
    options: [
      'Po narušení anulus fibrosus se vysouvá nucleus pulposus a může utlačovat míšní kořen či duralní vak',
      'Páteřní svaly se změní v chrupavku',
      'Obratle se spojí v jednu rovnou kost bez plotének',
      'Dochází ke zlomenině žebra',
    ],
    correctIndices: [0],
    explanation:
      'Výhřez ploténky se často projevuje radikulární (kořenovou) bolestí vystřelující do končetiny v příslušném dermatomu, případně poruchou citlivosti či síly.',
    image: './images/primarni/dg_vyhrez_plotenky.jpg',
    imageAlt: 'Schéma fází poškození a výhřezu meziobratlové ploténky s útlakem kořene',
    imageCaption: 'Výhřez ploténky: protruze/extruze a možné dráždění míšního kořene',
  },
  {
    id: 'pp_dg_20',
    topic: 'pp_bezne_dg',
    question: 'Jaký je přesný rozdíl mezi spondylolýzou a spondylolistézou?',
    options: [
      'Spondylolýza = defekt (přerušení) oblouku/isthmu obratle bez posunu; spondylolistéza = posun těla obratle vůči sousednímu',
      'Spondylolýza je zánět kloubu; spondylolistéza je svalová křeč',
      'Oba pojmy označují výhřez ploténky v krční páteři',
      'Spondylolistéza je vždy vrozené onemocnění jater',
    ],
    correctIndices: [0],
    explanation:
      'Spondylolýza je anatomická porucha kontinuity isthmu obratle; pokud se obratel následně posune vpřed či vzad, mluvíme o spondylolistéze.',
    image: './images/primarni/dg_spondylolyza.jpg',
    imageAlt: 'Ilustrace spondylolýzy (přerušení isthmu) a spondylolistézy (posun obratle)',
    imageCaption: 'Spondylolýza (defekt isthmu) vs. spondylolistéza (posun obratle)',
  },
  {
    id: 'pp_dg_21',
    topic: 'pp_bezne_dg',
    question: 'Jaký je rozdíl mezi funkční blokádou a strukturálními změnami páteře (spondylóza, spondylartróza, chondróza)?',
    options: [
      'Funkční blokáda je vratná porucha pohyblivosti segmentu; strukturální změny představují trvalé degenerativní změny obratlů, kloubů a plotének',
      'Funkční blokáda je vždy zhoubný nádor',
      'Strukturální změny se vyskytují jen u dětí do 5 let',
      'Mezi pojmy není rozdíl',
    ],
    correctIndices: [0],
    explanation:
      'Většina akutních bolestí zad souvisí s vratnou funkční poruchou či svalovou dysbalancí; degenerativní změny na RTG navíc nemusí vždy odpovídat intenzitě bolesti pacienta.',
  },
  {
    id: 'pp_dg_22',
    topic: 'pp_bezne_dg',
    question: 'Které varovné příznaky („red flags“, Bigos 1994) u bolesti zad vyžadují rychlé dovyšetření? (vyber 3)',
    options: [
      'Věk < 20 nebo > 50–55 let při nové bolesti, úraz v anamnéze',
      'Nevysvětlitelný úbytek hmotnosti, horečka, onkologická anamnéza nebo noční klidová bolest',
      'Porucha svěračů, sedlovitá porucha citlivosti nebo progredující paréza',
      'Krátké zatuhnutí po 6hodinové cestě autem bez dalších potíží',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Červené vlajky pomáhají odlišit běžnou mechanickou bolest zad od závažných příčin (nádor, spondylodiscitida, fraktura, syndrom kaudy).',
    image: './images/primarni/dg_red_flags.jpg',
    imageAlt: 'Přehled varovných příznaků (red flags) u bolestí zad dle Bigose',
    imageCaption: 'Red flags u bolestí zad: kdy vždy vyloučit závažnou příčinu',
  },
  {
    id: 'pp_dg_23',
    topic: 'pp_bezne_dg',
    question: 'Co je typické pro syndrom kaudy (cauda equina) a do jaké doby je nutná urgentní operace?',
    options: [
      'Sedlovitá porucha citlivosti, porucha močení/stolice, slabost DK — nutná dekompresní operace do 24 hodin',
      'Mírná bolest mezi lopatkami — vyčkává se 6 měsíců',
      'Pouze bolest krční páteře — léčí se mastí',
      'Postupná ztuhlost prstů na rukou bez poruchy svěračů',
    ],
    correctIndices: [0],
    explanation:
      'Syndrom kaudy je neurochirurgická urgence. Zpoždění dekomprese nad 24 hodin výrazně zvyšuje riziko trvalé inkontinence a neurologického deficitu.',
    image: './images/primarni/dg_syndrom_kaudy.jpg',
    imageAlt: 'Anatomické schéma syndromu cauda equina a oblasti sedlovité poruchy čití',
    imageCaption: 'Syndrom kaudy: neurochirurgická urgence vyžadující operaci do 24 hodin',
  },
  {
    id: 'pp_dg_24',
    topic: 'pp_bezne_dg',
    question: 'Jaké zásady ergonomie sezení u počítače snižují zátěž bederní a krční páteře?',
    options: [
      'Kolena cca 90–110°, mírně zakloněné opěradlo (cca 105°), monitor ve výši očí, podpora beder a pravidelné pauzy',
      'Hluboký předklon nad notebookem na gauči 8 hodin v kuse',
      'Sezení na okraji židle bez opory chodidel',
      'Monitor položený úplně na podlaze',
    ],
    correctIndices: [0],
    explanation:
      'Správná výška židle, úhel opěradla (105°), kolena 90–110° a krátké změny polohy významně omezují přetížení svalů i meziobratlových plotének.',
    image: './images/primarni/dg_ergonomie_pc.jpg',
    imageAlt: 'Schéma správné ergonomie pracovního místa u počítače',
    imageCaption: 'Ergonomie u PC: úhel v kolenou 90–110°, opěradlo ~105° a monitor ve výši očí',
  },
  {
    id: 'pp_dg_25',
    topic: 'pp_bezne_dg',
    question: 'Jak dlouho se doporučuje přísný klid na lůžku u nekomplikované akutní bolesti zad a v jakém procentu zabere konzervativní léčba?',
    options: [
      'Klid na lůžku max. 2–4 dny (časná aktivizace); konzervativní léčba uspěje v 80–90 %',
      'Přísný klid na lůžku 3 měsíce; operuje se 90 % pacientů',
      'Nesmí se užívat žádná analgetika a je nutná sádra',
      'Konzervativní léčba nefunguje nikdy',
    ],
    correctIndices: [0],
    explanation:
      'Dlouhé ležení oslabuje svalový korzet a zpomaluje uzdravení. Doporučuje se jen krátký klid (max. 4 dny), postupný návrat k pohybu, analgetika a fyzioterapie.',
  },
  {
    id: 'pp_dg_26',
    topic: 'pp_bezne_dg',
    question: 'Jak se typicky chová pacient s depresí oproti pacientovi s demencí při kognitivních otázkách? (dle tabulky dif. dg.)',
    options: [
      'Deprese: spíše náhlý začátek, častá odpověď „já nevím“, ranní pesima a bývá reverzibilní; demence: pozvolný začátek, maskuje chyby a nebývá reverzibilní',
      'Demence má náhlý začátek přes noc a zcela mizí po 1 tabletě',
      'Pacient s depresí vždy perfektně maskuje poruchy paměti',
      'Mezi demencí a depresí neexistují žádné rozlišovací znaky',
    ],
    correctIndices: [0],
    explanation:
      'Diferenciální diagnostika tzv. depresivní pseudodemence od skutečné demence je u seniorů zásadní, protože deprese je velmi dobře léčitelná a vratná.',
    image: './images/primarni/dg_deprese_vs_demence.jpg',
    imageAlt: 'Porovnávací tabulka rozdílů mezi depresí a demencí',
    imageCaption: 'Diferenciální diagnostika: deprese (často „já nevím“, reverzibilní) vs. demence',
  },
  {
    id: 'pp_dg_27',
    topic: 'pp_bezne_dg',
    question: 'Jaká je přibližná celoživotní prevalence deprese v populaci a odhadované riziko sebevraždy u neléčené těžké deprese?',
    options: [
      'Prevalence kolem 17 %; riziko suicidia u těžké neléčené deprese 10–15 %',
      'Prevalence 0,1 %; žádné riziko suicidia',
      'Prevalence 85 %; suicidium u 90 %',
      'Deprese se u mužů ani seniorů nevyskytuje',
    ],
    correctIndices: [0],
    explanation:
      'Deprese je časté a závažné onemocnění s významným rizikem suicidia — včasné rozpoznání v primární péči zachraňuje životy.',
  },
  {
    id: 'pp_dg_28',
    topic: 'pp_bezne_dg',
    question: 'Jak správně interpretujeme index SDS v Zungově sebeposuzovací škále deprese?',
    options: [
      '< 50 norma; 50–60 minimální/lehká; 60–69 středně těžká; ≥ 70 těžká deprese',
      '< 20 těžká deprese; > 90 úplné zdraví',
      '50–60 normální stav bez příznaků',
      'Zungova škála měří pouze úroveň úzkosti ze zubaře',
    ],
    correctIndices: [0],
    explanation:
      'Zungův dotazník (20 položek přepočtených na index SDS) pomáhá v ordinaci VPL rychle orientačně zachytit a kvantifikovat závažnost depresivních příznaků.',
    image: './images/primarni/dg_zung_sds.jpg',
    imageAlt: 'Tabulka konverze bodů a interpretace indexu SDS Zungovy škály deprese',
    imageCaption: 'Zungova škála (SDS): < 50 norma, 50–60 lehká, 60–69 středně těžká, ≥ 70 těžká',
  },
  {
    id: 'pp_dg_29',
    topic: 'pp_bezne_dg',
    question: 'Která skupina antidepresiv je dnes první volbou v léčbě deprese v primární péči a jaké léčivo se často volí u seniorů s nespavostí a nechutenstvím?',
    options: [
      'SSRI jako první volba; mirtazapin často výhodný u seniorů (podporuje spánek a chuť k jídlu)',
      'Benzodiazepiny jako jediná trvalá léčba deprese',
      'Silná opioida na ranní únavu',
      'Pouze antihistaminika první generace',
    ],
    correctIndices: [0],
    explanation:
      'SSRI mají příznivý bezpečnostní profil a dobrou snášenlivost. U seniorů se špatným spánkem a úbytkem hmotnosti bývá vhodnou volbou mirtazapin; u nejtěžších či rezistentních stavů i psychiatrická léčba vč. ECT.',
  },
  {
    id: 'pp_dg_30',
    topic: 'pp_bezne_dg',
    question: 'Která závažná rizika provázejí dlouhodobé užívání benzodiazepinů, zejména u seniorů? (vyber 3)',
    options: [
      'Rychlý rozvoj tolerance a závislosti',
      'Zvýšené riziko pádů a zlomenin (vč. krčku kosti stehenní)',
      'Kognitivní útlum až zhoršení paměti (dementogenní efekt)',
      'Výrazné snížení rizika úrazů při chůzi po schodech',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Benzodiazepiny se hodí jen ke krátkodobému krizovému překlenutí úzkosti či nespavosti (týdny), ne k dlouhodobému podávání — hrozí závislost, pády, delirium a kognitivní pokles.',
  },
  {
    id: 'pp_dg_31',
    topic: 'pp_bezne_dg',
    question: 'Co je základem léčby nekomplikované virové rýmy a virové faryngitidy v ordinaci VPL?',
    options: [
      'Symptomatická léčba: klid, tekutiny, analgetika/antipyretika, výplachy nosu a dekongesce (max. 7 dní); ATB se nepodávají',
      'Ihned širokospektrá antibiotika na 14 dní',
      'Hospitalizace na JIP pro všechny pacienty s rýmou',
      'Kortikoidy nitrožilně při každém kýchnutí',
    ],
    correctIndices: [0],
    explanation:
      'Antibiotika na viry nepůsobí; při nejistotě sestra rychle provede CRP (POCT) či streptest k racionálnímu rozhodnutí.',
  },
  {
    id: 'pp_dg_32',
    topic: 'pp_bezne_dg',
    question: 'Proč se nosní dekongesční kapky (např. xylometazolin, oxymetazolin) nedoporučuje používat déle než 5–7 dnů?',
    options: [
      'Hrozí vznik lékové rýmy (rhinitis medicamentosa) s návykovým otokem sliznice',
      'Po týdnu se změní ve vysoce toxickou kyselinu',
      'Způsobují úplnou ztrátu sluchu',
      'Zvyšují hladinu cukru v krvi',
    ],
    correctIndices: [0],
    explanation:
      'Opakované dlouhé podávání vazokonstrikčních kapek vede k poškození a rebound otoku nosní sliznice; jako bezpečná alternativa slouží izotonické či hypertonické solné spreje.',
  },
  {
    id: 'pp_dg_33',
    topic: 'pp_bezne_dg',
    question: 'Co platí pro „časnou fázi“ léčby antidepresivy (SSRI), o níž by měl být pacient předem poučen?',
    options: [
      'Plný efekt na náladu nastupuje obvykle za 2–4 týdny; lék se nesmí vysadit hned po pár dnech ani bez porady po zlepšení',
      'Deprese vždy úplně zmizí přesně do 15 minut po první tabletě',
      'Lék se bere jen tehdy, když je venku deštivo',
      'Spolu se SSRI je zakázáno chodit na procházky',
    ],
    correctIndices: [0],
    explanation:
      'Edukovaný pacient chápe opožděný nástup účinku i možnost přechodných lehkých vedlejších projevů na začátku léčby, což zásadně zlepšuje adherenci a brání předčasnému vysazení.',
  },
  {
    id: 'pp_dg_34',
    topic: 'pp_bezne_dg',
    question: 'Proč je důležité u pacienta s depresí citlivě a přímo se ptát na sebevražedné myšlenky?',
    options: [
      'Přímá a empatická otázka riziko nepodporuje — naopak umožňuje včas zachytit akutní ohrožení života a zajistit pomoc',
      'Otázka na sebevraždu ji vždy spolehlivě vyvolá',
      'V primární péči se na psychický stav nesmí ptát',
      'Sebevražedné myšlenky mají jen pacienti v nemocnici',
    ],
    correctIndices: [0],
    explanation:
      'Odborné studie i praxe potvrzují, že citlivé otevření tématu přináší pacientovi úlevu a lékaři dává šanci jednat (psychiatr, krizové centrum, hospitalizace).',
  },
  {
    id: 'pp_dg_35',
    topic: 'pp_bezne_dg',
    question: 'Co je hlavní výhodou kombinace farmakoterapie a psychoterapie u středně těžké deprese?',
    options: [
      'Dosahuje vyšší účinnosti a výrazně snižuje riziko návratu (relapsu) onemocnění',
      'Psychoterapie snižuje účinek antidepresiv',
      'Stačí jediné pětiminutové sezení jednou za 10 let',
      'Obě metody se nesmějí nikdy kombinovat',
    ],
    correctIndices: [0],
    explanation:
      'Farmakoterapie upravuje neurochemickou nerovnováhu a psychoterapie pomáhá měnit maladaptivní myšlenkové vzorce a posiluje zvládání stresu.',
  },
  {
    id: 'pp_dg_36',
    topic: 'pp_bezne_dg',
    question: 'Co označuje pojem „tonzilogenní sepse“ jako vzácná, ale závažná komplikace angíny?',
    options: [
      'Průnik infekce z oblasti mandlí do krevního oběhu s rozvojem celkové sepse a vysokým ohrožením života',
      'Běžné lehké chrapot po koncertě',
      'Dočasná ztráta chuti po horkém čaji',
      'Zánět ušního lalůčku',
    ],
    correctIndices: [0],
    explanation:
      'Pacient s vysokými horečkami, schváceností, zimnicí a zhoršujícím se krčním nálezem vyžaduje okamžitou odbornou a nemocniční péči.',
  },
  {
    id: 'pp_dg_37',
    topic: 'pp_bezne_dg',
    question: 'Kdy by se měl pacient s příznaky podobnými angíně či mononukleóze vyhnout podání aminopenicilinů (např. amoxicilin)?',
    options: [
      'Při podezření na infekční mononukleózu (EBV) — vysoké riziko výsevu výrazné kožní vyrážky (exantému)',
      'U alergie na ořechy',
      'Pokud pije dostatek čaje',
      'Při zánětu středního ucha',
    ],
    correctIndices: [0],
    explanation:
      'Virová infekční mononukleóza (sdružená angína) nereaguje na antibiotika a po aminopenicilinech se u většiny pacientů objevuje nepříjemný exantém; naštěstí nejde o pravou alergii na penicilin.',
  },
  {
    id: 'pp_dg_38',
    topic: 'pp_bezne_dg',
    question: 'Jaká režimová opatření patří do bezpečné péče o pacienta po potvrzené akutní chřipce?',
    options: [
      'Domácí izolace, klid na lůžku, dostatek tekutin, antipyretika dle potřeby a pečlivá hygiena rukou i respirační etiketa',
      'Chodit denně do přeplněné kanceláře a cvičit v posilovně',
      'Vysadit všechny léky na srdce a cukrovku',
      'Pít pouze ledovou vodu bez dalšího příjmu',
    ],
    correctIndices: [0],
    explanation:
      'Přechození chřipky zvyšuje riziko sekundární bakteriální pneumonie, myokarditidy i zhoršení chronických nemocí — u rizikových pacientů se navíc zvažují včasná antivirotika (oseltamivir).',
  },
  {
    id: 'pp_dg_39',
    topic: 'pp_bezne_dg',
    question: 'Proč se u staršího člověka s pádem po chřipce nebo infekci může náhle objevit zmatenost a nechutenství bez typické vysoké horečky?',
    options: [
      'Protože infekce u seniorů často probíhají atypicky (delirium, slabost, pád místo vysoké teploty)',
      'Senioři nikdy nedostávají infekce',
      'Horečka u seniorů vždy dosahuje přesně 41 °C',
      'Jde výhradně o nedostatek vitamínu B12',
    ],
    correctIndices: [0],
    explanation:
      'Pozornost vůči náhlé změně chování či soběstačnosti u seniora pomáhá včas odhalit pneumonii, IMC či jinou akutní infekci.',
  },
  {
    id: 'pp_dg_40',
    topic: 'pp_bezne_dg',
    question: 'Které svalové skupiny u sedavého způsobu života nejčastěji vytvářejí svalovou dysbalanci vedoucí k bolestem zad?',
    options: [
      'Zkrácené posturální svaly (např. bederní vzpřimovače, flexory kyčle, horní trapezy) a oslabené fázické svaly (břišní svaly, hýžďové svaly)',
      'Pouze mimické svaly obličeje',
      'Svaly kolem očí',
      'Svalová dysbalance nemá s bolestí zad žádný vztah',
    ],
    correctIndices: [0],
    explanation:
      'Pravidelné protahování zkrácených a posilování oslabených svalů (včetně hlubokého stabilizačního systému) je základem dlouhodobé prevence recidiv VAS.',
  },
  {
    id: 'pp_dg_41',
    topic: 'pp_bezne_dg',
    question: 'Který klinický projev odliší kořenovou (radikulární) bolest od prosté nespecifické bolesti zad?',
    options: [
      'Ostrá bolest vystřelující do dolní/horní končetiny v přesném pruhu (dermatomu), často s brněním či oslabením svalu',
      'Tupá lokální bolest jen uprostřed zad po sekání dříví',
      'Krátká únava po dlouhé procházce',
      'Zcela bezbolestný stav',
    ],
    correctIndices: [0],
    explanation:
      'Radikulopatie vzniká drážděním či útlakem míšního kořene (typicky při hernii ploténky) a lékař ověřuje reflexy, citlivost i např. Lasègueův manévr.',
  },
  {
    id: 'pp_dg_42',
    topic: 'pp_bezne_dg',
    question: 'Proč by měl člověk zvedat těžký předmět ze země „z dřepu s rovnými zády“ u těla?',
    options: [
      'Výrazně se tím snižuje pákový tlak na bederní meziobratlové ploténky a zapojují se silné svaly nohou',
      'Aby si více procvičil krční obratle',
      'Protože dřep zakazuje zapojit svaly stehen',
      'Zádům je jedno, v jaké poloze břemeno zvedáme',
    ],
    correctIndices: [0],
    explanation:
      'Zvedání v hlubokém předklonu s rotací patří k nejčastějším spouštěčům akutního ústřelu (lumbaga) i výhřezu bederní ploténky.',
  },
  {
    id: 'pp_dg_43',
    topic: 'pp_bezne_dg',
    question: 'Co znamená typické ranní „pesimum“ u pacienta s depresí?',
    options: [
      'Nálada, energie i pocity beznaděje bývají nejhorší ráno po probuzení a k večeru se mohou mírně zlepšovat',
      'Pacient je ráno nadměrně euforický a neusne až do půlnoci',
      'Označení pro bolest kolene při chůzi do schodů',
      'Ranní pokles krevního cukru po sportu',
    ],
    correctIndices: [0],
    explanation:
      'Ranní pesima spolu s časným probouzením, nechutenstvím a ztrátou zájmu (anhedonií) patří ke klasickému obrazu depresivní epizody.',
  },
  {
    id: 'pp_dg_44',
    topic: 'pp_bezne_dg',
    question: 'Která nefarmakologická léčebná metoda zůstává účinnou záchrannou léčbou u nejtěžších, farmakorezistentních nebo život ohrožujících depresí?',
    options: [
      'Elektrokonvulzivní terapie (ECT) v celkové krátké anestezii',
      'Dlouhé hladovění po dobu 30 dnů',
      'Aplikace studených zábalů na nohy',
      'Masáž ušních boltců',
    ],
    correctIndices: [0],
    explanation:
      'Moderní ECT se provádí šetrně v krátké celkové anestezii a svalové relaxaci a patří k nejúčinnějším psychiatrickým postupům u vybraných těžkých stavů.',
  },
  {
    id: 'pp_dg_45',
    topic: 'pp_bezne_dg',
    question: 'Který mýtus o očkování musí sestra v ordinaci nejčastěji odborně a klidně vysvětlovat?',
    options: [
      'Že vakcíny způsobují autismus nebo „přetěžují imunitu“ — odborné důkazy tato tvrzení jasně vyvracejí',
      'Že očkování chrání před závažným průběhem chřipky',
      'Že tetanus existuje jako nebezpečná infekce z půdy',
      'Že očkovací látky jsou přísně kontrolovány SÚKL',
    ],
    correctIndices: [0],
    explanation:
      'Trpělivá, respektující komunikace bez zesměšňování a jasná fakta z praxe dokážou nejlépe rozptýlit obavy váhajících pacientů i rodičů.',
  },
  {
    id: 'pp_dg_46',
    topic: 'pp_bezne_dg',
    question: 'Co platí pro očkování proti tetanu při znečištěném poranění, pokud si pacient nepamatuje datum poslední dávky?',
    options: [
      'Lékař ověří záznam v dokumentaci a při nejasné či prošlé ochraně provede přeočkování (případně dle rizika rány i pasivní imunizaci)',
      'Nikdy se neočkuje, dokud rána nezhnisá',
      'Stačí ránu omýt čajem a dál nic neřešit',
      'Tetanus je již na celém světě vyhuben',
    ],
    correctIndices: [0],
    explanation:
      'Clostridium tetani je běžně přítomno v půdě a ráně bez přístupu kyslíku; aktuální ochrana proti tetanu je nezbytná prevence velmi závažného onemocnění.',
  },
  {
    id: 'pp_dg_47',
    topic: 'pp_bezne_dg',
    question: 'Proč se po podání vakcíny doporučuje v den očkování vynechat intenzivní fyzickou zátěž a alkohol?',
    options: [
      'Aby se zbytečně nezvyšovalo riziko celkové reakce, únavy, bolestivosti v místě vpichu a nezkreslovalo sledování organismu',
      'Protože alkohol rozpouští jehlu v rameni',
      'Protože pohyb zruší účinek vakcíny navždy',
      'Jde jen o pověru bez praktického důvodu',
    ],
    correctIndices: [0],
    explanation:
      'Klidový režim první den po očkování pomáhá organismu hladce zvládnout nastartování imunitní odpovědi.',
  },
  {
    id: 'pp_dg_48',
    topic: 'pp_bezne_dg',
    question: 'Které základní tělesné příznaky mohou „maskovat“ depresi v ordinaci praktického lékaře (somatické projevy)?',
    options: [
      'Chronická únava, nespavost, nevysvětlitelné bolesti zad/hlavy, bušení srdce, nechutenství nebo trávicí obtíže',
      'Pouze zlomená paže po pádu z kola',
      'Výhradně vyrážka na prstech',
      'Deprese se nikdy neprojevuje tělesnými obtížemi',
    ],
    correctIndices: [0],
    explanation:
      'Tzv. larvovaná (maskovaná) deprese je v primární péči častá — pacient opakovaně vyhledává lékaře s tělesnými stesky, aniž by na první pohled zdůrazňoval smutek.',
  },
  {
    id: 'pp_dg_49',
    topic: 'pp_bezne_dg',
    question: 'Co je pro pacienta při akutní virové infekci dýchacích cest nejspolehlivějším signálem, aby znovu navštívil lékaře?',
    options: [
      'Návrat horeček po dočasném zlepšení (dvoufázový průběh), dušnost, bolest na hrudi, porucha polykání nebo zmatenost',
      'Jednorázové kýchnutí ráno po probuzení',
      'Mírná žízeň po teplém čaji',
      'Zlepšení rýmy 5. den nemoci',
    ],
    correctIndices: [0],
    explanation:
      'Dvoufázový průběh s novým vzestupem teploty a kašle často signalizuje bakteriální superinfekci (např. pneumonii či sinusitidu) a vyžaduje přehodnocení stavu.',
  },
  {
    id: 'pp_dg_50',
    topic: 'pp_bezne_dg',
    question: 'Které preventivní doporučení platí u zdravého člověka s opakovaným drobným blokem páteře po práci na zahradě či u PC?',
    options: [
      'Pravidelný přiměřený pohyb, ergonomická úprava pracoviště, cílené cvičení hlubokého stabilizačního systému a dostatek regenerace',
      'Trvalé používání bederního pásu 24 hodin denně',
      'Zcela přestat chodit a pohybovat se',
      'Užívat benzodiazepiny preventivně každé ráno',
    ],
    correctIndices: [0],
    explanation:
      'Aktivní přístup pacienta, ergonomie a posílení stabilizačního svalstva mají dlouhodobě mnohem lepší efekt než pasivní metody nebo nadužívání léků.',
  },
];
