import type { SubjectId, SubjectMeta, TopicId, TopicMeta } from '../types/quiz';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'kardiologie',
    title: 'Kardiologie',
    shortTitle: 'Kardiologie',
    heroTitle: 'Připrav se na kardiologii v klidu a přehledně',
    heroDescription:
      'Vyber okruhy, zvol si počet otázek a spusť test přesně podle toho, co chceš dnes procvičit — včetně jedné i více správných odpovědí, skutečných EKG proužků a klinických obrázků z výuky.',
    subtitleSuffix: 'EKG atlas & testy',
    sourceSummary: 'Přednášky, cvičení a dřívější testy z kardiologie',
    hasEkg: true,
    accentHex: '#be123c',
  },
  {
    id: 'pediatrie',
    title: 'Pediatrie',
    shortTitle: 'Pediatrie',
    heroTitle: 'Připrav se na pediatrii v klidu a přehledně',
    heroDescription:
      'Procvič si všech 11 přednášek z pediatrie přehledně podle témat — od hospitalizace dítěte, prevence a očkování přes novorozence a výživu až po akutní stavy a choroby jednotlivých systémů.',
    subtitleSuffix: '11 přednášek',
    sourceSummary: 'Kompletní okruhy z pediatrie (MUDr. Prošek & MUDr. Zemanová)',
    hasEkg: false,
    accentHex: '#db2777',
  },
  {
    id: 'primarni_pece',
    title: 'Primární péče',
    shortTitle: 'Primární péče',
    heroTitle: 'Připrav se na primární péči v klidu a přehledně',
    heroDescription:
      'Procvič si všech 8 přednášek z primární a domácí péče — od paliativní a komunitní péče přes hojení ran s reálnými schématy až po prevenci u praktického lékaře, očkování a běžné diagnózy.',
    subtitleSuffix: '8 přednášek',
    sourceSummary: 'Kompletní okruhy z primární péče (Mgr. Štěpánová & MUDr. Matějková)',
    hasEkg: false,
    accentHex: '#9f1239',
  },
  {
    id: 'vychova_ke_zdravi',
    title: 'Výchova ke zdraví',
    shortTitle: 'Výchova ke zdraví',
    heroTitle: 'Připrav se na výchovu ke zdraví v klidu a přehledně',
    heroDescription:
      'Procvič si veřejné zdravotnictví, definici a determinanty zdraví podle WHO, životní styl, závislosti, prevenci civilizačních nemocí a nádorů, státní správu i strategii Zdraví 2030.',
    subtitleSuffix: '2 přednášky',
    sourceSummary: 'Veřejné zdravotnictví a Výchova ke zdraví (Mgr. Markéta Papršteinová, Ph.D.)',
    hasEkg: false,
    accentHex: '#be123c',
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectMeta> = SUBJECTS.reduce(
  (acc, s) => {
    acc[s.id] = s;
    return acc;
  },
  {} as Record<SubjectId, SubjectMeta>,
);

export const CARDIO_TOPICS: TopicMeta[] = [
  {
    id: 'arytmie',
    subject: 'kardiologie',
    order: 1,
    title: 'Arytmie a čtení EKG',
    shortTitle: 'Arytmie',
    description:
      'Tachyarytmie, bradyarytmie, AV bloky, FiS, flutter, komorové arytmie, stimulátory, ICD a rozpoznávání EKG křivek.',
    sourceLabel: 'Přednáška 3 + I. cvičení',
    accentHex: '#be123c',
  },
  {
    id: 'hypertenze',
    subject: 'kardiologie',
    order: 2,
    title: 'Arteriální hypertenze',
    shortTitle: 'Hypertenze',
    description:
      'Klasifikace TK, správné měření a velikost manžety, etiologie, komplikace, hypertenzní krize, edukace a farmakoterapie.',
    sourceLabel: 'Přednáška 4 + III. cvičení',
    accentHex: '#e11d48',
  },
  {
    id: 'ichs',
    subject: 'kardiologie',
    order: 3,
    title: 'ICHS a infarkt myokardu',
    shortTitle: 'ICHS & AIM',
    description:
      'Angina pectoris, akutní koronární syndromy, typy IM, troponin, lokalizace infarktu na EKG, PCI, CABG a komplikace.',
    sourceLabel: 'Přednáška 5 + IV. cvičení',
    accentHex: '#9f1239',
  },
  {
    id: 'insuficience',
    subject: 'kardiologie',
    order: 4,
    title: 'Srdeční insuficience',
    shortTitle: 'Srdeční selhání',
    description:
      'Levo- a pravostranné selhání, HFrEF/HFmrEF/HFpEF, NYHA, plicní edém, auskultační místa, akutní péče a selfmonitoring.',
    sourceLabel: 'Přednáška 11 + II. cvičení',
    accentHex: '#db2777',
  },
  {
    id: 'vysetrovaci',
    subject: 'kardiologie',
    order: 5,
    title: 'Vyšetřovací metody v kardiologii',
    shortTitle: 'Vyšetřovací metody',
    description:
      'Laboratorní markery, základy EKG, echo (TTE/TEE/Doppler), Holter, HUTT, zátěžové testy, CT, MR, katetrizace a EFV.',
    sourceLabel: 'Přednáška 2 + diagnostika',
    accentHex: '#c026d3',
  },
  {
    id: 'minule_testy',
    subject: 'kardiologie',
    order: 6,
    title: 'Otázky z dřívějších testů',
    shortTitle: 'Dřívější testy',
    description:
      '220 ověřených otázek z dřívějších testů (VLS a poznámky) — EKG a AV bloky, FiS/FiK, koronarografie, markery, hypertenze, NYHA, LS/PS selhání a plicní edém.',
    sourceLabel: 'Interna — Kardiologie (VLS & poznámky)',
    accentHex: '#9f1239',
  },
];

export const PEDIATRIE_TOPICS: TopicMeta[] = [
  {
    id: 'ped_hospitalizace',
    subject: 'pediatrie',
    order: 1,
    title: 'Hospitalizace a práva dítěte',
    shortTitle: 'Hospitalizace',
    description:
      'Dětské oddělení a JIP, separační úzkost, hodnocení a tišení bolesti, regrese, kulturní potřeby, příjem dle věku, propuštění a Charta práv.',
    sourceLabel: 'Přednáška 0 · Hospitalizované dítě',
    accentHex: '#db2777',
  },
  {
    id: 'ped_prevence',
    subject: 'pediatrie',
    order: 2,
    title: 'Prevence, JPP a očkování',
    shortTitle: 'Prevence & očkování',
    description:
      'Vyhláška 70/2012 Sb., harmonogram preventivních prohlídek, stomatologická prevence, povinné i doporučené očkování a kalendář v ČR.',
    sourceLabel: 'Úvod do pediatrie',
    accentHex: '#e11d48',
  },
  {
    id: 'ped_novorozenec',
    subject: 'pediatrie',
    order: 3,
    title: 'Fyziologický a patologický novorozenec',
    shortTitle: 'Novorozenec',
    description:
      'Klasifikace dle gestace a hmotnosti, znaky zralosti, Apgarová, bonding, novorozenecké reflexy, screening, fototerapie, nedonošenec a SGA/LGA.',
    sourceLabel: 'Fyziologický a patologický novorozenec',
    accentHex: '#be123c',
  },
  {
    id: 'ped_rust_vyvoj',
    subject: 'pediatrie',
    order: 4,
    title: 'Růst, vývoj a dědičnost (VVV)',
    shortTitle: 'Růst, vývoj & VVV',
    description:
      'Růstové přírůstky, dentice, psychomotorický a smyslový vývoj, typy dědičnosti, chromozomální aberace (Down, Patau, Edwards, Turner, Klinefelter) a prenatální dg.',
    sourceLabel: 'Růst a vývoj + VVV a dědičnost',
    accentHex: '#9f1239',
  },
  {
    id: 'ped_vyziva',
    subject: 'pediatrie',
    order: 5,
    title: 'Výživa v dětském věku',
    shortTitle: 'Výživa dětí',
    description:
      'Potřeba tekutin a energie, složení a výhody MM, kontraindikace kojení, skladování mléka, formule, zavádění příkrmů, lepek, batole a ABKM.',
    sourceLabel: 'Výživa v dětském věku',
    accentHex: '#c026d3',
  },
  {
    id: 'ped_dychaci',
    subject: 'pediatrie',
    order: 6,
    title: 'Choroby dýchacího traktu',
    shortTitle: 'Dýchací trakt',
    description:
      'Odlišnosti DS, PND, antipyretika a fyzikální chlazení, infekce HCD/DCD, laryngitida vs. epiglotitida, Downes, pertussis, TBC, astma, CF a PNO.',
    sourceLabel: 'Přednáška 1 · Choroby DS',
    accentHex: '#be123c',
  },
  {
    id: 'ped_git',
    subject: 'pediatrie',
    order: 7,
    title: 'Choroby zažívacího traktu a NPB',
    shortTitle: 'Zažívací trakt & NPB',
    description:
      'Dehydratace, AGE a ORR, Bristolská škála, ABKM, IBD (Crohn vs. UC), celiakie, funkční zácpa, apendicitida, peritonitida, invaginace a ileus.',
    sourceLabel: 'Přednáška 2 · Choroby GIT',
    accentHex: '#e11d48',
  },
  {
    id: 'ped_ledviny',
    subject: 'pediatrie',
    order: 8,
    title: 'Choroby ledvin a močových cest',
    shortTitle: 'Ledviny & močové cesty',
    description:
      'Diuréza, pojmy, vyšetření (MCUG, DMSA, MAG3), VVV UPT, PNA/cystitida/uretritida, APGN, nefrotický sy, Wilmsův tumor, hypertenze, AKI a CHOL.',
    sourceLabel: 'Přednáška 3 · Nefrologie',
    accentHex: '#db2777',
  },
  {
    id: 'ped_kvs_krev',
    subject: 'pediatrie',
    order: 9,
    title: 'Choroby KVS a krve',
    shortTitle: 'KVS & krev',
    description:
      'Fetální oběh, VSV (zkraty, Fallot, TGA, koarktace), IE, revmatická horečka, Kawasaki, PIMS-TS, anémie, methemoglobinemie, leukémie, hemofilie, vit. K, ITP a IgA vaskulitida.',
    sourceLabel: 'Přednáška 4 · KVS a hematologie',
    accentHex: '#9f1239',
  },
  {
    id: 'ped_endokrino',
    subject: 'pediatrie',
    order: 10,
    title: 'Endokrinologie a poruchy růstu',
    shortTitle: 'Endokrinologie & růst',
    description:
      'DM1, DKA, hypoglykémie, štítná žláza, nadledviny (CAH, adrenální krize), Tannerova stupnice, měření a percentily, vzorce cílové výšky a poruchy růstu.',
    sourceLabel: 'Přednáška 5 · Endokrinologie',
    accentHex: '#c026d3',
  },
];

export const PRIMARNI_TOPICS: TopicMeta[] = [
  {
    id: 'pp_domaci_pece',
    subject: 'primarni_pece',
    order: 1,
    title: 'Úvod do domácí péče',
    shortTitle: 'Domácí péče',
    description:
      'Pojem a historie DP, rozdíl oproti sociálním službám, úhrada, indikace, poukaz, organizace návštěv a role sestry.',
    sourceLabel: 'Přednáška 1 · Úvod do DP',
    accentHex: '#9f1239',
  },
  {
    id: 'pp_paliativni',
    subject: 'primarni_pece',
    order: 2,
    title: 'Péče o nevyléčitelně nemocného',
    shortTitle: 'Paliativní péče',
    description:
      'Modely a trajektorie paliativní péče, úrovně péče, škály (ESAS, PSS, ECOG, Karnofsky, PPI) a sdělování závažných zpráv (SPIKES).',
    sourceLabel: 'Přednáška 2 · Paliativní péče',
    accentHex: '#be123c',
  },
  {
    id: 'pp_prevence_cvi',
    subject: 'primarni_pece',
    order: 3,
    title: 'OPP cvičení — primární péče',
    shortTitle: 'Cvičení OPP',
    description:
      'Praktická vyšetření v primární péči: oční testy, Holter/AMBP, ABI index, poukazy na pomůcky a základní výkony.',
    sourceLabel: 'Přednáška 3 · OPP cvičení 1',
    accentHex: '#e11d48',
  },
  {
    id: 'pp_komunitni',
    subject: 'primarni_pece',
    order: 4,
    title: 'Komunitní péče',
    shortTitle: 'Komunitní péče',
    description:
      'Definice a prvky komunity, typy komunit, rozdíl mezi primární a komunitní péčí, komunitní sestra, rodina a chytré technologie.',
    sourceLabel: 'Přednáška 4 · Komunitní péče',
    accentHex: '#db2777',
  },
  {
    id: 'pp_dp_specifika',
    subject: 'primarni_pece',
    order: 5,
    title: 'Specifika domácí péče',
    shortTitle: 'Specifika DP',
    description:
      'Odbornosti (925, 001, 926, 720), odpady a opiátové náplasti, sterilizace, převazová taška, Seniorská obálka, výhody a limity DP.',
    sourceLabel: 'Přednáška 5 · Specifika a limity DP',
    accentHex: '#c026d3',
  },
  {
    id: 'pp_rany',
    subject: 'primarni_pece',
    order: 6,
    title: 'Chronické rány a vlhké hojení',
    shortTitle: 'Hojení ran',
    description:
      'Bariéry hojení, biofilm, IWII 2022, Levineův stěr, bércové vředy a komprese, diabetická noha, kód 0082747 a moderní krytí.',
    sourceLabel: 'Přednáška 6 · Rány',
    accentHex: '#9f1239',
  },
  {
    id: 'pp_prevence_vpl',
    subject: 'primarni_pece',
    order: 7,
    title: 'Prevence u VPL a posudky',
    shortTitle: 'Prevence u VPL',
    description:
      'Role gatekeepera, vyhláška 403/2025 Sb., obvod pasu, Lp(a), eGFR/ACR/KDIGO, NT-proBNP, SCORE2/OP, DPN a prohlídky řidičů 70+.',
    sourceLabel: 'Přednáška 7 · Prevence',
    accentHex: '#be123c',
  },
  {
    id: 'pp_bezne_dg',
    subject: 'primarni_pece',
    order: 8,
    title: 'Běžné diagnózy a očkování',
    shortTitle: 'Běžné dg. & očkování',
    description:
      'Angíny a komplikace, chřipka, COVID-19, očkování dospělých, bolesti zad (red flags, syndrom kaudy, ergonomie), deprese vs. demence a Zung SDS.',
    sourceLabel: 'Přednáška 8 · Běžné dg. a očkování',
    accentHex: '#e11d48',
  },
];

export const VYCHOVA_TOPICS: TopicMeta[] = [
  {
    id: 'vkz_verejne_zdravotnictvi',
    subject: 'vychova_ke_zdravi',
    order: 1,
    title: 'Veřejné zdravotnictví a historie',
    shortTitle: 'Veřejné zdravotnictví',
    description:
      'Multidisciplinární obor, Rakousko-Uhersko, Bismarck, první republika, SZÚ, Semaškův model, pojištění po roce 1989 a současné hrozby.',
    sourceLabel: 'Přednáška · Veřejné zdravotnictví',
    accentHex: '#be123c',
  },
  {
    id: 'vkz_zdravi_prevence',
    subject: 'vychova_ke_zdravi',
    order: 2,
    title: 'Zdraví, determinanty, WHO a prevence',
    shortTitle: 'Zdraví & prevence',
    description:
      'WHO (1948), definice zdraví a nemoci, determinanty zdraví (50/20/20/10 %), primární/sekundární/terciární prevence, metody a zásady edukace.',
    sourceLabel: 'Výchova ke zdraví · základy',
    accentHex: '#e11d48',
  },
  {
    id: 'vkz_zivotni_styl',
    subject: 'vychova_ke_zdravi',
    order: 3,
    title: 'Životní styl, pohyb a výživa',
    shortTitle: 'Životní styl & výživa',
    description:
      'Civilizační choroby, benefity pohybu, mírná vs. vyšší intenzita, preskripce TA, makronutrienty (15 / 25–30 / 55–60 %), vláknina a potravinový dotazník.',
    sourceLabel: 'Výchova ke zdraví · pohyb & výživa',
    accentHex: '#db2777',
  },
  {
    id: 'vkz_zavislosti_stres',
    subject: 'vychova_ke_zdravi',
    order: 4,
    title: 'Závislosti, návykové látky a stres',
    shortTitle: 'Závislosti & stres',
    description:
      'Kouření a pasivní kouření, alkohol (promile, FAS, CAGE/PIVO), drogy, netolismus, gambling, adiktologická péče a zvládání nadměrného stresu.',
    sourceLabel: 'Výchova ke zdraví · závislosti',
    accentHex: '#9f1239',
  },
  {
    id: 'vkz_neinfekcni_nadory',
    subject: 'vychova_ke_zdravi',
    order: 5,
    title: 'Civilizační nemoci, nádory a úrazy',
    shortTitle: 'Nádory & screening',
    description:
      'BMI a obvod pasu, hypertenze, cholesterol, metabolický syndrom, DM, osteoporóza, deprese, screening nádorů (hrdlo, kůže, plíce, prs, kolorekto, dutina ústní) a úrazy.',
    sourceLabel: 'Výchova ke zdraví · neinfekční choroby',
    accentHex: '#c026d3',
  },
  {
    id: 'vkz_sprava_programy',
    subject: 'vychova_ke_zdravi',
    order: 6,
    title: 'Státní správa, NZIS a Zdraví 2030',
    shortTitle: 'Správa & Zdraví 2030',
    description:
      'Zákon 258/2000 Sb., MZ, KHS, SZÚ, Zdravotní ústavy, SZPI, SVS, SÚRO, ČIŽP, NZIS/ÚZIS/EHIS, národní programy, adresné zvaní a strategie Zdraví 2030.',
    sourceLabel: 'Výchova ke zdraví · státní správa',
    accentHex: '#be123c',
  },
];

export const TOPICS_BY_SUBJECT: Record<SubjectId, TopicMeta[]> = {
  kardiologie: CARDIO_TOPICS,
  pediatrie: PEDIATRIE_TOPICS,
  primarni_pece: PRIMARNI_TOPICS,
  vychova_ke_zdravi: VYCHOVA_TOPICS,
};

export const TOPICS: TopicMeta[] = [
  ...CARDIO_TOPICS,
  ...PEDIATRIE_TOPICS,
  ...PRIMARNI_TOPICS,
  ...VYCHOVA_TOPICS,
];

export const TOPIC_MAP: Record<TopicId, TopicMeta> = TOPICS.reduce(
  (acc, t) => {
    acc[t.id] = t;
    return acc;
  },
  {} as Record<TopicId, TopicMeta>,
);
