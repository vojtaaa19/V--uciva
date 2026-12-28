import type { QuizQuestion } from '../../../types/quiz';

export const PP_DP_SPECIFIKA_QUESTIONS: QuizQuestion[] = [
  {
    id: 'pp_spec_01',
    topic: 'pp_dp_specifika',
    question: 'Jaké je číslo smluvní odbornosti domácí zdravotní péče (DP) v ČR?',
    options: ['001', '925', '926', '720'],
    correctIndices: [1],
    explanation:
      'Domácí zdravotní péče (DP) je v systému zdravotních pojišťoven vedena pod odborností 925. Odbornost 001 patří VPL, 926 mobilní specializované paliativní péči a 720 paliativní ambulanci.',
  },
  {
    id: 'pp_spec_02',
    topic: 'pp_dp_specifika',
    question: 'Které číslo odbornosti označuje všeobecného praktického lékaře (VPL)?',
    options: ['925', '720', '001', '926'],
    correctIndices: [2],
    explanation:
      'Všeobecný praktický lékař vykazuje pod odborností 001. Právě VPL a odbornost 925 patří k nejčastějším partnerům při indikaci a vedení domácí zdravotní péče.',
  },
  {
    id: 'pp_spec_03',
    topic: 'pp_dp_specifika',
    question: 'Co označuje odbornost 926 ve spolupráci s domácí péčí?',
    options: [
      'Domácí ošetřovatelskou péči po operaci',
      'Všeobecného praktického lékaře',
      'Mobilní specializovanou paliativní péči (MSPP)',
      'Lékařskou pohotovostní službu',
    ],
    correctIndices: [2],
    explanation:
      'Odbornost 926 náleží mobilní specializované paliativní péči (domácí hospic), zatímco 720 představuje paliativní ambulanci.',
  },
  {
    id: 'pp_spec_04',
    topic: 'pp_dp_specifika',
    question: 'Jaký je nejvyšší standardně hrazený rozsah domácí zdravotní péče (DP) u pacienta za jeden den?',
    options: [
      'Max. 1 návštěva a 1 hodina denně',
      'Max. 2 návštěvy a 2 hodiny denně',
      'Max. 3 návštěvy a celkem 3 hodiny denně',
      'Nepřetržitě 24 hodin denně bez omezení',
    ],
    correctIndices: [2],
    explanation:
      'Standardní limit domácí zdravotní péče hrazené ze zdravotního pojištění je maximálně 3 návštěvy denně a celkový čas do 3 hodin za den (výjimky podléhají schválení pojišťovny).',
  },
  {
    id: 'pp_spec_05',
    topic: 'pp_dp_specifika',
    question: 'Kdo nejčastěji indikuje a předepisuje domácí zdravotní péči po propuštění pacienta z nemocnice?',
    options: [
      'Ošetřující lékař při hospitalizaci (na max. 14 dní) a poté VPL',
      'Výhradně sestra domácí péče bez podpisu lékaře',
      'Zástupce obecního úřadu',
      'Rodinný příslušník pacienta přes eRecept',
    ],
    correctIndices: [0],
    explanation:
      'Při propuštění může nemocniční lékař předepsat DP až na 14 dní (následně přebírá VPL, odbornost 001). Úzká komunikace při předávání je zásadní pro kontinuitu péče.',
  },
  {
    id: 'pp_spec_06',
    topic: 'pp_dp_specifika',
    question: 'Jaké pravidlo platí pro nakládání s infekčním odpadem v domácí péči? (vyber 2)',
    options: [
      'Pacient a rodina musí být prokazatelně poučeni o nakládání s odpadem (s podpisem)',
      'Pytel s odpadem se musí nechat otevřený, aby se obsah vyvětral',
      'Pytel se zdravotnickým odpadem se zavazuje a odváží maximálně 1× za 24 hodin',
      'Použité jehly se vždy vhazují do běžného komunálního odpadu',
    ],
    correctIndices: [0, 2],
    explanation:
      'V DP musí proběhnout poučení pacienta/rodiny o bezpečném nakládání s odpadem stvrzené podpisem. Pytle s odpadem se uzavírají a odvážejí nejpozději 1× za 24 hodin.',
    image: './images/primarni/spec_odpady.jpg',
    imageAlt: 'Přehled pravidel nakládání se zdravotnickým odpadem v domácí péči',
    imageCaption: 'Zásady třídění a likvidace zdravotnického odpadu v domácí péči',
  },
  {
    id: 'pp_spec_07',
    topic: 'pp_dp_specifika',
    question: 'Kam se v domácí péči ukládají použité jehly, skalpely a další ostré předměty?',
    options: [
      'Do běžné plastové láhve v kuchyni',
      'Do pevnostěnného nepropíchnutelného klinik boxu (nádoby na ostrý odpad)',
      'Do igelitového sáčku do koše v koupelně',
      'Volně do papírové krabice od rukavic',
    ],
    correctIndices: [1],
    explanation:
      'Ostrý kontaminovaný odpad se musí vždy bezprostředně vkládat do certifikovaných nepropíchnutelných nádob (klinik boxů), bez zpětného nasazování krytek na jehly.',
  },
  {
    id: 'pp_spec_08',
    topic: 'pp_dp_specifika',
    question: 'Jak správně sestra v domácí péči znehodnotí použitou opiátovou (transdermální) náplast?',
    options: [
      'Vyhodí ji volně rozloženou do komunálního koše',
      'Spláchne ji do toalety',
      'Přeloží ji a slepí lepivými stranami těsně k sobě, aby nebyla zneužitelná',
      'Nechá ji volně schnout na radiátoru',
    ],
    correctIndices: [2],
    explanation:
      'Použité opiátové náplasti stále obsahují zbytkové množství silného opioidního analgetika. Přeložení a slepení lepivými plochami k sobě snižuje riziko náhodné expozice či zneužití.',
  },
  {
    id: 'pp_spec_09',
    topic: 'pp_dp_specifika',
    question: 'Jaký je doporučený postup při plánování návštěvy u pacienta s infekčním onemocněním (např. MRSA, Clostridioides)? (vyber 2)',
    options: [
      'Plánovat návštěvu až na konec směny, aby se minimalizovalo riziko přenosu na další pacienty',
      'Navštívit infekčního pacienta jako úplně prvního hned ráno před onkologickými pacienty',
      'Dodržovat bariérový režim a používat odpovídající OOPP (rukavice, zástěra, respirátor)',
      'Používat stále stejné rukavice na převaz i psaní dokumentace v autě',
    ],
    correctIndices: [0, 2],
    explanation:
      'Infekční pacienty sestra řadí na konec denního rozpisu a uplatňuje striktní bariérovou techniku, hygienu rukou a odpovídající osobní ochranné pracovní prostředky (OOPP).',
  },
  {
    id: 'pp_spec_10',
    topic: 'pp_dp_specifika',
    question: 'Jak dlouho lze uchovávat vysterilizované nástroje uložené volně (bez ochranného boxu) podle zásad sterilizace v DP?',
    options: ['24 hodin', '6 dnů', '6 týdnů', '12 týdnů'],
    correctIndices: [1],
    explanation:
      'Podle pravidel uvedených ve specifických postupech domácí péče je exspirace vysterilizovaných nástrojů uložených volně 6 dnů; v chráněném přepravním boxu pak 12 týdnů.',
    image: './images/primarni/spec_sterilizace.jpg',
    imageAlt: 'Sterilizační pravidla a doby uložení nástrojů v domácí péči',
    imageCaption: 'Uchovávání sterilních nástrojů: volně 6 dnů, chráněně v boxu 12 týdnů',
  },
  {
    id: 'pp_spec_11',
    topic: 'pp_dp_specifika',
    question: 'Jak dlouho zůstávají použitelné vysterilizované nástroje uložené chráněně v uzavřeném boxu?',
    options: ['6 dnů', '14 dnů', '12 týdnů', '24 měsíců'],
    correctIndices: [2],
    explanation:
      'Pokud jsou nástroje vysterilizovány ve vhodném obalu a chráněně uloženy v boxu, prodlužuje se jejich doba uchování až na 12 týdnů (za předpokladu neporušeného obalu).',
  },
  {
    id: 'pp_spec_12',
    topic: 'pp_dp_specifika',
    question: 'Co platí pro používání nástrojů v terénu domácí péče?',
    options: [
      'Upřednostňují se jednorázové sterilní nástroje; opakovaně použitelné je nutné dekontaminovat a sterilizovat',
      'Všechny nůžky a pinzety se mezi pacienty stačí otřít vlhčeným ubrouskem',
      'Nástroje se vyvařují v rychlovarné konvici u pacienta',
      'Sterilizace v domácí péči se vůbec neprovádí',
    ],
    correctIndices: [0],
    explanation:
      'Tam, kde je to možné, se v terénu upřednostňují jednorázové pomůcky. Nelze-li je použít, musí se nástroje po výkonu bezpečně dekontaminovat a odeslat k řádné sterilizaci.',
  },
  {
    id: 'pp_spec_13',
    topic: 'pp_dp_specifika',
    question: 'Co by rozhodně nemělo chybět v převazové brašně sestry domácí péče? (vyber 3)',
    options: [
      'Jednorázová papírová pravítka na měření velikosti ran',
      'Dezinfekce na ruce, kůži a jednorázové rukavice',
      'Sterilní krytí, obvazy a obinadla',
      'Rentgenový přístroj a defibrilátor z JIP',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Brašna sestry DP musí umožnit bezpečný a hygienický výkon v domácím prostředí — obsahuje dezinfekce, rukavice, sterilní materiál, obvazy i jednorázová papírová pravítka pro objektivní dokumentaci velikosti ran.',
    image: './images/primarni/spec_vybaveni_taska.jpg',
    imageAlt: 'Ukázka vybavení pracovní brašny sestry domácí péče',
    imageCaption: 'Praktické vybavení převazové brašny sestry v terénu',
  },
  {
    id: 'pp_spec_14',
    topic: 'pp_dp_specifika',
    question: 'Proč sestra domácí péče nosí v brašně jednorázová papírová pravítka?',
    options: [
      'Pro přesné a hygienické měření rozměrů ran při převazech a hodnocení trendu hojení',
      'K měření obvodu hrudníku u novorozence',
      'Jako záložku do zdravotnické dokumentace',
      'K označení hloubky svalové injekce',
    ],
    correctIndices: [0],
    explanation:
      'Objektivní měření délky, šířky (a hloubky) rány jednorázovým pravítkem umožňuje sledovat hojení v čase a předchází přenosu infekce mezi pacienty.',
  },
  {
    id: 'pp_spec_15',
    topic: 'pp_dp_specifika',
    question: 'Jaké hygienické zásady platí pro pracovní oděv (uniformu) sestry domácí péče?',
    options: [
      'Prát odděleně (izolovaně) od běžného rodinného prádla na vyšší teplotu',
      'Prát společně s dětským oblečením na 30 °C v ekologickém programu',
      'Po směně stačí uniformu jen vyvětrat na balkoně',
      'Stačí ji prát jednou měsíčně bez ohledu na znečištění',
    ],
    correctIndices: [0],
    explanation:
      'Kontaminovaný pracovní oděv z terénu se pere odděleně od běžného civilního prádla, na dostatečně vysokou teplotu, případně s dezinfekčním prostředkem dle směrnice organizace.',
  },
  {
    id: 'pp_spec_16',
    topic: 'pp_dp_specifika',
    question: 'Jaké praktické informace je vhodné zjistit a ověřit před úplně první návštěvou v domácnosti pacienta? (vyber 3)',
    options: [
      'Přesnou adresu, patro a označení zvonku',
      'Zda je v domácnosti volně pobíhající zvíře (např. pes)',
      'Způsob vstupu a případné převzetí klíčů (vždy proti podpisu)',
      'Výši měsíčních poplatků pacienta za internet',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Pečlivá příprava první návštěvy šetří čas a zvyšuje bezpečnost sestry: zjišťuje se dostupnost bytu, patro, zvonek, přítomnost zvířat i případné předání klíčů (vždy na písemný podpis).',
  },
  {
    id: 'pp_spec_17',
    topic: 'pp_dp_specifika',
    question: 'Jaké pravidlo platí pro přebírání a uchovávání klíčů od bytu pacienta v agentuře domácí péče?',
    options: [
      'Klíče se mohou předávat jen na základě písemného předávacího záznamu s podpisem',
      'Klíče sestra nosí volně v kapse s adresou napsanou přímo na přívěsku',
      'Klíče se předávají ústně přes sousedy bez evidence',
      'Agentura si smí vytvořit kopii klíčů bez vědomí pacienta',
    ],
    correctIndices: [0],
    explanation:
      'S klíči pacienta se nakládá přísně bezpečně a evidovaně — vždy se předávají proti podpisu a nesmějí být označeny tak, aby je v případě ztráty šlo snadno přiřadit k adrese.',
  },
  {
    id: 'pp_spec_18',
    topic: 'pp_dp_specifika',
    question: 'K čemu slouží tzv. Seniorská obálka a karta I.C.E. v domácnosti seniora?',
    options: [
      'Obsahuje základní údaje o zdravotním stavu, lécích, alergiích a kontaktech pro případ zásahu ZZS',
      'Je to slevová karta do lázeňských zařízení',
      'Slouží k ukládání starých účtenek za elektřinu',
      'Nahrazuje občanský průkaz při cestování do zahraničí',
    ],
    correctIndices: [0],
    explanation:
      'Seniorská obálka (umístěná na viditelném místě, typicky na lednici nebo vnitřní straně dveří) a I.C.E. karta („In Case of Emergency“) dávají záchranářům i sestře okamžitý přehled o diagnózách, lécích, alergiích a kontaktních osobách.',
    image: './images/primarni/spec_seniorska_obalka.jpg',
    imageAlt: 'Seniorská obálka a nouzová karta I.C.E. se základními zdravotními údaji',
    imageCaption: 'Seniorská obálka / I.C.E. karta pro rychlou orientaci při nouzové situaci',
  },
  {
    id: 'pp_spec_19',
    topic: 'pp_dp_specifika',
    question: 'Které místo se v domácnosti seniora tradičně doporučuje pro uložení Seniorské obálky?',
    options: [
      'V uzamčeném trezoru ve sklepě',
      'Na viditelném a snadno dostupném místě (např. dveře lednice nebo vnitřní strana vstupních dveří)',
      'Pod matrací v ložnici',
      'V zahradní kůlně',
    ],
    correctIndices: [1],
    explanation:
      'Aby Seniorská obálka pomohla při akutní situaci, musí ji záchranná služba snadno a rychle najít — typicky na dveřích lednice nebo u vstupních dveří bytu.',
  },
  {
    id: 'pp_spec_20',
    topic: 'pp_dp_specifika',
    question: 'Které výhody přináší domácí zdravotní péče oproti pobytu v nemocnici? (vyber 3)',
    options: [
      'Minimální riziko hospitalismu a zhoršení psychiky změnou prostředí',
      'Nižší riziko nozokomiálních nákaz',
      'Zachování přirozeného rodinného prostředí, zvyklostí a větší důstojnosti',
      'Nepřetržitá dostupnost CT vyšetření přímo v obývacím pokoji',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Hlavními výhodami domácí péče jsou důvěrně známé prostředí bez hospitalismu, výrazně nižší riziko nemocničních (nozokomiálních) infekcí a přirozená účast rodiny.',
  },
  {
    id: 'pp_spec_21',
    topic: 'pp_dp_specifika',
    question: 'Které typické limity či nevýhody musí sestra v domácí péči zvládat? (vyber 3)',
    options: [
      'Vyšší psychickou zátěž spojenou se samostatným rozhodováním bez lékaře za dveřmi',
      'Nutnost improvizace v nevyhovujících bytových nebo hygienických podmínkách',
      'Rizika spojená se silničním provozem a přejezdy za každého počasí',
      'Úplný zákaz komunikace s ošetřujícím lékařem',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Práce sestry v terénu je krásná, ale náročná — vyžaduje vysokou samostatnost, schopnost bezpečně improvizovat v domácích podmínkách a zvládání přejezdů v provozu i nepříznivém počasí.',
  },
  {
    id: 'pp_spec_22',
    topic: 'pp_dp_specifika',
    question: 'Na co má sestra dbát u služebního vozidla v agentuře domácí péče?',
    options: [
      'Na čistotu interiéru, dodržování provozní dokumentace, bezpečné uložení pomůcek a kontrolu technického stavu',
      'Na to, aby v autě na zadních sedadlech volně ležely použité injekční stříkačky',
      'Na to, aby vozidlo nikdy nebylo zamčené kvůli rychlému výstupu',
      'Na parkování výhradně v zákazu zastavení u každého vchodu',
    ],
    correctIndices: [0],
    explanation:
      'Služební vozidlo je de facto mobilní zázemí sestry — musí být udržované, hygienicky oddělené (čistý vs. kontaminovaný materiál), vybavené povinnou výbavou a s řádně vedenou knihou jízd.',
  },
  {
    id: 'pp_spec_23',
    topic: 'pp_dp_specifika',
    question: 'Jak by měla sestra postupovat, když přijde k zamčenému bytu pacienta, který neotevírá a nezvedá telefon?',
    options: [
      'Okamžitě bez ověření odejít a týden se neozvat',
      'Pokusit se kontaktovat rodinu/kontaktní osobu a dispečink; při podezření na akutní ohrožení života či úraz za dveřmi volat IZS (155 / 112)',
      'Sama vyrazit vchodové dveře sekerou',
      'Nechat na klikách otevřený lístek s kompletní diagnózou pacienta',
    ],
    correctIndices: [1],
    explanation:
      'Neotevření dveří vyžaduje klidný, ale obezřetný postup: prověřit změnu plánu na dispečinku, zavolat kontaktní osobě (z Seniorské obálky / dokumentace) a při důvodném podezření na kolaps či nebezpečí z prodlení aktivovat IZS.',
  },
  {
    id: 'pp_spec_24',
    topic: 'pp_dp_specifika',
    question: 'Které orgány a organizace jsou klíčovými partnery pro hladkou spolupráci domácí péče?',
    options: [
      'VPL, nemocnice, lékárny, sociální služby (pečovatelská služba), rodina a v závěru života mobilní hospic',
      'Pouze cestovní kancelář a knihovna',
      'Výhradně stavební úřad a banka',
      'Žádná spolupráce není potřeba, DP funguje zcela izolovaně',
    ],
    correctIndices: [0],
    explanation:
      'Úspěšná domácí péče stojí na multidisciplinární síti kolem pacienta: ošetřující lékaři, nemocnice, pečovatelské a sociální služby, lékárna, rodina i specializované paliativní týmy.',
  },
  {
    id: 'pp_spec_25',
    topic: 'pp_dp_specifika',
    question: 'Co je důležité respektovat při vstupu sestry do soukromého bytu pacienta?',
    options: [
      'Že sestra vstupuje jako host do soukromí rodiny — představí se, respektuje pravidla domácnosti a chrání intimitu i důvěrnost údajů',
      'Že sestra má právo libovolně přerovnávat nábytek a vyhazovat osobní věci rodiny',
      'Že při práci v bytě neplatí povinná mlčenlivost',
      'Že se může neohlášeně objevit uprostřed noci',
    ],
    correctIndices: [0],
    explanation:
      'Domácnost je přirozeným prostorem pacienta; citlivý a respektující přístup výrazně posiluje důvěru, spolupráci (compliance) i bezpečnost péče.',
  },
  {
    id: 'pp_spec_26',
    topic: 'pp_dp_specifika',
    question: 'Proč je v domácí péči nutné předcházet syndromu vyhoření sestry?',
    options: [
      'Protože práce v terénu kombinuje osamělé rozhodování, fyzickou námahu, psychicky náročné osudy pacientů i dopravní stres',
      'Syndrom vyhoření se v domácí péči nevyskytuje',
      'Protože sestra nikdy nevidí žádné pacienty',
      'Pouze kvůli ušetření pohonných hmot',
    ],
    correctIndices: [0],
    explanation:
      'Psychohygiena, pravidelné porady týmu, supervize a schopnost nastavit zdravé hranice mezi prací a soukromím jsou zásadní prevencí vyhoření u terénních sester.',
  },
  {
    id: 'pp_spec_27',
    topic: 'pp_dp_specifika',
    question: 'Jaká dokumentace se vede při realizaci domácí péče?',
    options: [
      'Ošetřovatelská dokumentace vč. záznamu návštěv, vitálních funkcí, provedených výkonů, hodnocení rány/bolesti, poučení o odpadu a podpisu pacienta',
      'Žádná dokumentace se v domácnosti nevede, stačí si výkony pamatovat',
      'Pouze sms zpráva lékaři na konci roku',
      'Jen nákupní seznam potravin',
    ],
    correctIndices: [0],
    explanation:
      'Pečlivá a aktuální dokumentace chrání pacienta i sestru, je podkladem pro vykazování pojišťovně a umožňuje předávání informací ostatním členům týmu.',
  },
  {
    id: 'pp_spec_28',
    topic: 'pp_dp_specifika',
    question: 'Co platí pro převaz nebo aplikaci injekce u pacienta, kde jsou v místnosti domácí zvířata (např. kočka či pes)?',
    options: [
      'Požádat rodinu o dočasné oddělení zvířete do jiné místnosti po dobu aseptického výkonu',
      'Nechat psa olizovat sterilní stoleček s krytím',
      'Použít psí pelíšek jako podložku pod sterilní materiál',
      'Zvíře nesmí být nikdy důvodem k úpravě podmínek při aseptickém výkonu',
    ],
    correctIndices: [0],
    explanation:
      'Asepse musí být zachována i v domácím prostředí — během sterilního výkonu (převaz, odběr, katetrizace) je vhodné domácího mazlíčka šetrně oddělit a připravit si čistou pracovní plochu.',
  },
  {
    id: 'pp_spec_29',
    topic: 'pp_dp_specifika',
    question: 'Jaké dvě situace dobře vystihují rozdíl mezi odborností 925 a odborností 720?',
    options: [
      '925 = domácí zdravotní péče poskytovaná přímo v bytě pacienta; 720 = specializovaná paliativní ambulance',
      '925 = zubní ordinace; 720 = lékárna',
      '925 = operační sál; 720 = dětská pohotovost',
      'Obě odbornosti označují stejnou ambulanci sportovního lékařství',
    ],
    correctIndices: [0],
    explanation:
      'Správná orientace v kódech odborností (001 VPL, 925 DP, 926 MSPP, 720 paliativní ambulance) pomáhá sestře správně směrovat dokumentaci i návaznou péči.',
  },
  {
    id: 'pp_spec_30',
    topic: 'pp_dp_specifika',
    question: 'Proč je edukace rodiny a laických pečujících nedílnou součástí specifik domácí péče?',
    options: [
      'Protože rodina tráví s pacientem většinu dne mezi návštěvami sestry a správné návyky (polohování, pitný režim, hygiena, bezpečnost) zásadně ovlivňují výsledek péče',
      'Aby sestra už nikdy nemusela přijet',
      'Protože pečující nahrazují lékaře při předpisu antibiotik',
      'Edukace se v domácí péči nesmí provádět',
    ],
    correctIndices: [0],
    explanation:
      'Sestra je v domácnosti omezený čas; jasné a srozumitelné zaškolení rodiny snižuje riziko dekubitů, pádů, dehydratace i rehospitalizace.',
  },
];
