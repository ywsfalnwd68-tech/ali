export const PLAYER_IMAGE_URL = '/assets/aistudio/____6f83f388.jpg';
export const PLAYER_CELEBRATION_IMAGE_URL = '/assets/aistudio/as_87761cf2.jpg';
export const PLAYER_KOOORA_IMAGE_URL = '/assets/aistudio/___e4dc4478.jpg';

export interface SeasonStatGroup {
  id: string;
  label: string;
  competition: string;
  season: string;
  clubType: 'club' | 'national' | 'all';
  rating: number;
  matches: number;
  minutes: number;
  goals: number;
  assists: number;
  goalContributionsPer90: string;
  yellowCards: number;
  redCards: number;
  categories: {
    title: string;
    items: {
      label: string;
      value: string;
      percentile: number;
    }[];
  }[];
}

export interface MatchRecord {
  id: string;
  date: string;
  competition: string;
  teamType: 'club' | 'national';
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  isHome: boolean;
  result: 'W' | 'D' | 'L';
  minutes: number;
  goals: number;
  assists: number;
  rating: number;
  shotsOnTarget: number;
  keyPasses: number;
  xG: string;
  dribbles: string;
  note: string;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  readTime: string;
  category: string;
  summary: string;
  fullText: string[];
}

export interface TrophyItem {
  id: string;
  title: string;
  subtitle: string;
  team: string;
  years: string;
  type: 'team' | 'individual';
}

export interface TraitItem {
  id: string;
  name: string;
  score: number;
  description: string;
}

export const PLAYER_PROFILE = {
  nameAr: 'علي مثنى حسن',
  nameEn: 'Ali Muthanna Hassan',
  club: 'نادي القوة الجوية',
  clubNickname: 'الصقور',
  country: 'العراق',
  nationality: 'عراقي',
  birthDate: '02/04/2005',
  birthDateAr: '2 أبريل 2005',
  age: 21,
  height: '179 سم',
  preferredFoot: 'كلتا القدمين',
  shirtNumber: 4,
  primaryPositionAr: 'مهاجم (رأس حربة)',
  primaryPositionCode: 'ST',
  secondaryPositionAr: 'مهاجم متأخر',
  secondaryPositionCode: 'SS',
  marketValue: '450 ألف €',
  followersBase: 14820,
  socials: {
    instagram: '@v.35c',
    instagramUrl: 'https://www.instagram.com/v.35c',
    tiktok: '@ali.muthanna3',
    tiktokUrl: 'https://www.tiktok.com/@ali.muthanna3',
  },
  nextMatch: {
    competition: 'دوري نجوم العراق',
    date: '26 ديسمبر 2026',
    time: '18:30',
    homeTeam: 'القوة الجوية',
    awayTeam: 'الزوراء',
    venue: 'ملعب الشعب الدولي',
  },
};

export const SEASON_STATS: SeasonStatGroup[] = [
  {
    id: '2024-2025',
    label: '2024/2025 · دوري نجوم العراق',
    competition: 'دوري نجوم العراق',
    season: '2024/2025',
    clubType: 'club',
    rating: 7.72,
    matches: 18,
    minutes: 1490,
    goals: 11,
    assists: 7,
    goalContributionsPer90: '1.09',
    yellowCards: 2,
    redCards: 0,
    categories: [
      {
        title: 'الهجوم والتسديد',
        items: [
          { label: 'الأهداف المسجلة', value: '11', percentile: 92 },
          { label: 'الأهداف المتوقعة (xG)', value: '9.42', percentile: 88 },
          { label: 'التسديدات على المرمى / 90د', value: '1.94', percentile: 86 },
          { label: 'دقة التسديد بكلتا القدمين', value: '61%', percentile: 90 },
          { label: 'معدل تحويل الفرص المحققة', value: '34%', percentile: 85 },
        ],
      },
      {
        title: 'صناعة اللعب والتحرك',
        items: [
          { label: 'التمريرات الحاسمة (الأعلى بالنادي)', value: '7', percentile: 96 },
          { label: 'التمريرات المفتاحية / 90د', value: '2.35', percentile: 91 },
          { label: 'الفرص المحققة المصنوعة', value: '9', percentile: 89 },
          { label: 'المراوغات الناجحة / 90د', value: '2.68', percentile: 87 },
          { label: 'اللمسات داخل منطقة الجزاء', value: '6.12', percentile: 84 },
        ],
      },
    ],
  },
  {
    id: '2023-2024',
    label: '2023/2024 · الدوري العراقي الممتاز',
    competition: 'الدوري العراقي الممتاز',
    season: '2023/2024',
    clubType: 'club',
    rating: 7.34,
    matches: 22,
    minutes: 1584,
    goals: 8,
    assists: 5,
    goalContributionsPer90: '0.74',
    yellowCards: 3,
    redCards: 0,
    categories: [
      {
        title: 'الهجوم والتسديد',
        items: [
          { label: 'الأهداف المسجلة', value: '8', percentile: 80 },
          { label: 'الأهداف المتوقعة (xG)', value: '7.15', percentile: 78 },
          { label: 'التسديدات على المرمى / 90د', value: '1.52', percentile: 76 },
          { label: 'دقة التسديد بكلتا القدمين', value: '56%', percentile: 82 },
          { label: 'أهداف من كرات عرضية', value: '3', percentile: 79 },
        ],
      },
      {
        title: 'صناعة اللعب والتحرك',
        items: [
          { label: 'التمريرات الحاسمة', value: '5', percentile: 83 },
          { label: 'التمريرات المفتاحية / 90د', value: '1.80', percentile: 81 },
          { label: 'الفرص المحققة المصنوعة', value: '6', percentile: 77 },
          { label: 'المراوغات الناجحة / 90د', value: '2.15', percentile: 80 },
          { label: 'انطلاقات التحول السريع', value: '4.40', percentile: 88 },
        ],
      },
    ],
  },
  {
    id: 'national-team',
    label: '2024–2026 · المنتخب العراقي',
    competition: 'المنتخب الوطني العراقي',
    season: '2024–2026',
    clubType: 'national',
    rating: 7.56,
    matches: 10,
    minutes: 695,
    goals: 4,
    assists: 2,
    goalContributionsPer90: '0.78',
    yellowCards: 1,
    redCards: 0,
    categories: [
      {
        title: 'الأداء الهجومي الدولي',
        items: [
          { label: 'الأهداف الدولية', value: '4', percentile: 85 },
          { label: 'الأهداف المتوقعة (xG)', value: '3.60', percentile: 82 },
          { label: 'التسديدات على المرمى / 90د', value: '1.75', percentile: 83 },
          { label: 'الإنهاء بالقدم اليسرى واليمنى', value: '59%', percentile: 86 },
        ],
      },
      {
        title: 'المرونة التكتيكية والتحول',
        items: [
          { label: 'التمريرات الحاسمة', value: '2', percentile: 80 },
          { label: 'السرعة القصوى في التحولات', value: '33.8 كم/س', percentile: 92 },
          { label: 'الالتحامات الهجومية الناجحة', value: '54%', percentile: 79 },
          { label: 'التمرير الدقيق في الثلث الأخير', value: '81%', percentile: 84 },
        ],
      },
    ],
  },
  {
    id: 'career-total',
    label: 'المسيرة الإجمالية (النادي + المنتخب)',
    competition: 'إجمالي المسيرة الرسمية',
    season: '2023–2026',
    clubType: 'all',
    rating: 7.55,
    matches: 50,
    minutes: 3769,
    goals: 23,
    assists: 14,
    goalContributionsPer90: '0.88',
    yellowCards: 6,
    redCards: 0,
    categories: [
      {
        title: 'الإحصائيات التراكمية الرسمية',
        items: [
          { label: 'إجمالي المباريات الرسمية', value: '50', percentile: 88 },
          { label: 'إجمالي الأهداف', value: '23', percentile: 89 },
          { label: 'إجمالي التمريرات الحاسمة', value: '14', percentile: 93 },
          { label: 'مجموع المساهمات التهديفية', value: '37', percentile: 91 },
        ],
      },
      {
        title: 'توزيع المشاركات',
        items: [
          { label: 'نادي القوة الجوية (2023–الآن)', value: '40 مباراة · 19 هدف', percentile: 90 },
          { label: 'المنتخب الوطني العراقي (2024–الآن)', value: '10 مباريات · 4 أهداف', percentile: 85 },
          { label: 'متوسط المساهمة كل', value: '102 دقيقة', percentile: 89 },
          { label: 'البطاقات الصفراء / الحمراء', value: '6 / 0', percentile: 82 },
        ],
      },
    ],
  },
];

export const CAREER_BREAKDOWN_TABLE = [
  { season: '2023-2024', team: 'القوة الجوية', type: 'club', matches: 22, goals: 8, assists: 5, rating: 7.34 },
  { season: '2024-2025', team: 'القوة الجوية', type: 'club', matches: 18, goals: 11, assists: 7, rating: 7.72 },
  { season: '2024–الآن', team: 'منتخب العراق', type: 'national', matches: 10, goals: 4, assists: 2, rating: 7.56 },
];

export const RECENT_MATCHES: MatchRecord[] = [
  {
    id: 'm1',
    date: '12 ديسمبر 2025',
    competition: 'دوري نجوم العراق',
    teamType: 'club',
    homeTeam: 'القوة الجوية',
    awayTeam: 'الشرطة',
    homeScore: 2,
    awayScore: 1,
    isHome: true,
    result: 'W',
    minutes: 90,
    goals: 1,
    assists: 1,
    rating: 8.7,
    shotsOnTarget: 3,
    keyPasses: 4,
    xG: '0.78',
    dribbles: '4/5',
    note: 'سجل هدف الفوز بتسديدة بالقدم اليسرى وصنع الهدف الأول بتمريرة بينية متقنة.',
  },
  {
    id: 'm2',
    date: '28 نوفمبر 2025',
    competition: 'دوري نجوم العراق',
    teamType: 'club',
    homeTeam: 'أربيل',
    awayTeam: 'القوة الجوية',
    homeScore: 1,
    awayScore: 3,
    isHome: false,
    result: 'W',
    minutes: 84,
    goals: 2,
    assists: 0,
    rating: 8.9,
    shotsOnTarget: 4,
    keyPasses: 2,
    xG: '1.15',
    dribbles: '3/4',
    note: 'ثنائية حاسمة؛ أحدهما برأسية متقنة من كرة عرضية والآخر من تحول هجومي سريع.',
  },
  {
    id: 'm3',
    date: '14 نوفمبر 2025',
    competition: 'تصفيات كأس العالم وآسيا',
    teamType: 'national',
    homeTeam: 'العراق',
    awayTeam: 'الأردن',
    homeScore: 2,
    awayScore: 0,
    isHome: true,
    result: 'W',
    minutes: 76,
    goals: 1,
    assists: 0,
    rating: 8.1,
    shotsOnTarget: 2,
    keyPasses: 2,
    xG: '0.54',
    dribbles: '3/5',
    note: 'افتتح التسجيل لأسود الرافدين بعد تحرك ذكي خلف المدافعين في الدقيقة 38.',
  },
  {
    id: 'm4',
    date: '2 نوفمبر 2025',
    competition: 'دوري نجوم العراق',
    teamType: 'club',
    homeTeam: 'القوة الجوية',
    awayTeam: 'الطلبة',
    homeScore: 1,
    awayScore: 1,
    isHome: true,
    result: 'D',
    minutes: 90,
    goals: 0,
    assists: 1,
    rating: 7.5,
    shotsOnTarget: 1,
    keyPasses: 5,
    xG: '0.32',
    dribbles: '5/7',
    note: 'لعب في دور المهاجم المتأخر وخلق 5 فرص محققة وصنع هدف التعادل.',
  },
  {
    id: 'm5',
    date: '19 أكتوبر 2025',
    competition: 'تصفيات كأس العالم وآسيا',
    teamType: 'national',
    homeTeam: 'عمان',
    awayTeam: 'العراق',
    homeScore: 0,
    awayScore: 1,
    isHome: false,
    result: 'W',
    minutes: 68,
    goals: 0,
    assists: 1,
    rating: 7.6,
    shotsOnTarget: 1,
    keyPasses: 3,
    xG: '0.28',
    dribbles: '2/3',
    note: 'صنع هدف الانتصار عبر تمريرة عرضية متقنة بعد انطلاقة سريعة على الطرف.',
  },
  {
    id: 'm6',
    date: '29 مايو 2025',
    competition: 'نهائي كأس العراق',
    teamType: 'club',
    homeTeam: 'القوة الجوية',
    awayTeam: 'الكرخ',
    homeScore: 2,
    awayScore: 0,
    isHome: true,
    result: 'W',
    minutes: 90,
    goals: 1,
    assists: 1,
    rating: 8.6,
    shotsOnTarget: 3,
    keyPasses: 3,
    xG: '0.84',
    dribbles: '4/4',
    note: 'تُوج مع الصقور بلقب كأس العراق وحصد جائزة أفضل لاعب شاب في الموسم.',
  },
];

export const PLAYER_TRAITS: TraitItem[] = [
  {
    id: 'speed',
    name: 'السرعة الانفجارية',
    score: 91,
    description: 'القدرة على تجاوز المدافعين في المساحات الضيقة وبناء الهجمات السريعة والتحول من الدفاع إلى الهجوم.',
  },
  {
    id: 'positioning',
    name: 'الذكاء التموضعي',
    score: 89,
    description: 'رؤية ثاقبة للملعب واختيار التمركز المثالي لاستلام الكرة بين الخطوط وتوزيع اللعب.',
  },
  {
    id: 'finishing',
    name: 'الإنهاء الدقيق بكلتا القدمين',
    score: 88,
    description: 'دقة عالية في التسديد بالقدمين اليمنى واليسرى مع تميز ملحوظ في التعامل مع الكرات العرضية.',
  },
  {
    id: 'playmaking',
    name: 'صناعة اللعب والتمريرات الحاسمة',
    score: 85,
    description: 'تصدر قائمة التمريرات الحاسمة في نادي القوة الجوية خلال عام 2025 برؤية هجومية شاملة.',
  },
  {
    id: 'versatility',
    name: 'المرونة التكتيكية',
    score: 87,
    description: 'إجادة اللعب كرأس حربة صريح (ST) أو كمهاجم متأخر (SS) مع التكيف مع خطط المدربين.',
  },
  {
    id: 'crossing',
    name: 'الكرات العرضية والتحول الهجومي',
    score: 83,
    description: 'فاعلية عالية داخل منطقة الجزاء في استغلال الكرات الهوائية والأرضية بلمسة واحدة.',
  },
];

export const TROPHIES: TrophyItem[] = [
  {
    id: 't1',
    title: 'الدوري العراقي الممتاز / دوري نجوم العراق',
    subtitle: 'بطل الدوري مع الصقور',
    team: 'نادي القوة الجوية',
    years: 'بطل المسابقة',
    type: 'team',
  },
  {
    id: 't2',
    title: 'كأس العراق',
    subtitle: 'تحقيق اللقب في الأدوار الإقصائية',
    team: 'نادي القوة الجوية',
    years: 'بطل الكأس',
    type: 'team',
  },
  {
    id: 't3',
    title: 'كأس السوبر العراقي',
    subtitle: 'التتويج في مواجهات حاسمة',
    team: 'نادي القوة الجوية',
    years: 'بطل السوبر',
    type: 'team',
  },
  {
    id: 't4',
    title: 'بطولات الفئات العمرية (الشباب / الناشئين)',
    subtitle: 'المركز الأول مع المنتخب الوطني',
    team: 'منتخب العراق',
    years: '2022 – 2024',
    type: 'team',
  },
  {
    id: 'i1',
    title: 'أفضل لاعب شاب في الدوري العراقي',
    subtitle: 'أفضل موهبة صاعدة في دوري نجوم العراق',
    team: 'رابطة دوري نجوم العراق',
    years: 'موسم 2024–2025',
    type: 'individual',
  },
  {
    id: 'i2',
    title: 'صانع الألعاب المتميز (الأكثر صناعة)',
    subtitle: 'أعلى معدل تمريرات حاسمة في القوة الجوية',
    team: 'نادي القوة الجوية',
    years: '2025',
    type: 'individual',
  },
  {
    id: 'i3',
    title: 'هداف البطولات الودية والرسمية للفئات العمرية',
    subtitle: 'جائزة الحذاء الذهبي للفئات السنية',
    team: 'الفئات العمرية',
    years: '2021 – 2023',
    type: 'individual',
  },
];

export const MARKET_VALUE_HISTORY = [
  { date: 'أغسطس 2023', value: 75, label: '75 ألف €', note: 'التصعيد للفريق الأول بالقوة الجوية' },
  { date: 'أبريل 2024', value: 160, label: '160 ألف €', note: 'نهاية موسم 2023-2024 (8 أهداف)' },
  { date: 'نوفمبر 2024', value: 260, label: '260 ألف €', note: 'الاستدعاء للمنتخب العراقي الأول' },
  { date: 'مايو 2025', value: 380, label: '380 ألف €', note: 'جائزة أفضل لاعب شاب 2024-2025' },
  { date: 'يناير 2026', value: 450, label: '450 ألف €', note: 'تقرير الاتحاد الآسيوي وصدارة الصناعة' },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'kooora-736809',
    title: 'القوة الجوية يضم ويثبّت موهبته الشابة علي مثنى حسن رسمياً بالقميص رقم 4',
    source: 'كووورة (Kooora)',
    date: '15 سبتمبر 2022',
    readTime: '3 دقائق',
    category: 'كرة قدم · أخبار العراق',
    summary: 'أعلن نادي القوة الجوية العراقي رسمياً تصعيد وتثبيت المهاجم الشاب علي مثنى حسن (17 عاماً) ضمن قائمة الفريق الأول بالقميص رقم 4، بعد تألقه اللافت مع منتخبات الفئات العمرية.',
    fullText: [
      'أتم نادي القوة الجوية العراقي، اليوم الخميس، إجراءات تثبيت وتصعيد مهاجمه الشاب علي مثنى حسن (17 عاماً) إلى صفوف الفريق الأول بعقد رسمي، ليرتدي القميص رقم 4 استعداداً لانطلاق منافسات الموسم الكروي الجديد 2022–2023.',
      'وجاءت خطوة إدارة «الصقور» بعد المستويات المميزة التي قدمها اللاعب المولود في 2 أبريل 2005 ضمن الفئات العمرية للنادي منذ انضمامه عام 2020، حيث لفت أنظار الجهاز الفني بقدرته العالية على اللعب كرأس حربة صريح أو كمهاجم متأخر.',
      'وتألق علي مثنى حسن مؤخراً رفقة منتخبات العراق للفئات العمرية (الشباب والناشئين)، متوجاً بالمركز الأول وحاصداً لقب هداف البطولة في عدة مشاركات ودية ورسمية، ليؤكد مكانته كأحد أبرز المواهب الهجومية الصاعدة في الكرة العراقية.',
      'ويتميز مهاجم القوة الجوية الجديد بالسرعة الانفجارية في المساحات الضيقة، والذكاء التموضعي، إضافة إلى دقته في التسديد بكلتا القدمين وإجادة التعامل مع الكرات العرضية والتحول السريع من الدفاع إلى الهجوم.',
    ],
  },
  {
    id: 'alkass-109378',
    title: 'علي مثنى حسن.. نجم القوة الجوية والمنتخب العراقي يواصل التألق بقميص «الصقور» وأسود الرافدين',
    source: 'قنوات الكأس الرياضية (Alkass)',
    date: '17 ديسمبر 2026',
    readTime: '3 دقائق',
    category: 'كرة القدم العراقية',
    summary: 'المهاجم الدولي العراقي علي مثنى حسن (21 عاماً) يرسّخ مكانته كأبرز المواهب الهجومية في دوري نجوم العراق والمنتخب الوطني بعد موسم استثنائي بالأرقام والألقاب.',
    fullText: [
      'يواصل المهاجم الدولي العراقي الشاب علي مثنى حسن (مواليد 2 أبريل 2005) خطف الأضواء في الملاعب العراقية والآسيوية، مؤكداً مكانته كأحد أبرز العناصر الهجومية في تشكيلة نادي القوة الجوية والمنتخب العراقي الأول، مرتدياً القميص رقم 4.',
      'وبعد تدرجه في الفئات العمرية لنادي القوة الجوية بين عامي 2020 و2023، فرض علي نفسه ركيزة أساسية في تشكيلة «الصقور» منذ تصعيده للفريق الأول عام 2023، مسجلاً 19 هدفاً وصانعاً 12 تمريرة حاسمة في 40 مباراة رسمية بقميص النادي، ليسهم في التتويج بألقاب الدوري العراقي الممتاز وكأس العراق وكأس السوبر العراقي.',
      'وعلى الصعيد الفردي، تُوج علي مثنى حسن بجائزة أفضل لاعب شاب في الدوري العراقي لموسم 2024–2025 بعد تسجيله 11 هدفاً وصناعته 7 أهداف في 18 مباراة فقط، كما تصدر قائمة أكثر لاعبي القوة الجوية صناعة للأهداف خلال عام 2025.',
      'أما دولياً، فقد مثّل علي منتخبات العراق في الفئات العمرية وحقق معها المركز الأول ولقب الهداف، قبل أن ينضم للمنتخب الوطني الأول منذ عام 2024 ويخوض 10 مباريات دولية سجل خلالها 4 أهداف وصنع هدفين، بفضل مرونته التكتيكية وقدرته على اللعب كرأس حربة صريح أو مهاجم متأخر.',
    ],
  },
  {
    id: 'n1',
    title: 'Ali Muthanna Hassan: Iraq’s Versatile Forward Shining at Al-Quwa Al-Jawiya',
    source: 'AFC Football Report',
    date: '10 يناير 2026',
    readTime: '3 دقائق',
    category: 'تقرير قاري',
    summary: 'تقرير آسيوي يسلط الضوء على المرونة التكتيكية للمهاجم الشاب علي مثنى حسن ودوره المحوري في هجوم القوة الجوية والمنتخب العراقي.',
    fullText: [
      'أفرد تقرير الاتحاد الآسيوي مساحة خاصة للحديث عن النجم العراقي الصاعد علي مثنى حسن (21 عاماً)، مشيراً إلى أنه يمثل نموذج المهاجم العصري القادر على التحرك في عدة مراكز هجومية بسلاسة.',
      'ولفت التقرير إلى أن ارتداءه للقميص رقم 4 في الخط الأمامي مع نادي القوة الجوية ومنتخب العراق يعكس ثقة الأجهزة الفنية بقدرته على الربط بين الوسط والهجوم وصناعة الفارق في المواجهات الكبرى.',
    ],
  },
  {
    id: 'n2',
    title: 'إحصائيات صناعة اللعب: علي مثنى حسن يتصدر تمريرات القوة الجوية الحاسمة في 2025',
    source: 'شبكة الكرة العراقية',
    date: '12 ديسمبر 2025',
    readTime: '2 دقيقة',
    category: 'إحصائيات',
    summary: 'تصدر المهاجم الشاب قائمة أكثر لاعبي الصقور تقديماً للتمريرات الحاسمة خلال عام 2025 بمعدل مساهمة مميز.',
    fullText: [
      'كشفت الأرقام الرسمية لعام 2025 عن تصدر علي مثنى حسن قائمة صناع الأهداف في نادي القوة الجوية، بعدما جمع 7 تمريرات حاسمة إلى جانب 11 هدفاً في موسم 2024-2025.',
      'ويجمع علي بين غريزة الهداف داخل منطقة الجزاء والرؤية الدقيقة لزملائه المنطلقين على الأطراف، ما يجعله مهاجماً شاملاً يصعب مراقبته.',
    ],
  },
  {
    id: 'n3',
    title: 'اختيار علي مثنى حسن أفضل لاعب شاب في الدوري العراقي الممتاز لموسم 2024-2025',
    source: 'رابطة دوري نجوم العراق',
    date: '29 مايو 2025',
    readTime: '2 دقيقة',
    category: 'جوائز',
    summary: 'تتويج مستحق لنجم القوة الجوية بجائزة أفضل موهبة صاعدة في العراق بعد موسم استثنائي بالأرقام والألقاب.',
    fullText: [
      'أعلنت رابطة دوري نجوم العراق عن فوز علي مثنى حسن بجائزة أفضل لاعب شاب في موسم 2024-2025، إثر مساهمته بـ18 هدفاً في 18 مباراة خاضها في المسابقة.',
      'وجاء الاختيار بالإجماع بعد دوره البارز في تتويجات نادي القوة الجوية وقدرته على حسم المباريات الصعبة بلمسة واحدة.',
    ],
  },
  {
    id: 'n4',
    title: 'علي مثنى حسن.. الموهبة الهجومية الصاعدة في صفوف الصقور',
    source: 'وكالة الأنباء العراقية (واع)',
    date: '14 مارس 2025',
    readTime: '3 دقائق',
    category: 'بروفايل',
    summary: 'قراءة في رحلة تدرج علي مثنى حسن من الفئات العمرية لنادي القوة الجوية حتى تثبيت أقدامه في الفريق الأول.',
    fullText: [
      'بدأ علي مثنى حسن مسيرته في أكاديمية القوة الجوية بين عامي 2020 و2023، قبل أن يلفت أنظار الجهاز الفني للفريق الأول بفضل سرعته الانفجارية وذكائه التموضعي.',
      'ومنذ ظهوره الأول في موسم 2023-2024، نجح في تحويل موهبته إلى أرقام ملموسة، ليصبح أحد أعمدة التشكيلة الأساسية للصقور.',
    ],
  },
  {
    id: 'n5',
    title: 'استدعاء علي مثنى حسن لقائمة أسود الرافدين استعداداً للتصفيات القارية',
    source: 'الاتحاد العراقي لكرة القدم',
    date: '18 نوفمبر 2024',
    readTime: '2 دقيقة',
    category: 'المنتخب العراقي',
    summary: 'الانضمام الرسمي للمهاجم الشاب إلى صفوف المنتخب الوطني الأول بعد تألقه اللافت مع منتخبات الفئات العمرية.',
    fullText: [
      'أصدر الاتحاد العراقي لكرة القدم القائمة الرسمية المستدعاة لمعسكر أسود الرافدين، وشهدت تواجد المهاجم الشاب علي مثنى حسن مرتدياً القميص رقم 4.',
      'ويمتلك علي سجلاً دولياً واعداً بتسجيله 4 أهداف وصناعة هدفين خلال أول 10 مباريات دولية له مع المنتخب الوطني.',
    ],
  },
];

export const IRAQ_NT_TEAMMATES = [
  'أيمن حسين',
  'إبراهيم بايش',
  'زيدان إقبال',
  'أمير العماري',
  'ميرخاس دوسكي',
  'جلال حسن',
  'حسين علي',
  'يوسف أمين',
  'علي جاسم',
  'ريبين سولاقا',
  'أكرم هاشم',
  'أحمد باسل',
  'منتظر ماجد',
  'محمد قاسم',
];

export const SEARCH_ENTITIES = [
  { id: 'overview', title: 'علي مثنى حسن', subtitle: 'مهاجم · نادي القوة الجوية · #4', sectionId: 'hero-section' },
  { id: 'stats', title: 'إحصائيات 2024/2025', subtitle: '18 مباراة · 11 هدفاً · 7 تمريرات حاسمة', sectionId: 'stats-section' },
  { id: 'matches', title: 'سجل المباريات والتقييمات', subtitle: 'مباريات القوة الجوية ومنتخب العراق', sectionId: 'matches-section' },
  { id: 'career', title: 'المسيرة الاحترافية والشباب', subtitle: 'القوة الجوية (2020–الآن) · العراق (2024–الآن)', sectionId: 'career-section' },
  { id: 'trophies', title: 'الألقاب والجوائز الفردية', subtitle: 'أفضل لاعب شاب 2024-2025 · الدوري · الكأس', sectionId: 'trophies-section' },
  { id: 'traits', title: 'أسلوب اللعب والسمات الفنية', subtitle: 'السرعة الانفجارية · الذكاء التموضعي · الإنهاء', sectionId: 'traits-section' },
  { id: 'news', title: 'الأخبار والتقارير الصحفية', subtitle: 'واع · الصباح الرياضي · AFC · دوري نجوم العراق', sectionId: 'news-section' },
];
