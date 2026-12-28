import type { QuizQuestion } from '../../../types/quiz';

export const PP_RANY_QUESTIONS: QuizQuestion[] = [
  {
    id: 'pp_rany_01',
    topic: 'pp_rany',
    question: 'Po jaké době nehojení se rána v literatuře nejčastěji definuje jako chronická? (vyber 3 uváděná časová rozmezí)',
    options: ['4 týdny', '6 týdnů', '3 měsíce', '24 hodin'],
    correctIndices: [0, 1, 2],
    explanation:
      'Definice chronické rány se dle různých odborných zdrojů pohybuje nejčastěji od 4 týdnů, přes 6 týdnů až po 3 měsíce bez tendence ke zhojení při adekvátní péči.',
  },
  {
    id: 'pp_rany_02',
    topic: 'pp_rany',
    question: 'Do jakých tří základních léčebných kategorií rozdělujeme chronické rány podle reálného cíle péče?',
    options: [
      'Hojitelná, udržovací a nezhojitelná',
      'Akutní, subakutní a chirurgická',
      'Čistá, kosmetická a estetická',
      'Domácí, ambulantní a nemocniční',
    ],
    correctIndices: [0],
    explanation:
      'U každé chronické rány je nutné stanovit realistický cíl: zda jde o ránu hojitelnou, udržovací (stabilizace stavu při limitujících faktorech), nebo nezhojitelnou (paliativní přístup zaměřený na komfort, zápach a bolest).',
  },
  {
    id: 'pp_rany_03',
    topic: 'pp_rany',
    question: 'Jaká je přibližná prevalence chronických ran v běžné evropské populaci?',
    options: ['0,01 %', '1–2 %', '15–20 %', '45 %'],
    correctIndices: [1],
    explanation:
      'Chronické rány postihují přibližně 1–2 % populace (s výrazným nárůstem ve vyšším věku), což představuje významnou zátěž pro pacienty i zdravotnický systém.',
  },
  {
    id: 'pp_rany_04',
    topic: 'pp_rany',
    question: 'Které tři hlavní skupiny bariér brání zhojení chronické rány?',
    options: [
      'Systémové faktory, místní faktory a faktory na straně pacienta',
      'Pouze věk, pohlaví a roční období',
      'Barva obvazu, značka nůžek a teplota v autě',
      'Výhradně bakterie ze vzduchu',
    ],
    correctIndices: [0],
    explanation:
      'Bariéry hojení dělíme na systémové (např. diabetes, malnutrice, ischemie, léky), místní (infekce, biofilm, nekróza, exsudát) a faktory na straně pacienta (adherence, mobilita, sociální situace).',
    image: './images/primarni/rany_bariery.jpg',
    imageAlt: 'Schéma bariér hojení ran: systémové, místní a faktory pacienta',
    imageCaption: 'Bariéry hojení chronických ran: systémové, místní a pacientské',
  },
  {
    id: 'pp_rany_05',
    topic: 'pp_rany',
    question: 'Od jakého přibližného věku začínají první přirozené strukturální změny stárnutí kůže (např. oplošťování papil koria)?',
    options: ['Od 10. roku', 'Po 30. roce', 'Až po 75. roce', 'Až po 90. roce'],
    correctIndices: [1],
    explanation:
      'První projevy stárnutí kůže začínají již po 30. roce života — dochází mimo jiné k vyrovnání papil koria a epidermálních čepů, snížení elasticity a zpomalení regenerace.',
  },
  {
    id: 'pp_rany_06',
    topic: 'pp_rany',
    question: 'Které léky mohou významně zpomalovat hojení ran? (vyber 3)',
    options: [
      'Kortikosteroidy',
      'Imunosupresiva a cytostatika',
      'Antikoagulancia, kolchicin a bisfosfonáty',
      'Fyziologický roztok v nosním spreji',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Zásadní je kontrola farmakologické anamnézy: hojení negativně ovlivňují kortikoidy, imunosupresiva, cytostatika, antikoagulancia, kolchicin či bisfosfonáty.',
  },
  {
    id: 'pp_rany_07',
    topic: 'pp_rany',
    question: 'Ve které fázi péče o chronickou ránu pacienti nejčastěji pociťují největší bolest?',
    options: [
      'Při klidném ležení pod peřinou',
      'Při převazu a čištění rány (snímání přilepeného krytí, debridement)',
      'Při vypisování poukazu lékařem',
      'Při pití vlažného čaje',
    ],
    correctIndices: [1],
    explanation:
      'Bolest bývá maximální při převazu a čištění rány. Proto je klíčová premedikace analgetiky, šetrné odstraňování krytí a volba neadherentních materiálů.',
  },
  {
    id: 'pp_rany_08',
    topic: 'pp_rany',
    question: 'Co je biofilm v chronické ráně a přibližně u kolika procent chronických ran se vyskytuje?',
    options: [
      'Společenství mikroorganismů v ochranné matrici EPS; přítomen u ≥ 78 % chronických ran',
      'Vzácná virová vyrážka; přítomen asi u 2 % ran',
      'Zaschlá krevní sraženina, která urychluje epitelizaci',
      'Označení pro sterilní hydrogelové krytí',
    ],
    correctIndices: [0],
    explanation:
      'Biofilm tvoří bakterie obalené extracelulární polymerní substancí (EPS), která je chrání před imunitou i antibiotiky. Nachází se nejméně u 78 % chronických ran.',
    image: './images/primarni/rany_biofilm.jpg',
    imageAlt: 'Schéma tvorby a struktury biofilmu v chronické ráně',
    imageCaption: 'Biofilm (≥ 78 % chronických ran): bakterie chráněné EPS matricí',
  },
  {
    id: 'pp_rany_09',
    topic: 'pp_rany',
    question: 'Proč samotná antibiotika či běžné antiseptikum často nestačí k odstranění biofilmu?',
    options: [
      'Protože matrice EPS chrání mikroorganismy před průnikem látek; klíčový je mechanický debridement spojený s cílenou antimikrobiální strategií',
      'Protože biofilm je tvořen čistým tukem',
      'Protože bakterie v biofilmu jsou už mrtvé',
      'Biofilm se nejlépe odstraňuje neprodyšnou náplastí bez čištění',
    ],
    correctIndices: [0],
    explanation:
      'Biofilm je vysoce odolný; proto je nezbytné jeho fyzické narušení (debridement, oplach s povrchově aktivní látkou např. Prontosan) a následné zabránění rychlé obnově.',
  },
  {
    id: 'pp_rany_10',
    topic: 'pp_rany',
    question: 'Jak správně řadí kontinuum infekce rány podle IWII 2022 jednotlivá stadia od nejlehčího po nejtěžší?',
    options: [
      '1. kontaminace → 2. kolonizace → 3. lokální infekce (skrytá) → 4. lokální infekce (zjevná) → 5. šířící se infekce → 6. systémová infekce',
      '1. sepse → 2. kolonizace → 3. granulace → 4. kontaminace',
      '1. kritická kolonizace → 2. sterilita → 3. epitelizace',
      '1. biofilm → 2. hojení → 3. nekróza',
    ],
    correctIndices: [0],
    explanation:
      'Aktualizované kontinuum IWII 2022 rozlišuje kontaminaci, kolonizaci, skrytou (covert) a zjevnou (overt) lokální infekci, šířící se infekci a systémovou infekci (sepsi).',
    image: './images/primarni/rany_iwii_kontinuum.jpg',
    imageAlt: 'Kontinuum infekce rány podle IWII 2022',
    imageCaption: 'IWII 2022: kontinuum infekce rány (od kontaminace po systémovou infekci)',
  },
  {
    id: 'pp_rany_11',
    topic: 'pp_rany',
    question: 'Který starší pojem byl v moderní klasifikaci IWII 2022 opuštěn a již se nedoporučuje používat?',
    options: [
      'Lokální infekce',
      'Biofilm',
      'Kritická kolonizace',
      'Systémová infekce',
    ],
    correctIndices: [2],
    explanation:
      'Pojem „kritická kolonizace“ se v aktuálním doporučení IWII 2022 už nepoužívá — nahradil jej přesnější termín skrytá (subklinická) lokální infekce.',
  },
  {
    id: 'pp_rany_12',
    topic: 'pp_rany',
    question: 'Která tvrzení platí pro správný odběr stěru z rány tzv. Levineovou technikou? (vyber 2)',
    options: [
      'Odebírá se až po očištění rány ze 1 cm² vitální granulační tkáně mírným tlakem za rotace tamponu',
      'Stěr se provádí rutinně z každé rány bez ohledu na známky infekce',
      'Nevybírá se povlak, hnis z povrchu ani nekrotická tkáň',
      'Odebírá se zásadně z okolní zdravé kůže 5 cm od rány',
    ],
    correctIndices: [0, 2],
    explanation:
      'Levineova technika minimalizuje záchyt povrchové kontaminace: rána se nejprve vyčistí, poté se tamponem pod jemným tlakem za rotace otírá ploška cca 1 cm² vitální tkáně. Stěr se neprovádí z každé rány rutinně.',
    image: './images/primarni/rany_levine.jpg',
    imageAlt: 'Znázornění Levineovy techniky stěru z rány',
    imageCaption: 'Levineova technika: odběr z očištěné vitální tkáně (cca 1 cm²)',
  },
  {
    id: 'pp_rany_13',
    topic: 'pp_rany',
    question: 'Kdy je indikován konzervativní ostrý debridement?',
    options: [
      'U dobře prokrvené rány k šetrnému odstranění avitální tkáně, povlaku nebo biofilmu bez zasahování do hlubokých struktur',
      'Na suché černé nekróze paty u těžké neřešitelné ischemie (ICHDK)',
      'Bez souhlasu pacienta přímo přes tepenný puls',
      'Pouze při již plně epitelizované růžové ráně',
    ],
    correctIndices: [0],
    explanation:
      'Konzervativní ostrý debridement odstraňuje pouze mrtvou tkáň, fibrin a biofilm u adekvátně prokrvených ran; u suché ischemické nekrózy se naopak nekróza nechává v suchém režimu až do revaskularizace.',
  },
  {
    id: 'pp_rany_14',
    topic: 'pp_rany',
    question: 'Jaká je nejčastější etiologie bércových vředů podle přednáškového grafu?',
    options: [
      'Arteriální (73 %)',
      'Žilní (73 %)',
      'Diabetické (73 %)',
      'Posttraumatické (73 %)',
    ],
    correctIndices: [1],
    explanation:
      'Většina bércových vředů (přibližně 73 %) má žilní etiologii. Arteriální tvoří kolem 8 % a ostatní příčiny (včetně smíšených, diabetických, posttraumatických či méně častých) zbytek (14 % jiné atd.).',
    image: './images/primarni/rany_etiologie_graf.jpg',
    imageAlt: 'Koláčový graf etiologie bércových vředů: žilní 73 %, arteriální 8 %, jiné 14 %',
    imageCaption: 'Etiologie bércových vředů: dominantní žilní příčina (73 %)',
  },
  {
    id: 'pp_rany_15',
    topic: 'pp_rany',
    question: 'Jakou orientační šířku manžety uvádí přednáška pro měření tlaků (ABI) na stehně a na kotníku?',
    options: [
      'Stehno 15,5 cm, kotník 13 cm',
      'Stehno 6 cm, kotník 25 cm',
      'Stehno i kotník vždy dětská manžeta 5 cm',
      'Velikost manžety nemá na měření žádný vliv',
    ],
    correctIndices: [0],
    explanation:
      'Pro správné dopplerovské měření segmentálních tlaků na dolní končetině (ABI) musí odpovídat šířka manžety (v přednášce: stehno 15,5 cm, kotník 13 cm).',
  },
  {
    id: 'pp_rany_16',
    topic: 'pp_rany',
    question: 'Proč je před nasazením silné kompresní terapie nutné vyšetřit ABI (kotníko-pažní index)?',
    options: [
      'Abychom vyloučili závažnou tepennou ischemii (ICHDK), při níž by komprese mohla způsobit nekrózu končetiny',
      'Pro určení krevní skupiny pacienta',
      'Pro zjištění hladiny krevního cukru',
      'Vyšetření ABI se před kompresí vůbec neprovádí',
    ],
    correctIndices: [0],
    explanation:
      'Kompresní terapie je základním pilířem léčby žilních bércových vředů, ale při významné arteriální nedostatečnosti může být kontraindikována nebo vyžaduje modifikovaný nižší tlak.',
  },
  {
    id: 'pp_rany_17',
    topic: 'pp_rany',
    question: 'Jaký je hlavní fyziologický mechanismus účinku svalově-žilní pumpy lýtka?',
    options: [
      'Stah lýtkových svalů při chůzi stlačuje hluboké žíly a díky chlopním žene krev vzhůru k srdci',
      'Svalová pumpa zastavuje průtok krve tepnami',
      'Vypíná lymfatický systém dolní končetiny',
      'Funguje jen tehdy, když pacient sedí bez pohybu',
    ],
    correctIndices: [0],
    explanation:
      'Komprese zvyšuje efektivitu svalově-žilní pumpy při pohybu, snižuje žilní hypertenzi a otok a zrychluje žilní návrat.',
    image: './images/primarni/rany_zilni_pumpa.jpg',
    imageAlt: 'Schéma funkce svalově-žilní pumpy dolní končetiny',
    imageCaption: 'Svalově-žilní pumpa a žilní chlopně dolní končetiny',
  },
  {
    id: 'pp_rany_18',
    topic: 'pp_rany',
    question: 'Jaké pozitivní účinky má správně aplikovaná kompresní bandáž na tkáně bérce? (vyber 3)',
    options: [
      'Zužuje dilatované žíly a zlepšuje dovírání chlopní',
      'Zmenšuje otok a podporuje lymfatickou drenáž',
      'Zlepšuje mikrocirkulaci a snižuje žilní reflux',
      'Zcela zastavuje arteriální přítok do nohy',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Správná gradovaná komprese (nejvyšší tlak nad kotníkem, směrem nahoru klesá) normalizuje žilní hemodynamiku, tlumí otok a je rozhodujícím opatřením pro zhojení žilního vředu.',
    image: './images/primarni/rany_komprese_mechanismus.jpg',
    imageAlt: 'Mechanismus účinku kompresní terapie na žilní systém bérce',
    imageCaption: 'Mechanismus účinku kompresní terapie u chronické žilní insuficience',
  },
  {
    id: 'pp_rany_19',
    topic: 'pp_rany',
    question: 'Které léky se využívají v podpůrné farmakoterapii žilních bércových vředů?',
    options: [
      'Sulodexid, mikronizovaný diosmin s hesperidinem, pentoxifylin',
      'Pouze paracetamol a antacida',
      'Výhradně kortikoidy ve vysokých dávkách',
      'Beta-blokátory s diuretikem',
    ],
    correctIndices: [0],
    explanation:
      'Jako systémovou podporu hojení žilních vředů používáme venofarmaka (diosmin-hesperidin), sulodexid či pentoxifylin (u čisté ICHDK však není pentoxifylin indikován jako standardní náhrada revaskularizace).',
  },
  {
    id: 'pp_rany_20',
    topic: 'pp_rany',
    question: 'Na jakou důležitou výjimku u pentoxifylinu upozorňuje přednáška o hojení ran?',
    options: [
      'U ICHDK (ischemické choroby dolních končetin) se nepodává / není účinnou léčbou volby',
      'U žilních vředů je absolutně zakázán',
      'Podává se výhradně jako nosní kapky',
      'Je to silné analgetikum na zuby',
    ],
    correctIndices: [0],
    explanation:
      'Přednáška zdůrazňuje, že zatímco u žilního vředu lze zvážit sulodexid, diosmin-hesperidin či pentoxifylin, u ICHDK se pentoxifylin nedoporučuje.',
  },
  {
    id: 'pp_rany_21',
    topic: 'pp_rany',
    question: 'Co je nezbytnou součástí léčby syndromu diabetické nohy kromě samotného krytí rány? (vyber 3)',
    options: [
      'Důsledné odlehčení (off-loading) defektu',
      'Kontrola kompenzace diabetu a cévního zásobení',
      'Včasná léčba infekce a debridement dle nálezu',
      'Dlouhé máčení nohou v horké vodě s dezinfekcí',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Bez odlehčení tlaku na ránu, optimalizace glykémie a řešení případné ischemie či infekce se diabetický vřed nezhojí ani s nejdražším krytím.',
    image: './images/primarni/rany_diabeticka_noha.jpg',
    imageAlt: 'Typický obraz a rizikové oblasti syndromu diabetické nohy',
    imageCaption: 'Syndrom diabetické nohy: vyžaduje odlehčení, cévní zhodnocení a prevenci infekce',
  },
  {
    id: 'pp_rany_22',
    topic: 'pp_rany',
    question: 'Co vyjadřuje barevná klasifikace spodiny rány (černá, žlutá, červená, růžová)?',
    options: [
      'Černá = nekróza, žlutá = povlak/fibrin, červená = granulace, růžová = epitelizace',
      'Černá = zhojená kůže, růžová = sepse',
      'Barva označuje pouze typ pojišťovny pacienta',
      'Červená znamená vždy nekrózu vyžadující amputaci',
    ],
    correctIndices: [0],
    explanation:
      'Čtyřbarevné rozdělení rychle orientuje ošetřujícího při volbě krytí a strategie: odstranit černou nekrózu/žlutý povlak, podpořit červenou granulaci a chránit růžovou epitelizaci.',
  },
  {
    id: 'pp_rany_23',
    topic: 'pp_rany',
    question: 'Co platí pro správný výběr moderního krytí ve vlhkém hojení ran?',
    options: [
      'Krytí se vybírá podle fáze hojení, množství exsudátu, přítomnosti infekce/biofilmu a stavu okolní kůže',
      'Na všechny typy ran po celou dobu léčby patří vždy jeden jediný univerzální obvaz',
      'Cílem je ránu vždy zcela vysušit na tvrdý strup',
      'Hlavním kritériem je pouze barva krabičky od výrobce',
    ],
    correctIndices: [0],
    explanation:
      'Výběr krytí se dynamicky mění podle aktuálního stavu spodiny rány, hloubky, exsudace, zápachu a bolesti.',
    image: './images/primarni/rany_vyber_kryti.jpg',
    imageAlt: 'Rozhodovací schéma výběru moderního krytí podle fáze rány a exsudátu',
    imageCaption: 'Přehled výběru krytí podle typu tkáně a sekrece rány',
  },
  {
    id: 'pp_rany_24',
    topic: 'pp_rany',
    question: 'Jaké číslo má tiskopis oznámení/žádanky pro preskripci materiálu vlhkého hojení ran?',
    options: ['0012345', '0082747', '0099999', '0040325'],
    correctIndices: [1],
    explanation:
      'Tiskopis / oznámení pro materiál vlhkého hojení ran nese kód **0082747** (uvádí se prvních 6 měsíců léčby, počet balení 999 a důležité je, že nejde o žádost o schválení revizním lékařem, nýbrž o oznámení).',
    image: './images/primarni/rany_zadanka_0082747.jpg',
    imageAlt: 'Ukázka vyplnění formuláře oznámení vlhkého hojení ran 0082747',
    imageCaption: 'Formulář 0082747: oznámení vlhkého hojení (první 6 měsíců, počet 999)',
  },
  {
    id: 'pp_rany_25',
    topic: 'pp_rany',
    question: 'Co je důležité vědět při vyplňování formuláře 0082747? (vyber 3)',
    options: [
      'Slouží pro prvních 6 měsíců terapie vlhkého hojení',
      'Do položky počet balení se uvádí kód 999',
      'Nejedná se o žádost o schválení, ale o oznámení',
      'Bez razítka obecního úřadu je formulář neplatný',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'U kódu 0082747 si zapamatuj tři klíčové detaily: první 6 měsíců léčby, počet balení 999 a skutečnost, že nejde o schvalování pojišťovnou.',
  },
  {
    id: 'pp_rany_26',
    topic: 'pp_rany',
    question: 'Které materiály patří mezi klasická antiseptická krytí (např. s jódem nebo chlorhexidinem)? (vyber 2)',
    options: [
      'Inadine a Iodosorb',
      'Bactigras a Xeroform',
      'Suchý gázový čtverec bez úpravy',
      'Běžná papírová vata',
    ],
    correctIndices: [0, 1],
    explanation:
      'Do skupiny antiseptických krytí patří např. Inadine (povidon-jód), Iodosorb (kadexomer jódu), Bactigras (chlorhexidin) či Xeroform (bismut).',
  },
  {
    id: 'pp_rany_27',
    topic: 'pp_rany',
    question: 'Které moderní oplachové roztoky jsou vhodné pro čištění a dekontaminaci chronických ran? (vyber 3)',
    options: [
      'Prontosan a Octenilin',
      'Aqvitox a Microdacyn',
      'Actimaris',
      'Chloramin a Persteril',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Mezi moderní šetrné oplachové roztoky patří Prontosan (polihexanid + betain), Octenilin (oktenidin), superoxidované roztoky (Aqvitox, Microdacyn) a Actimaris.',
  },
  {
    id: 'pp_rany_28',
    topic: 'pp_rany',
    question: 'Na jakou důležitou inkompatibilitu roztoku Octenilin musí sestra při převazu myslet?',
    options: [
      'Nesmí se kombinovat s přípravky obsahujícími jód (např. Betadine, Inadine)',
      'Nesmí se skladovat při pokojové teplotě',
      'Nesmí přijít do kontaktu s fyziologickým roztokem',
      'Nesmí se používat u žen',
    ],
    correctIndices: [0],
    explanation:
      'Oktenidin (Octenilin / Octenisept) se nesmí kombinovat s povidon-jódem — dochází k nežádoucí reakci a vzniku hnědavých až fialových zabarvení a podráždění tkáně.',
  },
  {
    id: 'pp_rany_29',
    topic: 'pp_rany',
    question: 'Které tradiční látky se dnes do chronických ran již považují za nevhodné a cytotoxické? (vyber 3)',
    options: [
      'Chloramin a Persteril',
      'Rivanol a peroxid vodíku (H₂O₂)',
      'Genciánová violeť a Novikov',
      'Fyziologický roztok NaCl 0,9 %',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Zastaralé látky jako Chloramin, Persteril, Rivanol, H₂O₂, genciánová violeť nebo Novikov poškozují nově vznikající buňky, barví spodinu a nepatří do moderní péče o chronickou ránu.',
  },
  {
    id: 'pp_rany_30',
    topic: 'pp_rany',
    question: 'S jakým přesahem přes okraj rány se správně lepí hydrokoloidní krytí?',
    options: ['Bez přesahu (ustřižené přesně na milimetr)', 'Přibližně 2 cm přes okraj rány', '15 cm přes okraj rány', 'Přesah se měří jen u zlomenin'],
    correctIndices: [1],
    explanation:
      'Hydrokoloidy vyžadují přesah asi 2 cm na čistou a suchou okolní kůži, aby dobře přilnuly, vytvořily těsné vlhké prostředí a nezrolovaly se.',
    image: './images/primarni/rany_hydrokoloidy.jpg',
    imageAlt: 'Ukázka hydrokoloidního krytí a principu jeho aplikace',
    imageCaption: 'Hydrokoloidní krytí: aplikace s přesahem cca 2 cm na suchou okolní kůži',
  },
  {
    id: 'pp_rany_31',
    topic: 'pp_rany',
    question: 'Jak se správně aplikuje transparentní filmové krytí?',
    options: [
      'Bez tahu s přesahem cca 1–2 cm na suchou, neporušenou okolní kůži',
      'Silně natažené do napětí jako škrtidlo',
      'Na silně mokvající infikovanou dutinu bez sekundárního krytí',
      'S přesahem pouze 1 mm',
    ],
    correctIndices: [0],
    explanation:
      'Filmové krytí (semi-permeabilní membrána) se používá k ochraně epitelizujících ran, fixaci či prevenci tření; lepí se bez tahu s přesahem 1–2 cm.',
    image: './images/primarni/rany_film_kryti.jpg',
    imageAlt: 'Použití průhledného filmového krytí při ošetření rány',
    imageCaption: 'Transparentní filmové krytí: fixace bez tahu s přesahem 1–2 cm',
  },
  {
    id: 'pp_rany_32',
    topic: 'pp_rany',
    question: 'K čemu slouží interaktivní polštářek HydroClean v péči o rány?',
    options: [
      'Kontinuální oplach, rehydratace a aktivní čištění povleklých či nekrotických ran (uvolňuje Ringerův roztok a váže exsudát)',
      'K trvalému vysušení rány pomocí alkoholu',
      'Jako elastické obinadlo na kotník',
      'Výhradně jako náplast po odběru krve',
    ],
    correctIndices: [0],
    explanation:
      'HydroClean zajišťuje kontinuální vlhké čištění a autolytický debridement — předává do rány roztok a současně absorbuje povlaky, bakterie a přebytečný exsudát.',
    image: './images/primarni/rany_hydroclean.jpg',
    imageAlt: 'Princip účinku krytí HydroClean při čištění povleklých ran',
    imageCaption: 'HydroClean: kontinuální hydratace a aktivní čištění spodiny rány',
  },
  {
    id: 'pp_rany_33',
    topic: 'pp_rany',
    question: 'Na jakou důležitou zásadu musí sestra dbát při použití krytí s aktivním uhlím?',
    options: [
      'Zabraňuje zápachu u zapáchajících a infikovaných ran; nesmí se stříhat, aby se nevysypala vrstva uhlí',
      'Může se nastříhat na drobné kousky jako konfety',
      'Používá se zásadně jako podložka pod sádru',
      'Slouží výhradně k bělení okolní kůže',
    ],
    correctIndices: [0],
    explanation:
      'Krytí s aktivním uhlím váže pachy i bakterie a přináší velkou úlevu zejména u paliativních a silně secernujících ran; většinu těchto polštářků nelze stříhat.',
  },
  {
    id: 'pp_rany_34',
    topic: 'pp_rany',
    question: 'K čemu se v léčbě ran nejčastěji využívají hydrogely?',
    options: [
      'K rehydrataci suchých ran, fibrinových povlaků a podpoře autolytického debridementu',
      'K zastavení tepenného krvácení',
      'K vysušení silně macerované kůže',
      'K fixaci zlomeného zápěstí',
    ],
    correctIndices: [0],
    explanation:
      'Hydrogely dodávají vlhkost suché nekrotické nebo povleklé ráně a umožňují šetrné rozpuštění avitální tkáně vlastními enzymy organismu.',
  },
  {
    id: 'pp_rany_35',
    topic: 'pp_rany',
    question: 'Jaká je hlavní přednost pěnových (polyuretanových) krytí?',
    options: [
      'Vysoká absorpční kapacita pro středně až silně secernující rány a šetrné tlumení tlaku',
      'Slouží výhradně k dehydrataci suchých strupů',
      'Obsahují vždy jód a antibiotikum',
      'Ponechávají se na ráně maximálně 10 minut',
    ],
    correctIndices: [0],
    explanation:
      'Pěnová krytí efektivně vážou exsudát, chrání okolní kůži před macerací a poskytují komfortní měkkou ochranu spodiny.',
  },
  {
    id: 'pp_rany_36',
    topic: 'pp_rany',
    question: 'Pro jaký typ ran jsou ideální algináty a hydrofibery?',
    options: [
      'Středně až silně exsudující rány (algináty navíc mají lehký hemostatický účinek)',
      'Zcela suchou pergamenovou kůži bez defektu',
      'Drobné povrchové oděrky bez sekrece',
      'Suchou černou nekrózu na patě při ischemii',
    ],
    correctIndices: [0],
    explanation:
      'Algináty (z mořských řas) i hydrofibery při kontaktu s exsudátem gelovatí, dobře kopírují hluboké rány a kaverny a vyžadují sekundární krytí.',
  },
  {
    id: 'pp_rany_37',
    topic: 'pp_rany',
    question: 'Jakou tekutinou se smí aktivovat / navlhčit krytí se stříbrem Acticoat?',
    options: [
      'Pouze sterilní destilovanou vodou (aqua pro injectione)',
      'Výhradně fyziologickým roztokem (NaCl 0,9 %)',
      'Peroxidem vodíku',
      'Kohoutkovou vodou s mýdlem',
    ],
    correctIndices: [0],
    explanation:
      'Ionizované stříbro v Acticoatu by se při použití fyziologického roztoku (chloridů) vysráželo do neúčinného chloridu stříbrného — proto se navlhčuje zásadně vodou (aqua).',
  },
  {
    id: 'pp_rany_38',
    topic: 'pp_rany',
    question: 'Co platí pro kombinaci krytí Cutimed Sorbact (hydrofobní vazba bakterií) s mastnými nebo olejovými přípravky?',
    options: [
      'Nesmí se kombinovat s mastmi a mastnými gázami — blokují jeho fyzikální vazebný mechanismus',
      'Vždy se pod něj musí nanést silná vrstva vazelíny',
      'Funguje jedině ponořený v olivovém oleji',
      'Masti zdvojnásobují jeho antibakteriální účinek',
    ],
    correctIndices: [0],
    explanation:
      'Cutimed Sorbact váže hydrofobní bakterie a plísně na speciálně upravená vlákna. Mastná vrstva tento kontakt znemožní a efekt zcela zruší.',
  },
  {
    id: 'pp_rany_39',
    topic: 'pp_rany',
    question: 'Které materiály patří mezi bioaktivní krytí? (vyber 2)',
    options: ['Sorelex', 'Kolagenová krytí', 'Suchý obinadlový čtverec', 'Klasická leukoplast'],
    correctIndices: [0, 1],
    explanation:
      'Bioaktivní krytí (např. Sorelex s hyaluronátem a octenidinem, kolagenová krytí) aktivně podporují tvorbu nové tkáně a nastartování zastaveného hojení.',
  },
  {
    id: 'pp_rany_40',
    topic: 'pp_rany',
    question: 'Jaký je účinek medicínského medu (např. Actilite, Algivon) v lokální péči o rány?',
    options: [
      'Osmoticky snižuje otok a pH, podporuje čištění rány a působí antimikrobiálně bez klasické rezistence',
      'Slouží jen ke zlepšení chuti ústního spreje',
      'Lze jej bezpečně nahradit běžným kuchyňským cukrem ze spíže',
      'Zcela vysušuje okolí rány bez efektu na bakterie',
    ],
    correctIndices: [0],
    explanation:
      'Certifikovaný medicínský manuka med (např. Actilite, Algivon) je sterilizovaný a standardizovaný — podporuje debridement, snižuje zápach a má antibakteriální účinek.',
  },
  {
    id: 'pp_rany_41',
    topic: 'pp_rany',
    question: 'Co je účinnou látkou enzymatické masti Iruxol?',
    options: ['Kolagenáza', 'Penicilin', 'Kortizon', 'Paracetamol'],
    correctIndices: [0],
    explanation:
      'Iruxol obsahuje enzym kolagenázu, která selektivně rozkládá denaturovaná kolagenní vlákna a pomáhá šetrně odstranit fibrinové povlaky a nekrózu (pozor na interakce s těžkými kovy a antiseptiky!).',
  },
  {
    id: 'pp_rany_42',
    topic: 'pp_rany',
    question: 'Které materiály patří mezi neadherentní kontaktní mřížky chránící jemnou granulační tkáň? (vyber 3)',
    options: ['Atrauman', 'Mepitel', 'Grassolind', 'Persteril'],
    correctIndices: [0, 1, 2],
    explanation:
      'Atrauman, Mepitel (silikon) a Grassolind brání přilepení sekundárního obvazu ke spodině rány, čímž výrazně snižují bolestivost převazů a chrání novou tkáň.',
  },
  {
    id: 'pp_rany_43',
    topic: 'pp_rany',
    question: 'Která častá chyba při převazu chronických ran se v praxi objevuje nejvíce?',
    options: [
      'Rutinní aplikace antiseptika do čisté granulační rány bez známek infekce',
      'Šetrná ochrana okolní kůže před macerací',
      'Pravidelné měření rozměrů rány pravítkem',
      'Kontrola stavu obuvi u pacienta s diabetem',
    ],
    correctIndices: [0],
    explanation:
      'Antiseptikum nepatří do každé rány rutinně — u čisté hojící se rány stačí šetrný oplach (fyziologický roztok, Ringer, oplachový roztok) a ochrana buněk před zbytečnou toxicitou.',
  },
  {
    id: 'pp_rany_44',
    topic: 'pp_rany',
    question: 'Jak chráníme okolí rány před macerací z nadměrného exsudátu?',
    options: [
      'Volbou správně savého krytí a použitím bariérového krému či filmu (např. bezalkoholový ochranný film) na okolní kůži',
      'Necháváním promočeného krytí na ráně celý týden',
      'Potíráním okolní kůže horkým lihem',
      'Okolní kůže nepotřebuje žádnou péči',
    ],
    correctIndices: [0],
    explanation:
      'Macerované okraje brání epitelizaci a zvětšují ránu; bariérový film/krém a včasná výměna absorpčního krytí jsou základní prevencí.',
  },
  {
    id: 'pp_rany_45',
    topic: 'pp_rany',
    question: 'Proč je důležité u pacienta s chronickou ránou sledovat výživu (bílkoviny, tekutiny, zinek, vitamin C)?',
    options: [
      'Protože tvorba nové tkáně a kolagenu je energeticky i nutričně náročná; malnutrice dramaticky brzdí hojení',
      'Výživa nemá s hojením kůže žádnou souvislost',
      'Protože pacienti s ranami by měli držet přísný půst',
      'Aby bylo možné vysadit všechna krytí',
    ],
    correctIndices: [0],
    explanation:
      'Hojení vyžaduje zvýšený příjem bílkovin, dostatečnou hydrataci, energii i mikronutrienty (vit. C, zinek, železo). Bez nutriční podpory rána často stagnuje.',
  },
  {
    id: 'pp_rany_46',
    topic: 'pp_rany',
    question: 'Kdy považujeme výsledek hojení u rány s cílem „nezhojitelná (paliativní)“ za úspěšný?',
    options: [
      'Když je zvládnutá bolest, minimalizovaný zápach, nadměrný exsudát i krvácení a pacient má co nejvyšší komfort',
      'Pouze tehdy, když se rána do 3 dnů zcela uzavře',
      'Pokud pacient vůbec neví o přítomnosti sestry',
      'Pokud se na ránu nepřikládá žádné krytí',
    ],
    correctIndices: [0],
    explanation:
      'U nezhojitelných (např. exulcerovaných nádorových či terminálně ischemických) ran není cílem úplné uzavření, ale důstojný komfort pacienta — kontrola bolesti, zápachu, sekrece a infekce.',
  },
  {
    id: 'pp_rany_47',
    topic: 'pp_rany',
    question: 'Jaké známky svědčí pro lokální skrytou (covert) infekci v chronické ráně?',
    options: [
      'Zastavení hojení (stagnace), zvýšená křehkost a krvácivost granulace, přibývání exsudátu nebo nový zápach',
      'Pouze vysoká horečka 40 °C a zimnice',
      'Rychlé zmenšování rány a růžový epitel',
      'Dokonale čisté a klidné okolí bez bolesti',
    ],
    correctIndices: [0],
    explanation:
      'Skrytá lokální infekce se neprojeví klasickým zarudnutím a horečkou, ale jemnými varovnými znaky — stagnací rány, hypergranulací, změnou zápachu, zvýšeným exsudátem nebo novou bolestí.',
  },
  {
    id: 'pp_rany_48',
    topic: 'pp_rany',
    question: 'Kdy se dočasně nasazuje antimikrobiální krytí (např. se stříbrem) a na jakou typickou dobu k přehodnocení?',
    options: [
      'Při známkách lokální infekce či biofilmu, typicky na 2 týdny („two-week challenge“) s následným přehodnocením účinku',
      'Doživotně na každou i čistou ránu preventivně',
      'Pouze na jeden jediný převaz bez hodnocení',
      'Nikdy u ran starších než 1 týden',
    ],
    correctIndices: [0],
    explanation:
      'Antimikrobiální krytí se používá cíleně při infekci či biofilmu a po cca 14 dnech se stav rány přehodnocuje — po zvládnutí zátěže se vrací k běžnému krytí.',
  },
  {
    id: 'pp_rany_49',
    topic: 'pp_rany',
    question: 'Co je zásadní před první aplikací kompresní bandáže u chodícího pacienta?',
    options: [
      'Nasadit ji nejlépe ráno před spuštěním nohou z lůžka (nebo po odpočinku s elevací končetin) a vyšetřit arteriální prokrvení',
      'Nasadit ji až večer po celodenním stání na maximálně oteklou nohu',
      'Bandážovat pouze horní polovinu stehna bez kotníku',
      'Vynechat patu a vytvořit ostré zářezy na nártu',
    ],
    correctIndices: [0],
    explanation:
      'Nejnižší otok je po ránu nebo po elevaci; bandáž začíná od baze prstů přes patu a směřuje rovnoměrně ke koleni bez zaškrcujících záhybů.',
  },
  {
    id: 'pp_rany_50',
    topic: 'pp_rany',
    question: 'Jaké dvě skupiny faktorů na straně rány sledujeme v rámci konceptu TIME / T.I.M.E.R.S.?',
    options: [
      'T = tkáň (nekróza/povlak), I = infekce/zánět, M = vlhkost (moisture), E = okraje rány (edge)',
      'T = teplota v bytě, I = internet, M = menu, E = e-mail',
      'T = tlak v autě, I = imunitní průkaz, M = manžeta, E = EKG',
      'Zkratka TIME označuje jen délku trvání převazu v minutách',
    ],
    correctIndices: [0],
    explanation:
      'Systematický rámec TIME vede ošetřujícího krok za krokem: Tissue (debridement), Infection (kontrola infekce/biofilmu), Moisture (vyvážení vlhkosti) a Edge (podpora okrajů a epitelizace).',
  },
  {
    id: 'pp_rany_51',
    topic: 'pp_rany',
    question: 'Proč se u suché, stabilní černé nekrózy na patě u pacienta s těžkou ICHDK nedoporučuje vlhké změkčování (hydrogel)?',
    options: [
      'Protože přeměna suché gangrény na vlhkou zvyšuje riziko rychlé infekce v nedostatečně prokrvené tkáni',
      'Protože hydrogel na patě okamžitě ztvrdne na kámen',
      'Protože by rána zarostla příliš rychle',
      'Žádné riziko nehrozí, hydrogel se dává vždy',
    ],
    correctIndices: [0],
    explanation:
      'Bez dostatečného tepenného přítoku nemá tělo kapacitu ránu zhojit — suchá nekróza slouží jako přirozený ochranný štít a udržuje se v suchém, antiseptickém režimu do cévního řešení.',
  },
  {
    id: 'pp_rany_52',
    topic: 'pp_rany',
    question: 'Které údaje patří do kvalitní ošetřovatelské dokumentace rány při každém převazu? (vyber 3)',
    options: [
      'Lokalizace, rozměry (délka × šířka × hloubka) a podminování',
      'Vzhled spodiny, množství a charakter exsudátu, zápach a stav okrajů/okolí',
      'Intenzita bolesti, použité krytí a případná fotodokumentace se souhlasem',
      'Jméno souseda v protějším bytě',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Standardizovaný záznam (včetně měření pravítkem a případné fotodokumentace se souhlasem pacienta) umožňuje spolehlivě hodnotit dynamiku hojení napříč celým týmem.',
  },
  {
    id: 'pp_rany_53',
    topic: 'pp_rany',
    question: 'Jak dlouho obvykle může zůstat na ráně hydrokoloidní nebo pěnové krytí, pokud není prosáklé či uvolněné?',
    options: [
      'Několik dní (obvykle 3–7 dní dle stavu exsudace a doporučení výrobce)',
      'Vždy se musí strhnout už za 2 hodiny',
      'Až 6 měsíců bez kontroly',
      'Mění se každou půlhodinu',
    ],
    correctIndices: [0],
    explanation:
      'Výhodou moderních krytí je delší interval výměny — méně časté převazy chrání teplotu rány, snižují mechanické trauma nové tkáně i bolest pacienta.',
  },
  {
    id: 'pp_rany_54',
    topic: 'pp_rany',
    question: 'Co znamená systémová infekce vycházející z rány na konci kontinua IWII 2022?',
    options: [
      'Rozšíření infekce do celého organismu (horečka, tachykardie, alterace stavu, riziko sepse a orgánové dysfunkce) — urgentní lékařský zásah',
      'Drobné zarudnutí okraje rány bez celkových příznaků',
      'Neškodná přítomnost bakterií na povrchu nekrózy',
      'Normální reakce při prvním použití obvazu',
    ],
    correctIndices: [0],
    explanation:
      'Systémová infekce vyžaduje neodkladné vyšetření lékařem, odběry (vč. hemokultur) a systémovou antibiotickou léčbu, případně hospitalizaci.',
  },
  {
    id: 'pp_rany_55',
    topic: 'pp_rany',
    question: 'Proč se u rány znečištěné odumřelou tkání nesmí zapomenout na zásadu „nepoškodit novou růžovou tkáň“?',
    options: [
      'Protože příliš agresivní čištění či vysychání může ničit křehký epitel a výrazně prodloužit celkovou dobu hojení',
      'Protože růžový epitel je ve skutečnosti hnis',
      'Protože nová kůže má být vždy černá',
      'Na šetrnosti při převazu nezáleží',
    ],
    correctIndices: [0],
    explanation:
      'Růžové ostrůvky epitelizace jsou velmi citlivé na mechanické stržení, chlad i vyschnutí — v této fázi volíme šetrné neadherentní materiály a minimální frekvenci převazů.',
  },
];
