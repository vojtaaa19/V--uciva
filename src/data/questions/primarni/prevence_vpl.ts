import type { QuizQuestion } from '../../../types/quiz';

export const PP_PREVENCE_VPL_QUESTIONS: QuizQuestion[] = [
  {
    id: 'pp_prev_01',
    topic: 'pp_prevence_vpl',
    question: 'Jaké známé přirovnání vystihuje rozdíl mezi nemocnicí a ordinací praktického lékaře?',
    options: [
      'V nemocnici pacient odchází a nemoci zůstávají; u praktika pacient zůstává a nemoci přicházejí a odcházejí',
      'V nemocnici se léčí jen děti; u praktika jen senioři',
      'V nemocnici nejsou sestry; u praktika nejsou lékaři',
      'Praktik neléčí žádná chronická onemocnění',
    ],
    correctIndices: [0],
    explanation:
      'Podstatou všeobecného praktického lékařství je dlouhodobý, kontinuální vztah s pacientem napříč celým jeho životem a různými epizodami zdraví i nemoci.',
  },
  {
    id: 'pp_prev_02',
    topic: 'pp_prevence_vpl',
    question: 'Co znamená role „gatekeepera“ (strážce brány) u všeobecného praktického lékaře a jakou část případů vyřeší sám?',
    options: [
      'Filtruje a směruje pacienty ve zdravotním systému; sám zvládne vyřešit přibližně 80 % obtíží',
      'Vyplňuje pouze formuláře a 95 % pacientů posílá rovnou na operaci',
      'Pracuje pouze na vrátnici nemocnice',
      'Ošetřuje jen úrazy z dopravy',
    ],
    correctIndices: [0],
    explanation:
      'VPL plní klíčovou koordinační funkci (gatekeeper) — zhruba 80 % zdravotních problémů dokáže diagnostikovat a vyřešit přímo v primární péči bez zatěžování specialistů.',
  },
  {
    id: 'pp_prev_03',
    topic: 'pp_prevence_vpl',
    question: 'Jaké je doporučené evropské tempo ordinace praktického lékaře ve srovnání s běžnou realitou v ČR?',
    options: [
      'Cíl EU 20–25 pacientů/den (15–20 min/pac.) vs. realita často kolem 8 pacientů/hodinu (~5 min/pac.)',
      'Cíl EU 100 pacientů/den vs. realita 5 pacientů/den',
      'Cíl EU 1 pacient/týden',
      'Mezi EU a ČR není žádný rozdíl',
    ],
    correctIndices: [0],
    explanation:
      'Vysoká návštěvnost a přetížení ordinací v ČR často zkracují čas na jednoho pacienta oproti evropskému ideálu — o to důležitější je role sestry, prevence a objednávací systém.',
  },
  {
    id: 'pp_prev_04',
    topic: 'pp_prevence_vpl',
    question: 'Jakým hlavním způsobem je v ČR hrazena péče všeobecného praktického lékaře?',
    options: [
      'Kapitačně-výkonovou platbou',
      'Pouze přímou hotovostní platbou pacienta',
      'Fixní mzdou z obecního úřadu',
      'Dobrovolnými dary v čekárně',
    ],
    correctIndices: [0],
    explanation:
      'Základem je kombinace kapitační platby (měsíční částka za registrovaného pacienta) a výkonových plateb (např. preventivní prohlídky, očkování, EKG, POCT vyšetření).',
  },
  {
    id: 'pp_prev_05',
    topic: 'pp_prevence_vpl',
    question: 'Která nová vyhláška upravuje obsah preventivních prohlídek s účinností od 1. 1. 2026?',
    options: [
      'Vyhláška č. 403/2025 Sb.',
      'Vyhláška č. 10/1995 Sb.',
      'Vyhláška č. 537/2006 Sb.',
      'Vyhláška č. 999/2020 Sb.',
    ],
    correctIndices: [0],
    explanation:
      'Aktualizovaný rozsah preventivních prohlídek u VPL vychází z vyhlášky č. 403/2025 Sb., která vstoupila v účinnost 1. 1. 2026 (rozšíření laboratorních a screeningových markerů).',
  },
  {
    id: 'pp_prev_06',
    topic: 'pp_prevence_vpl',
    question: 'Jaké jsou hraniční hodnoty obvodu pasu pro zvýšené a vysoké metabolické riziko u evropských mužů?',
    options: [
      'Nízké < 94 cm, zvýšené 94–101 cm, vysoké ≥ 102 cm',
      'Nízké < 80 cm, zvýšené 80–87 cm, vysoké ≥ 88 cm',
      'Nízké < 110 cm, zvýšené 110–120 cm, vysoké ≥ 121 cm',
      'Nízké < 70 cm, zvýšené 70–79 cm, vysoké ≥ 80 cm',
    ],
    correctIndices: [0],
    explanation:
      'U evropských mužů je nízké riziko pod 94 cm, zvýšené 94–101 cm a vysoké od 102 cm. U evropských žen platí < 80 / 80–87 / ≥ 88 cm.',
    image: './images/primarni/prev_obvod_pasu.jpg',
    imageAlt: 'Tabulka rizikových hodnot obvodu pasu pro evropskou i asijskou populaci',
    imageCaption: 'Obvod pasu: prahové hodnoty kardiometabolického rizika podle pohlaví a populace',
  },
  {
    id: 'pp_prev_07',
    topic: 'pp_prevence_vpl',
    question: 'Jaké jsou hraniční hodnoty obvodu pasu pro evropské ženy a pro asijské muže?',
    options: [
      'Evropské ženy: < 80 / 80–87 / ≥ 88 cm; asijští muži: < 90 / 90–99 / ≥ 100 cm',
      'Obě skupiny mají stejnou hranici ≥ 102 cm',
      'Evropské ženy: < 94 cm; asijští muži: < 80 cm',
      'Pro asijskou populaci se obvod pasu neměří',
    ],
    correctIndices: [0],
    explanation:
      'Asijští muži i ženy mají odlišné prahové hodnoty vzhledem k vyššímu viscerálnímu ukládání tuku při nižším BMI (asijští muži vysoké riziko ≥ 100 cm, asijské ženy ≥ 90 cm).',
  },
  {
    id: 'pp_prev_08',
    topic: 'pp_prevence_vpl',
    question: 'Která očkování dospělých jsou v ČR hrazena z veřejného zdravotního pojištění? (vyber 3)',
    options: [
      'Chřipka (65+) a pneumokokové infekce (65+)',
      'Tetanus a COVID-19',
      'Klíšťová encefalitida od 50 let věku',
      'Žlutá zimnice pro každého turistu do Chorvatska',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Zdravotní pojišťovny v ČR hradí seniorům 65+ chřipku a pneumokoka, dále dospělým od 50 let klíšťovou encefalitidu, všem tetanus a očkování proti COVID-19 (plus vybrané rizikové skupiny).',
  },
  {
    id: 'pp_prev_09',
    topic: 'pp_prevence_vpl',
    question: 'Která doporučená (zpravidla nehrazená) očkování pro starší dospělé zdůrazňuje přednáška o prevenci?',
    options: [
      'RSV (od 60 let) a herpes zoster / pásový opar (od 65 let, případně dříve u rizikových)',
      'BCG vakcína každé 2 roky',
      'Rotavirová vakcína v 70 letech',
      'Žádná další očkování neexistují',
    ],
    correctIndices: [0],
    explanation:
      'Pro ochranu seniorů se kromě hrazených vakcín výrazně doporučuje očkování proti RSV (od 60 let) a proti pásovému oparu / herpes zoster (typicky od 65 let).',
  },
  {
    id: 'pp_prev_10',
    topic: 'pp_prevence_vpl',
    question: 'Jaké jsou intervaly natáčení preventivního EKG u VPL podle aktualizované prevence?',
    options: [
      'Vstupní prohlídka; s rizikovými faktory od 30 let á 4 r. a od 40 let á 2 r.; všichni od 40 let á 4 r.',
      'Pouze jednou za život při odchodu do důchodu',
      'Každý měsíc u všech pacientů nad 18 let',
      'EKG se u praktika nesmí provádět',
    ],
    correctIndices: [0],
    explanation:
      'EKG patří do vstupní prohlídky, od 40 let pravidelně á 4 roky u všech a u osob s kardiovaskulárními rizikovými faktory častěji (od 30 let á 4 r., od 40 let á 2 r.).',
  },
  {
    id: 'pp_prev_11',
    topic: 'pp_prevence_vpl',
    question: 'Kolikrát za život se v rámci prevence doporučuje stanovit lipoprotein(a) — Lp(a)?',
    options: ['1× za život', 'Každý měsíc', 'Co 6 měsíců', 'Pouze u novorozence z patičky'],
    correctIndices: [0],
    explanation:
      'Hladina Lp(a) je geneticky daná a během života se téměř nemění, proto postačí její stanovení jednou za život k upřesnění kardiovaskulárního rizika.',
  },
  {
    id: 'pp_prev_12',
    topic: 'pp_prevence_vpl',
    question: 'Jaké jsou orientační kategorie kardiovaskulárního rizika podle hladiny Lp(a) v nmol/l?',
    options: [
      'Nízké < 75 nmol/l, přechodné 75–125 nmol/l, vysoké > 125 nmol/l',
      'Nízké < 5 nmol/l, vysoké > 10 nmol/l',
      'Nízké > 300 nmol/l, vysoké < 50 nmol/l',
      'Hodnoty Lp(a) nemají žádný vztah k riziku IM',
    ],
    correctIndices: [0],
    explanation:
      'Hodnoty Lp(a) pod 75 nmol/l znamenají nízké riziko, rozmezí 75–125 nmol/l přechodné („šedou zónu“) a nad 125 nmol/l vysoké riziko.',
  },
  {
    id: 'pp_prev_13',
    topic: 'pp_prevence_vpl',
    question: 'V jakých intervalech se v preventivní prohlídce VPL standardně vyšetřuje glykémie a lipidogram?',
    options: [
      'Glykémie každé 2 roky; lipidogram vstupně, ve 25 a 30 letech (dále á 4 r.), od 40 let každé 2 roky',
      'Glykémie jen v 18 letech; lipidogram jen při infarktu',
      'Obojí každý týden',
      'Glykémie á 10 let; lipidogram nikdy',
    ],
    correctIndices: [0],
    explanation:
      'Pravidelný odběr glykémie (á 2 roky) a posílený harmonogram lipidogramu pomáhají zachytit diabetes i dyslipidemii včas před rozvojem komplikací.',
  },
  {
    id: 'pp_prev_14',
    topic: 'pp_prevence_vpl',
    question: 'Od jakého věku a v jakém intervalu se preventivně vyšetřuje funkce ledvin (kreatinin/eGFR a ACR)?',
    options: [
      'Od 50 let každé 2 roky (u rizikových pacientů i dříve a častěji)',
      'Od 20 let každých 15 let',
      'Pouze po transplantaci ledvin',
      'Vyšetření ledvin se v prevenci neprovádí',
    ],
    correctIndices: [0],
    explanation:
      'Preventivní screening chronického onemocnění ledvin (CKD) od 50 let á 2 roky zachycuje skrytou nefropatii pomocí eGFR i poměru albumin/kreatinin v moči (ACR).',
  },
  {
    id: 'pp_prev_15',
    topic: 'pp_prevence_vpl',
    question: 'Který moderní výpočtový vzorec se doporučuje pro odhad glomerulární filtrace (eGFR) bez korekce na rasu?',
    options: ['CKD-EPI 2021', 'Apgarové skóre', 'BMI formule', 'Zungův index'],
    correctIndices: [0],
    explanation:
      'Aktuálním standardem odhadu glomerulární filtrace ze sérového kreatininu je rovnice CKD-EPI 2021, která již nepoužívá rasový koeficient.',
    image: './images/primarni/prev_gfr.jpg',
    imageAlt: 'Schéma hodnocení glomerulární filtrace (eGFR) a stadií funkce ledvin',
    imageCaption: 'Glomerulární filtrace (eGFR): výpočet CKD-EPI 2021 bez korekce na rasu',
  },
  {
    id: 'pp_prev_16',
    topic: 'pp_prevence_vpl',
    question: 'Co znamená zvýšená hodnota ACR (poměr albumin/kreatinin v moči) ≥ 3 g/mol (mg/mmol)?',
    options: [
      'Časné poškození glomerulární filtrační bariéry (albuminurie, kategorie A2 nebo A3)',
      'Zcela normální funkci zdravých ledvin bez jakéhokoli rizika',
      'Pouze přítomnost vitamínu C v moči',
      'Hypoglykémii po sportu',
    ],
    correctIndices: [0],
    explanation:
      'Albumin v moči (ACR ≥ 3 mg/mmol / g/mol) je časný citlivý ukazatel poškození glomerulů a zvýšeného kardiovaskulárního i renálního rizika.',
    image: './images/primarni/prev_acr_glomerulus.jpg',
    imageAlt: 'Znázornění průniku albuminu přes poškozenou glomerulární bariéru',
    imageCaption: 'ACR v moči: časný biomarker poškození glomerulu (patologické ≥ 3 g/mol)',
  },
  {
    id: 'pp_prev_17',
    topic: 'pp_prevence_vpl',
    question: 'Jaké kategorie kombinuje známá barevná matice KDIGO pro klasifikaci chronického onemocnění ledvin (CKD)?',
    options: [
      'Kategorie glomerulární filtrace G1–G5 a kategorie albuminurie A1–A3',
      'Stupně dušnosti NYHA I–IV a BMI',
      'Krevní skupiny A, B, AB, 0',
      'Pouze hladinu sodíku a draslíku',
    ],
    correctIndices: [0],
    explanation:
      'Matice KDIGO hodnotí současně eGFR (G1–G5) a albuminurii ACR (A1–A3) a barevně odlišuje nízké, střední, vysoké a velmi vysoké riziko progrese.',
    image: './images/primarni/prev_kdigo.jpg',
    imageAlt: 'KDIGO barevná klasifikační matice CKD podle G1–G5 a A1–A3',
    imageCaption: 'KDIGO klasifikace CKD: propojení eGFR (G1–G5) a albuminurie (A1–A3)',
  },
  {
    id: 'pp_prev_18',
    topic: 'pp_prevence_vpl',
    question: 'Od jakého věku se u rizikových pacientů preventivně kontrolují jaterní testy (ALT, AST, GGT, bilirubin) a na které časté onemocnění se cílí?',
    options: [
      'Od 45 let á 2 roky; screening mimo jiné metabolicky asociované steatózy jater (MASLD/MASH)',
      'Od 18 let každý měsíc; screening pouze žloutenky C',
      'Od 80 let jednou za život',
      'Jaterní testy se v primární péči neprovádějí',
    ],
    correctIndices: [0],
    explanation:
      'U rizikových osob (obezita, diabetes, metabolický syndrom, alkohol) se jaterní testy zařazují od 45 let á 2 roky mimo jiné k záchytu MASLD/MASH.',
  },
  {
    id: 'pp_prev_19',
    topic: 'pp_prevence_vpl',
    question: 'Jaké jsou cut-off hodnoty NT-proBNP pro vyloučení srdečního selhání v neakutních a akutních stavech?',
    options: [
      'Neakutní stavy: < 125 pg/ml; akutní rozvoj obtíží: < 300 pg/ml',
      'Neakutní: < 5000 pg/ml; akutní: < 10 000 pg/ml',
      'Neakutní: < 5 pg/ml; akutní: < 10 pg/ml',
      'NT-proBNP klesá při srdečním selhání na nulu',
    ],
    correctIndices: [0],
    explanation:
      'NT-proBNP pod 125 pg/ml s vysokou pravděpodobností vylučuje chronické neakutní srdeční selhání; v akutní situaci se používá hranice < 300 pg/ml. Pozor na vliv věku, pohlaví, renální funkce, FiS i obezity (níže u BMI).',
    image: './images/primarni/prev_ntprobnp.jpg',
    imageAlt: 'Referenční cut-off hodnoty NT-proBNP a faktory ovlivňující hladinu',
    imageCaption: 'NT-proBNP: vylučovací meze (< 125 pg/ml neakutně, < 300 pg/ml akutně)',
  },
  {
    id: 'pp_prev_20',
    topic: 'pp_prevence_vpl',
    question: 'U koho lze podle preventivního schématu nově indikovat preventivní odběr NT-proBNP?',
    options: [
      'Od 50 let při ≥ 2 rizikových faktorech a od 60 let již při 1 rizikovém faktoru',
      'U každého 18letého zdravého sportovce',
      'Výhradně po operaci slepého střeva',
      'Pouze u těhotných žen',
    ],
    correctIndices: [0],
    explanation:
      'Cílené vyšetření NT-proBNP v primární péči pomáhá včas odhalit skrytou srdeční dysfunkci u pacientů s kumulací kardiovaskulárních rizikových faktorů.',
  },
  {
    id: 'pp_prev_21',
    topic: 'pp_prevence_vpl',
    question: 'Která tvrzení o hladině NT-proBNP jsou pravdivá? (vyber 3)',
    options: [
      'S věkem přirozeně stoupá a ženy mívají mírně vyšší hodnoty',
      'Obézní pacienti mohou mít falešně nižší hodnoty',
      'Fibrilace síní (FiS) a snížená funkce ledvin hladinu zvyšují',
      'Vylučuje se výhradně stolicí bez vlivu ledvin',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Výsledek NT-proBNP nelze vyhodnocovat izolovaně — je nutné zohlednit věk, pohlaví, BMI (obezita hodnoty snižuje), eGFR (renální insuficience zvyšuje) i přítomnost FiS.',
  },
  {
    id: 'pp_prev_22',
    topic: 'pp_prevence_vpl',
    question: 'Kolik z pěti kritérií musí být splněno pro diagnózu metabolického syndromu?',
    options: ['Alespoň 3 z 5', 'Všech 5 z 5', 'Pouze 1 z 5', 'Stačí samotné BMI > 22'],
    correctIndices: [0],
    explanation:
      'Metabolický syndrom vyžaduje splnění nejméně 3 z 5 kritérií: obvod pasu > 94 cm (M) / > 80 cm (Ž), TG ≥ 1,7 mmol/l, HDL < 1,0 (M) / < 1,3 (Ž), TK ≥ 130/85 mmHg, glykémie ≥ 5,6 mmol/l (nebo léčba těchto stavů).',
  },
  {
    id: 'pp_prev_23',
    topic: 'pp_prevence_vpl',
    question: 'Které hodnoty správně patří do 5 kritérií metabolického syndromu? (vyber 3)',
    options: [
      'Triacylglyceroly ≥ 1,7 mmol/l',
      'TK ≥ 130/85 mmHg (nebo léčená hypertenze)',
      'Glykémie nalačno ≥ 5,6 mmol/l (nebo DM)',
      'LDL cholesterol < 1,0 mmol/l',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'K pěti kritériím patří pas (> 94 M / > 80 Ž), TG ≥ 1,7, snížený HDL (< 1,0 M / < 1,3 Ž), TK ≥ 130/85 a glykémie nalačno ≥ 5,6 mmol/l.',
  },
  {
    id: 'pp_prev_24',
    topic: 'pp_prevence_vpl',
    question: 'Do které rizikové kategorie v tabulkách SCORE2 / SCORE2-OP patří Česká republika?',
    options: [
      'Vysoké kardiovaskulární riziko',
      'Nízké kardiovaskulární riziko',
      'Střední riziko pouze pro muže',
      'Pro ČR tabulky SCORE2 neexistují',
    ],
    correctIndices: [0],
    explanation:
      'Česká republika patří v systému SCORE2 do regionu s vysokým 10letým rizikem fatálních i nefatálních kardiovaskulárních příhod; pro osoby nad 70 let se používá tabulka SCORE2-OP.',
    image: './images/primarni/prev_score2.jpg',
    imageAlt: 'Tabulky SCORE2 a SCORE2-OP pro země s vysokým kardiovaskulárním rizikem',
    imageCaption: 'SCORE2 / SCORE2-OP: odhad 10letého KVS rizika (ČR = vysoké riziko)',
  },
  {
    id: 'pp_prev_25',
    topic: 'pp_prevence_vpl',
    question: 'Pro jakou věkovou skupinu se místo klasické tabulky SCORE2 používá tabulka SCORE2-OP?',
    options: [
      'Pro starší dospělé (≥ 70 let)',
      'Pro kojence a batolata',
      'Pro adolescenty do 18 let',
      'Pro mladé dospělé 20–30 let',
    ],
    correctIndices: [0],
    explanation:
      'Zkratka OP znamená „Older Persons“ — SCORE2-OP lépe zohledňuje konkurenční rizika ve věku 70 let a výše.',
  },
  {
    id: 'pp_prev_26',
    topic: 'pp_prevence_vpl',
    question: 'O kolik dnů zpětně lze maximálně vystavit dočasnou pracovní neschopnost (DPN) bez souhlasu OSSZ?',
    options: ['Max. 3 kalendářní dny zpětně', 'Max. 30 dnů zpětně', 'Nelze zpětně ani o 1 den', 'Až 1 rok zpětně'],
    correctIndices: [0],
    explanation:
      'Ošetřující lékař může eNeschopenku vystavit nejvýše 3 dny zpětně (např. při víkendu nebo předchozí návštěvě pohotovosti); delší zpětné vystavení vyžaduje předchozí souhlas OSSZ.',
  },
  {
    id: 'pp_prev_27',
    topic: 'pp_prevence_vpl',
    question: 'Kdy se při trvající dočasné pracovní neschopnosti vystavuje potvrzení o jejím trvání („lístek na peníze“)?',
    options: [
      '14. kalendářní den DPN a poté přibližně každých 30 dnů',
      'Pouze úplně první den DPN',
      'Až po půl roce marodění',
      'Jednou týdně v pondělí',
    ],
    correctIndices: [0],
    explanation:
      'Prvních 14 dní hradí náhradu mzdy zaměstnavatel; 14. den se vystavuje potvrzení o trvání pro OSSZ (nemocenské) a dále pravidelně zhruba jednou měsíčně.',
  },
  {
    id: 'pp_prev_28',
    topic: 'pp_prevence_vpl',
    question: 'Jaká pravidla platí pro povolené vycházky během dočasné pracovní neschopnosti (DPN)?',
    options: [
      'Maximálně 6 hodin denně v rozmezí od 7:00 do 19:00 hodin',
      'Neomezeně včetně noci od 22:00 do 6:00',
      'Vycházky jsou vždy přísně zakázány bez výjimky',
      'Pouze 15 minut měsíčně',
    ],
    correctIndices: [0],
    explanation:
      'Standardní rozsah vycházek při DPN je nejvýše 6 hodin denně v době od 7:00 do 19:00 (výjimkou jsou např. závažné stavy typu onkologická léčba po předchozím souhlasu).',
  },
  {
    id: 'pp_prev_29',
    topic: 'pp_prevence_vpl',
    question: 'Co platí pro datum ukončení dočasné pracovní neschopnosti (DPN)?',
    options: [
      'Lze ji ukončit maximálně 3 dny dopředu; nelze ji ukončovat zpětně',
      'Lze ji ukončit až měsíc zpětně',
      'Lze ji ukončit půl roku předem',
      'DPN se neukončuje, zaniká sama',
    ],
    correctIndices: [0],
    explanation:
      'DPN smí lékař ukončit nanejvýš 3 dny dopředu (typicky při páteční kontrole k neděli/pondělí), nikoliv zpětně.',
  },
  {
    id: 'pp_prev_30',
    topic: 'pp_prevence_vpl',
    question: 'Od jakého věku a jak často musí neprofesionální řidiči absolvovat povinnou lékařskou prohlídku (změna od 1. 1. 2026)?',
    options: [
      'Od 70 let věku každé 2 roky',
      'Od 50 let každý měsíc',
      'Od 60 let každých 10 let',
      'Od 18 let každý rok',
    ],
    correctIndices: [0],
    explanation:
      'Od 1. 1. 2026 se posunula povinná věková hranice první seniorské prohlídky pro řidiče na 70 let věku, s následným opakováním každé 2 roky.',
  },
  {
    id: 'pp_prev_31',
    topic: 'pp_prevence_vpl',
    question: 'Které onkologické screeningové programy probíhají v ČR ve spolupráci s primární péčí? (vyber 3)',
    options: [
      'Mamografický screening (karcinom prsu) a screening karcinomu děložního hrdla',
      'Screening kolorektálního karcinomu (TOKS / screeningová kolonoskopie)',
      'Screening karcinomu prostaty a časný záchyt karcinomu plic u rizikových kuřáků',
      'Celotělové CT všech dvacetiletých jednou ročně',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'ČR má rozsáhlý systém organizovaných screeningů (prsu, děložního hrdla, kolorekta, prostaty a časného záchytu karcinomu plic), kde VPL aktivně motivuje a odesílá pacienty.',
  },
  {
    id: 'pp_prev_32',
    topic: 'pp_prevence_vpl',
    question: 'Jaká je přibližná časová frekvence všeobecné preventivní prohlídky u dospělého pacienta u VPL?',
    options: ['1× za 2 roky', '1× za 10 let', 'Každý měsíc', 'Pouze při akutní chřipce'],
    correctIndices: [0],
    explanation:
      'U dospělého pacienta je preventivní prohlídka hrazena jednou za 2 roky a slouží ke včasnému záchytu civilizačních i onkologických onemocnění.',
  },
  {
    id: 'pp_prev_33',
    topic: 'pp_prevence_vpl',
    question: 'Proč má sestra v ordinaci VPL nezastupitelnou roli při preventivních prohlídkách?',
    options: [
      'Zajišťuje anamnézu rizik, antropometrii (TK, hmotnost, pas), odběry, EKG, kontrolu očkování, edukaci i pozvání pacientů na screeningy',
      'Pouze otvírá okna a odemyká vchodové dveře',
      'Nemá povolen žádný kontakt s pacientem',
      'Zastupuje výhradně účetní oddělení',
    ],
    correctIndices: [0],
    explanation:
      'Dobrá spolupráce sestry a lékaře výrazně zvyšuje záchyt rizik, proočkovanost i účast pacientů na preventivních programech a šetří drahocenný čas lékaře.',
  },
  {
    id: 'pp_prev_34',
    topic: 'pp_prevence_vpl',
    question: 'Co je primární, sekundární a terciární prevence?',
    options: [
      'Primární předchází vzniku nemoci; sekundární nemoc časně zachytí (screening); terciární brání komplikacím a zhoršení již vzniklé nemoci',
      'Primární je operace, sekundární je lázeňská péče, terciární je očkování',
      'Jde o synonyma pro tři typy receptů',
      'V primární péči existuje jen terciární prevence',
    ],
    correctIndices: [0],
    explanation:
      'Příklady: primární = očkování, zdravý životní styl; sekundární = TOKS, mamografie, preventivní laboratoř; terciární = rehabilitace po CMP, kontrola glykémie proti diabetickým komplikacím.',
  },
  {
    id: 'pp_prev_35',
    topic: 'pp_prevence_vpl',
    question: 'Proč se v ordinaci VPL při prevenci vyplatí cíleně zkontrolovat také zrak, sluch a očkovací kalendář seniora?',
    options: [
      'Protože nekorigovaná smyslová ztráta vede k pádům, sociální izolaci a rychlejšímu kognitivnímu úpadku; včasné očkování zase brání hospitalizacím',
      'Kvůli výběru barvy čekárny',
      'Tyto údaje se u seniorů nikdy nesledují',
      'Pouze jako podmínka pro odběr moči',
    ],
    correctIndices: [0],
    explanation:
      'Holistická prevence ve vyšším věku spojuje kardiometabolický screening, smyslové funkce, prevenci pádů, výživu i očkování.',
  },
  {
    id: 'pp_prev_36',
    topic: 'pp_prevence_vpl',
    question: 'Co znamená zkratka POCT v ordinaci praktického lékaře?',
    options: [
      'Point-of-Care Testing — rychlé laboratorní vyšetření přímo v ordinaci (např. CRP, glykémie, moč papírkem, INR, streptest)',
      'Preventivní očkování proti tetanu',
      'Počítačový ovladač tiskárny',
      'Převoz odborným týmem',
    ],
    correctIndices: [0],
    explanation:
      'POCT vyšetření dávají výsledek během několika minut u lůžka či v ordinaci a umožňují racionálně rozhodovat například o nasazení antibiotik (CRP).',
  },
  {
    id: 'pp_prev_37',
    topic: 'pp_prevence_vpl',
    question: 'Které nálezy z moči vyšetřené diagnostickým proužkem a sedimentem jsou důležité při prevenci?',
    options: [
      'Bílkovina/albumin, krev (erytrocyty), glukóza, leukocyty, nitrity, pH a ketony',
      'Pouze barva obalu zkumavky',
      'Teplota vzduchu v koupelně pacienta',
      'Hladina vitamínu D ve vlasech',
    ],
    correctIndices: [0],
    explanation:
      'Orientační vyšetření moči je levný a účinný nástroj pro záchyt infekce močových cest, diabetu, hematurie i chronického onemocnění ledvin.',
  },
  {
    id: 'pp_prev_38',
    topic: 'pp_prevence_vpl',
    question: 'Který lipidový parametr má zásadní roli při odhadu aterogenního rizika v tabulce SCORE2?',
    options: ['Non-HDL cholesterol (případně LDL cholesterol)', 'Výhradně celkové bílkoviny', 'Hladina draslíku', 'Sedimentace FW'],
    correctIndices: [0],
    explanation:
      'Současné tabulky SCORE2 pracují přímo s non-HDL cholesterolem (celkový cholesterol mínus HDL), který zahrnuje všechny aterogenní částice v krvi.',
  },
  {
    id: 'pp_prev_39',
    topic: 'pp_prevence_vpl',
    question: 'Proč nestačí k posouzení nadváhy a rizika hodnotit jen samotnou tělesnou hmotnost?',
    options: [
      'Protože nerozlišuje svalovou hmotu od viscerálního tuku; důležitou doplňkovou informaci dává právě obvod pasu',
      'Protože váha v ordinaci měří jen obuv',
      'Protože obvod pasu vždy koreluje s výškou vlasů',
      'Hmotnost se v prevenci vůbec neměří',
    ],
    correctIndices: [0],
    explanation:
      'Viscerální (břišní) tuk je metabolicky vysoce aktivní a souvisí s inzulinovou rezistencí, hypertenzí i KVS příhodami — měření obvodu pasu je proto rychlé a velmi vypovídající.',
  },
  {
    id: 'pp_prev_40',
    topic: 'pp_prevence_vpl',
    question: 'Která skupina pacientů by měla mít kontrolovanou albuminurii (ACR) častěji i před 50. rokem věku?',
    options: [
      'Pacienti s diabetem, arteriální hypertenzí nebo známým kardiovaskulárním onemocněním',
      'Zcela zdraví studenti bez jakékoli zátěže',
      'Osoby s krátkozrakostí',
      'Lidé se zlomeným malíčkem na ruce',
    ],
    correctIndices: [0],
    explanation:
      'Diabetes a hypertenze jsou nejčastějšími příčinami chronického onemocnění ledvin (CKD); včasný záchyt umožňuje nasadit nefroprotektivní léčbu.',
  },
  {
    id: 'pp_prev_41',
    topic: 'pp_prevence_vpl',
    question: 'Jaké jsou typické příčiny tzv. „MASLD“ (dříve NAFLD), na které cílí preventivní jaterní testy?',
    options: [
      'Metabolické poruchy — nadváha/obezita, inzulinová rezistence, DM 2. typu a dyslipidemie',
      'Pouze nadměrná konzumace mrkve',
      'Nedostatečný spánek po noční směně',
      'Alergie na pyl břízy',
    ],
    correctIndices: [0],
    explanation:
      'Metabolicky asociovaná steatóza jater (MASLD) může přejít do zánětu (MASH), fibrózy až cirhózy; klíčem je úprava životního stylu a redukce hmotnosti.',
  },
  {
    id: 'pp_prev_42',
    topic: 'pp_prevence_vpl',
    question: 'Co je nezbytné zkontrolovat u pacienta, který přijde k potvrzení zdravotní způsobilosti k řízení motorových vozidel?',
    options: [
      'Anamnézu (vč. synkop, epilepsie, DM, poruch spánku), léky ovlivňující pozornost, zrak, sluch, TK a případné odborné posudky',
      'Pouze barvu vozidla a značku pneumatik',
      'Jen počet najetých kilometrů za minulý rok',
      'Stačí podpis pacienta bez jakékoli prohlídky',
    ],
    correctIndices: [0],
    explanation:
      'Posouzení způsobilosti k řízení chrání nejen samotného pacienta, ale i ostatní účastníky provozu; u nejasností může VPL vyžádat vyšetření specialistou.',
  },
  {
    id: 'pp_prev_43',
    topic: 'pp_prevence_vpl',
    question: 'Proč by se měl u každého pacienta v prevenci vyšetřovat i krevní tlak na obou pažích při vstupní prohlídce?',
    options: [
      'K odhalení významné stranové asymetrie (např. stenóza a. subclavia) a výběru paže s vyšší hodnotou pro další sledování',
      'Protože pravá ruka ukazuje vždy jen diastolický tlak',
      'Pro procvičení obou paží sestry',
      'Stranový rozdíl 40 mmHg je zcela normální',
    ],
    correctIndices: [0],
    explanation:
      'Měření TK na obou pažích patří ke správné praxi; rozdíly nad 15–20 mmHg vyžadují pozornost a další měření se provádí na paži s vyšší hodnotou.',
  },
  {
    id: 'pp_prev_44',
    topic: 'pp_prevence_vpl',
    question: 'Co platí pro kombinovaný účinek kouření, hypertenze a hypercholesterolemie v tabulce SCORE2?',
    options: [
      'Rizikové faktory se násobí — celkové 10leté KVS riziko roste dramaticky rychleji než prostým součtem',
      'Navzájem se vyruší a riziko zůstává nulové',
      'Kouření snižuje riziko u osob s vysokým tlakem',
      'Význam má vždy jen jediný z nich',
    ],
    correctIndices: [0],
    explanation:
      'Kumulace více rizikových faktorů má multiplikativní efekt, což umožňuje lékaři i sestře názorně ukázat pacientovi přínos zanechání kouření a léčby TK/lipidů.',
  },
  {
    id: 'pp_prev_45',
    topic: 'pp_prevence_vpl',
    question: 'Proč se v primární péči u pacientů nad 50 let aktivně nabízí očkování proti klíšťové encefalitidě?',
    options: [
      'ČR patří k zemím s nejvyšším výskytem v Evropě, průběh nemoci je ve vyšším věku závažnější a od 50 let je vakcína hrazena pojišťovnou',
      'Protože očkování chrání také proti borelióze',
      'Protože se klíšťata vyskytují pouze nad 2000 m n. m.',
      'Jde o jednorázové povinné očkování dětí do 1 roku',
    ],
    correctIndices: [0],
    explanation:
      'Očkování proti klíšťové encefalitidě nechrání proti lymeské borelióze, ale účinně brání závažnému virovému zánětu mozku a mozkových blan — od 50 let jej hradí pojišťovna.',
  },
  {
    id: 'pp_prev_46',
    topic: 'pp_prevence_vpl',
    question: 'Kdo v ČR hradí náhradu mzdy během prvních 14 dnů dočasné pracovní neschopnosti (DPN) a kdo od 15. dne?',
    options: [
      'Prvních 14 dnů zaměstnavatel; od 15. dne stát / OSSZ (nemocenské)',
      'Celou dobu od 1. dne pojišťovna VZP',
      'Prvních 14 dnů praktický lékař',
      'Vše platí pouze obecní úřad',
    ],
    correctIndices: [0],
    explanation:
      'Zaměstnavatel poskytuje náhradu mzdy v prvních 14 kalendářních dnech DPN; od 15. dne vyplácí nemocenské okresní správa sociálního zabezpečení (OSSZ).',
  },
  {
    id: 'pp_prev_47',
    topic: 'pp_prevence_vpl',
    question: 'Které základní údaje musí být ověřeny při vstupní preventivní prohlídce nového dospělého pacienta? (vyber 3)',
    options: [
      'Kompletní rodinná, osobní, pracovní a sociální anamnéza',
      'Seznam užívaných léků, alergie a očkovací status',
      'Fyzikální vyšetření vč. TK, pulzu, antropometrie, zraku, EKG a základních odběrů',
      'Výše nájemného a značka automobilu pacienta',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Pečlivá vstupní prohlídka tvoří základ dlouhodobé dispenzarizace i individuálního preventivního plánu u VPL.',
  },
  {
    id: 'pp_prev_48',
    topic: 'pp_prevence_vpl',
    question: 'Co je hlavní výhodou dlouhodobé kontinuity péče u jednoho praktického lékaře?',
    options: [
      'Lékař i sestra znají pacienta, jeho rodinný kontext i trendy hodnot v čase, takže dříve odhalí nenápadné změny',
      'Pacient nemusí nikdy chodit na preventivní prohlídky',
      'Umožňuje přestat vést zdravotnickou dokumentaci',
      'Vylučuje potřebu spolupráce se specialisty',
    ],
    correctIndices: [0],
    explanation:
      'Kontinuita péče prokazatelně zlepšuje adherenci k léčbě, snižuje počet zbytečných vyšetření i hospitalizací a zvyšuje spokojenost pacienta.',
  },
  {
    id: 'pp_prev_49',
    topic: 'pp_prevence_vpl',
    question: 'Jaká jednoduchá metoda screeningu kolorektálního karcinomu se nejčastěji provádí přímo v ordinaci VPL od 50 let?',
    options: [
      'Kvantitativní test okultního krvácení ve stolici (TOKS)',
      'Rentgen plic',
      'EKG v klidu',
      'Výtěr z krku na streptokoka',
    ],
    correctIndices: [0],
    explanation:
      'TOKS je neinvazivní, bezbolestný screeningový test; při pozitivním výsledku se pacient odesílá na navazující kolonoskopii. Alternativou je primární screeningová kolonoskopie.',
  },
  {
    id: 'pp_prev_50',
    topic: 'pp_prevence_vpl',
    question: 'Jaký je hlavní rozdíl mezi „preventivním“ a „léčebně-kurativním“ pojetím primární péče?',
    options: [
      'Preventivní péče chrání zdraví a odhaluje rizika dříve, než vzniknou potíže; kurativní řeší již vzniklé onemocnění nebo potíže',
      'Preventivní péče se platí jen v zahraničí',
      'Kurativní péče je určena pouze pro zdravé sportovce',
      'Oba pojmy znamenají totéž',
    ],
    correctIndices: [0],
    explanation:
      'Moderní všeobecné praktické lékařství stojí na rovnováze obou pilířů — kromě léčby akutních a chronických stavů klade stále větší důraz na účinnou prevenci.',
  },
];
