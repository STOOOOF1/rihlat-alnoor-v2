// ─────────────────────────────────────────────────────────────────────────────
// حزمة المادة (Subject Pack) — هوية اللعبة في مكان واحد.
//
// المحرك (الجزيرة، الحركة، الطيران بالحمامة، الواجهة، أنماط اللعب) ثابت،
// وكل مادة جديدة تغيّر هذا الملف + src/game/content.js + ملفات المراحل فقط.
// القيم الحالية هي هوية «رحلة النور» كما هي، دون أي تغيير في السلوك.
// راجع docs/TEMPLATE.md لخطوات صناعة مادة جديدة.
// ─────────────────────────────────────────────────────────────────────────────
export const PACK = {
  id: 'noor',
  title: 'رحلة النور',
  subtitle: 'أركان الإسلام وأركان الإيمان',
  menuTop: 'بسم الله الرحمن الرحيم',
  menuSubtitle: 'مغامرة ثلاثية الأبعاد لتعلّم أركان الإسلام وأركان الإيمان',
  islandName: 'جزيرة الأركان',
  plazaName: 'ساحة الأركان',
  companionName: 'سِراج',
  companionHelp: 'اتبع الفانوس «سِراج» والسهم الذهبي إلى عمود النور، ثم ابدأ التحدّي.',
  heroName: 'بطل النور',
  saveKey: 'rihlat-alnoor-v1',
  progressUnit: 'أركان',
  // مجموعتا التقدّم في الواجهة والساحة: الأولى أعمدة، والثانية مصابيح.
  progressGroups: [
    { kind: 'islam', label: 'الإسلام', heading: 'أركان الإسلام الخمسة' },
    { kind: 'iman', label: 'الإيمان', heading: 'أركان الإيمان الستة' },
  ],
  plaza: {
    columnNames: ['الشهادتان', 'الصلاة', 'الزكاة', 'الصوم', 'الحج'],
    lanternNames: ['الإيمان بالله', 'الملائكة', 'الكتب', 'الرسل', 'اليوم الآخر', 'القدر'],
    steles: [
      'أركان الإسلام خمسة\n«بُنِيَ الإسلامُ على خمس»',
      'أركان الإيمان ستة\nنتعلّمها في حديقة الإيمان',
    ],
  },
  certificate: {
    title: 'شهادة إتمام رحلة النور',
    body: 'قد أتمّ بنجاحٍ تعلُّم <b>أركان الإسلام الخمسة</b> و<b>أركان الإيمان الستة</b>',
    closing: 'نسأل الله أن ينفعه بما تعلّم، وأن يجعله من عباده الصالحين.',
  },
  features: {
    recite: true, // ركن التسميع بالميكروفون (خاص بهذه المادة)
    landmarks: ['monument', 'peak', 'mosque', 'market', 'oasis', 'garden', 'hajj', 'signs'],
  },
  palette: {
    // ألوان المباني والمعالم (structures)
    structures: {
      GOLD: 0xe2b04a, CREAM: 0xf3ead6, CREAM2: 0xe6d8ba, STONE: 0xd9cdb4, STONE2: 0xc4b698, TEAL: 0x24a39a,
      WARM: 0xffcf7a, WHITE: 0xf4f1e8, WOOD: 0x8a5a33, DARK: 0x3a2f2a, RED: 0xc9553d, BLUE: 0x2f6fb5, GREEN: 0x3f9a4a,
    },
    stageColors: [0xffd45a, 0x8fd3ff, 0x7fe0a0, 0xffa25c, 0xc9a0ff, 0xff8fb8],
    terrain: {
      sandWet: 0xb9a57a, sand: 0xecd9a6, grassA: 0x9ed268, grassB: 0x31926a,
      dune: 0xe7c88e, rock: 0x99796a, rockHigh: 0xd9bba4, path: 0xd9bf8c,
    },
  },
  vegetation: {
    densityMul: 1,
    flowerPalette: [0xff6fa3, 0xffd34d, 0xffffff, 0xc58bff, 0xff8a5c, 0x7fd1ff],
    plazaFlowers: [0xff6693, 0xffbc45, 0xfffbdb, 0xd984ff],
    grassDark: 0x4f9f42,
    grassLight: 0xb4e56e,
    leafHue: [0.18, 0.4], // مجال تدرّج ألوان أوراق الشجر (HSL)
  },
  character: {
    boyCloth: 0xf2eee2, boyHead: 0xffffff,
    girlCloth: 0xb884d6, girlHead: 0xfdf3ff,
    shoe: 0x6b4a2f, trim: 0xd9a93a,
    doveNeck: 0x35a79b, doveRing: 0xd9a93a,
  },
  ui: {
    // متغيرات CSS في style.css (--gold هو لون التمييز الرئيس)
    vars: {
      '--gold': '#e9b949', '--gold2': '#fff1c1', '--navy': '#0b1b3a',
      '--navy2': '#132b57', '--teal': '#19a59b', '--txt': '#fff8e7',
    },
  },
};
