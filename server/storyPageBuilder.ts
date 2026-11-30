import type { SeedQuestion, SeedStory } from './seedData.ts';

export interface StorySceneMeta {
  stage: 1 | 2 | 3 | 4 | 5 | 6;
  motif: string;
  timeOfDay: 'morning' | 'noon' | 'afternoon' | 'golden' | 'dusk' | 'starlight';
  mood: string;
  protagonistColor: string;
  companionType: 'rabbit' | 'sparrow' | 'squirrel' | 'owl' | 'butterfly' | 'friend';
  propType:
    | 'key'
    | 'book'
    | 'lantern'
    | 'compass'
    | 'palette'
    | 'plant'
    | 'bridge'
    | 'boat'
    | 'stars';
  accentColor: string;
}

export interface BookPageSeed {
  pageNumber: number;
  textEn: string;
  textAr: string;
  scenePrompt: string;
  imageUrl: string | null;
  sceneMeta: StorySceneMeta;
}

export interface RichBookStory extends SeedStory {
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  moralEn: string;
  moralAr: string;
  coverImageUrl: string | null;
  characterGuide: string;
  pages: BookPageSeed[];
}

export const GOLDEN_KEY_COVER = '/src/assets/images/golden_key_cover_1795692021597.jpg';
export const GOLDEN_KEY_PAGES = [
  '/src/assets/images/golden_key_page1_1795692022880.jpg',
  '/src/assets/images/golden_key_page2_1795692022568.jpg',
  '/src/assets/images/golden_key_page3_1795692023730.jpg',
  '/src/assets/images/golden_key_page4_1795692024027.jpg',
  '/src/assets/images/golden_key_page5_1795692024943.jpg',
  '/src/assets/images/golden_key_page6_1795692025306.jpg',
] as const;

export const FEATURED_COVERS = {
  compass: '/src/assets/images/cover_starlight_compass_1795692025764.jpg',
  garden: '/src/assets/images/cover_mountain_garden_1795692025988.jpg',
  cove: '/src/assets/images/cover_blue_cove_1795692026706.jpg',
  owl: '/src/assets/images/cover_clockwork_owl_1795692027648.jpg',
} as const;

const GOLDEN_KEY_PAGES_DATA: BookPageSeed[] = [
  {
    pageNumber: 1,
    textEn:
      'A little boy named Kareem found a golden key under a big cedar tree while a small white rabbit watched him.',
    textAr:
      'وَجَدَ الفتى الصغيرُ كَريمٌ مفتاحاً ذهبياً لامعاً تحتَ شجرةِ أَرْزٍ كبيرةٍ بينما كانَ أَرْنَبٌ أبيضُ صغيرٌ يراقبُهُ.',
    scenePrompt:
      'Kareem in a crimson knit sweater with white collar and navy shorts discovers a shining golden key beneath the mossy roots of a grand cedar tree while a cream-white rabbit with a sky-blue ribbon watches curiously.',
    imageUrl: GOLDEN_KEY_PAGES[0],
    sceneMeta: {
      stage: 1,
      motif: 'cedar',
      timeOfDay: 'morning',
      mood: 'curious',
      protagonistColor: '#8B1E24',
      companionType: 'rabbit',
      propType: 'key',
      accentColor: '#D97706',
    },
  },
  {
    pageNumber: 2,
    textEn:
      'Curious and excited, Kareem held up the golden key while the friendly rabbit hopped beside him along the sunny path.',
    textAr:
      'بفضولٍ وحماسٍ، رَفَعَ كَريمُ المفتاحَ الذهبيَّ بينما قَفَزَ الأَرْنَبُ اللطيفُ بجانبهِ على مَمَرِّ الغابةِ المُشْمِسِ.',
    scenePrompt:
      'Kareem holds the glowing golden key carefully in his hand as he walks down a sun-dappled forest path with the white rabbit hopping happily beside him.',
    imageUrl: GOLDEN_KEY_PAGES[1],
    sceneMeta: {
      stage: 2,
      motif: 'cedar',
      timeOfDay: 'noon',
      mood: 'adventurous',
      protagonistColor: '#8B1E24',
      companionType: 'rabbit',
      propType: 'key',
      accentColor: '#D97706',
    },
  },
  {
    pageNumber: 3,
    textEn:
      'Between glowing bluebells and mossy roots, they discovered a tiny wooden door carved inside an ancient oak tree.',
    textAr:
      'بينَ أزهارِ الجَرَسِ الزرقاءِ والجذورِ الخضراءِ، اكتشفا باباً خشبياً صغيراً محفوراً داخلَ شجرةِ بلوطٍ عتيقةٍ.',
    scenePrompt:
      'Kareem and the white rabbit crouch in wonder before a miniature round wooden door with a brass keyhole nestled in the trunk of an ancient oak surrounded by bluebell flowers.',
    imageUrl: GOLDEN_KEY_PAGES[2],
    sceneMeta: {
      stage: 3,
      motif: 'garden',
      timeOfDay: 'afternoon',
      mood: 'wonder',
      protagonistColor: '#8B1E24',
      companionType: 'rabbit',
      propType: 'key',
      accentColor: '#2B5D8F',
    },
  },
  {
    pageNumber: 4,
    textEn:
      'Kareem knelt on the soft grass and gently turned the golden key in the brass lock while the rabbit leaned close.',
    textAr:
      'رَكَعَ كَريمُ على العُشْبِ الناعمِ وأدارَ المفتاحَ الذهبيَّ برِفْقٍ في القُفْلِ النحاسيِّ بينما اقتربَ الأَرْنَبُ لِيُشاهدَ.',
    scenePrompt:
      'Kareem kneels on lush grass inserting and turning the golden key in the brass keyhole of the tiny oak door as sparkles shimmer and the rabbit watches closely.',
    imageUrl: GOLDEN_KEY_PAGES[3],
    sceneMeta: {
      stage: 4,
      motif: 'lantern',
      timeOfDay: 'golden',
      mood: 'focused',
      protagonistColor: '#8B1E24',
      companionType: 'rabbit',
      propType: 'key',
      accentColor: '#D97706',
    },
  },
  {
    pageNumber: 5,
    textEn:
      'The tiny door swung open to reveal a warm treehouse library where a wise little owl waited beside glowing storybooks.',
    textAr:
      'انفَتَحَ البابُ الصغيرُ ليَكْشِفَ عن مَكْتَبَةٍ دافئةٍ داخلَ الشجرةِ، حيثُ انتظرَتْ بومةٌ حكيمةٌ بِجوارِ كُتُبٍ مُتلألئةٍ.',
    scenePrompt:
      'Inside the warm lantern-lit treehouse library, shelves curve into the wood and a friendly little owl in round spectacles welcomes Kareem and his white rabbit.',
    imageUrl: GOLDEN_KEY_PAGES[4],
    sceneMeta: {
      stage: 5,
      motif: 'book',
      timeOfDay: 'dusk',
      mood: 'magical',
      protagonistColor: '#8B1E24',
      companionType: 'owl',
      propType: 'book',
      accentColor: '#137347',
    },
  },
  {
    pageNumber: 6,
    textEn:
      'Under warm golden lanterns, Kareem sat beside his rabbit friend and read stories aloud while the owl listened happily.',
    textAr:
      'تحتَ الفوانيسِ الذهبيةِ الدافئةِ، جَلَسَ كَريمُ بجانبِ صديقِهِ الأَرْنَبِ وقرأَ القصصَ بصوتٍ عالٍ بينما استمعَتِ البومةُ بسعادةٍ.',
    scenePrompt:
      'Seated comfortably in the cozy treehouse library beneath glowing amber lanterns, Kareem reads an open storybook aloud with the rabbit beside him and the owl listening happily.',
    imageUrl: GOLDEN_KEY_PAGES[5],
    sceneMeta: {
      stage: 6,
      motif: 'lantern',
      timeOfDay: 'starlight',
      mood: 'joyful',
      protagonistColor: '#8B1E24',
      companionType: 'rabbit',
      propType: 'book',
      accentColor: '#D97706',
    },
  },
];

const GOLDEN_KEY_CHARACTER_GUIDE =
  'Kareem (8-year-old boy with curly dark brown hair, crimson knit sweater over crisp white collar, navy trousers, brown boots) and his small cream-white rabbit wearing a sky-blue ribbon.';

export const FLAGSHIP_GOLDEN_KEY_EN: RichBookStory = {
  title: 'The Golden Key & The Cedar Rabbit',
  titleEn: 'The Golden Key & The Cedar Rabbit',
  titleAr: 'المفتاح الذهبي والأرنب الصغير',
  language: 'en',
  grade: 1,
  theme: 'Curiosity & Reading Wonder',
  readingMinutes: 3,
  summary:
    'Kareem and a gentle white rabbit follow a golden key to a hidden treehouse library full of stories.',
  summaryEn:
    'Kareem and a gentle white rabbit follow a golden key to a hidden treehouse library full of stories.',
  summaryAr:
    'يتبع كريم وأرنب أبيض لطيف مفتاحاً ذهبياً يقودهما إلى مكتبة خفية دافئة داخل شجرة قديمة.',
  moral: 'Curiosity and patience unlock worlds of stories waiting to be shared.',
  moralEn: 'Curiosity and patience unlock worlds of stories waiting to be shared.',
  moralAr: 'الفضول الجميل والصبر يفتحان لنا أبواباً من المعرفة والقصص التي نشاركها مع الأصدقاء.',
  coverMotif: 'cedar',
  coverImageUrl: GOLDEN_KEY_COVER,
  characterGuide: GOLDEN_KEY_CHARACTER_GUIDE,
  paragraphs: GOLDEN_KEY_PAGES_DATA.map((p) => p.textEn),
  pages: GOLDEN_KEY_PAGES_DATA,
  questions: [
    {
      prompt: 'Where did Kareem find the shiny golden key?',
      options: [
        'Under a big cedar tree',
        'Inside his school desk',
        'Beside a sandy beach',
        'On top of a stone wall',
      ],
      correctIndex: 0,
      explanation: 'On Page 1, Kareem found the golden key under a big cedar tree.',
    },
    {
      prompt: 'Which animal watched Kareem and walked beside him?',
      options: [
        'A green frog',
        'A small white rabbit',
        'A brown puppy',
        'A red fox',
      ],
      correctIndex: 1,
      explanation: 'A small white rabbit watched Kareem and hopped beside him along the path.',
    },
    {
      prompt: 'What did Kareem and the rabbit discover behind the tiny wooden door?',
      options: [
        'An empty wooden box',
        'A noisy train station',
        'A cozy glowing library with a wise little owl',
        'A basket of cold snow',
      ],
      correctIndex: 2,
      explanation:
        'Opening the tiny door revealed a warm treehouse library where a wise little owl waited.',
    },
    {
      prompt: 'What did Kareem do under the golden lanterns at the end of the story?',
      options: [
        'He fell asleep on the grass',
        'He hid the key in the soil',
        'He ran back out into the rain',
        'He read stories aloud with his rabbit friend and the owl',
      ],
      correctIndex: 3,
      explanation:
        'Kareem sat beside his rabbit friend and read stories aloud while the owl listened happily.',
    },
  ],
};

export const FLAGSHIP_GOLDEN_KEY_AR: RichBookStory = {
  ...FLAGSHIP_GOLDEN_KEY_EN,
  title: 'المفتاح الذهبي والأرنب الصغير',
  language: 'ar',
  theme: 'الفضول وحبّ القراءة',
  summary:
    'يتبع كريم وأرنب أبيض لطيف مفتاحاً ذهبياً يقودهما إلى مكتبة خفية دافئة داخل شجرة قديمة.',
  moral: 'الفضول الجميل والصبر يفتحان لنا أبواباً من المعرفة والقصص التي نشاركها مع الأصدقاء.',
  paragraphs: GOLDEN_KEY_PAGES_DATA.map((p) => p.textAr),
  questions: [
    {
      prompt: 'أين وَجَدَ كَريمُ المفتاحَ الذهبيَّ اللامعَ؟',
      options: [
        'تحتَ شجرةِ أَرْزٍ كبيرةٍ',
        'داخلَ حقيبتهِ المدرسيةِ',
        'فوقَ سطحِ المنزلِ',
        'على شاطئِ البحرِ',
      ],
      correctIndex: 0,
      explanation: 'وجدَ كريمٌ المفتاحَ الذهبيَّ تحتَ شجرةِ أرزٍ كبيرةٍ.',
    },
    {
      prompt: 'أيُّ حيوانٍ صغيرٍ كانَ يراقبُ كَريماً ورافقَهُ في الطريقِ؟',
      options: ['قطّةٌ سوداءُ', 'أرنبٌ أبيضُ صغيرٌ', 'سلحفاةٌ بطيئةٌ', 'عصفورٌ أزرقُ'],
      correctIndex: 1,
      explanation: 'رافقَ كَريماً أرنبٌ أبيضُ صغيرٌ لطيفٌ يرتدي شريطاً أزرقَ.',
    },
    {
      prompt: 'ماذا اكتشفَ الصديقانِ خلفَ البابِ الخشبيِّ الصغيرِ؟',
      options: [
        'مغارةً مظلمةً باردةً',
        'صندوقاً فارغاً',
        'مكتبةً دافئةً مضيئةً مع بومةٍ حكيمةٍ',
        'ملعباً رملياً',
      ],
      correctIndex: 2,
      explanation: 'انفتحَ البابُ عن مكتبةٍ دافئةٍ داخلَ الشجرةِ فيها بومةٌ حكيمةٌ وكتبٌ جميلةٌ.',
    },
    {
      prompt: 'ماذا فعلَ كَريمٌ تحتَ الفوانيسِ الذهبيةِ في نهايةِ القصةِ؟',
      options: [
        'تركَ الكتبَ وغادرَ سريعاً',
        'قرأَ القصصَ بصوتٍ عالٍ مع الأرنبِ والبومةِ',
        'أغلقَ البابَ ولم يَدخلْ',
        'زرعَ أزهاراً جديدةً فقط',
      ],
      correctIndex: 1,
      explanation: 'جلسَ كريمٌ بجانبِ صديقهِ الأرنبِ وقرأَ القصصَ بينما استمعَتِ البومةُ بسعادةٍ.',
    },
  ],
};

const TIME_PHASES: Array<StorySceneMeta['timeOfDay']> = [
  'morning',
  'noon',
  'afternoon',
  'golden',
  'dusk',
  'starlight',
];

const MOODS = ['peaceful', 'curious', 'challenged', 'determined', 'hopeful', 'celebratory'];

const PROTAGONIST_COLORS = ['#8B1E24', '#2B5D8F', '#137347', '#6D28D9', '#B45309', '#0F766E'];

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function pickCoverImageForStory(
  motif: string,
  grade: number,
  title: string,
  indexHint = 0
): string | null {
  if (title === FLAGSHIP_GOLDEN_KEY_EN.title || title === FLAGSHIP_GOLDEN_KEY_AR.title) {
    return GOLDEN_KEY_COVER;
  }
  const h = hashString(`${motif}:${grade}:${title}`) + indexHint;
  if (motif === 'compass' || motif === 'stars' || motif === 'bridge') {
    return h % 2 === 0 ? FEATURED_COVERS.compass : FEATURED_COVERS.cove;
  }
  if (motif === 'garden' || motif === 'cedar' || motif === 'sparrow') {
    return h % 2 === 0 ? FEATURED_COVERS.garden : GOLDEN_KEY_COVER;
  }
  if (motif === 'lantern' || motif === 'book' || motif === 'architecture' || motif === 'palette') {
    return h % 2 === 0 ? FEATURED_COVERS.owl : FEATURED_COVERS.compass;
  }
  const pool = [
    FEATURED_COVERS.compass,
    FEATURED_COVERS.garden,
    FEATURED_COVERS.cove,
    FEATURED_COVERS.owl,
  ];
  return pool[h % pool.length];
}

function inferPropFromMotif(motif: string): StorySceneMeta['propType'] {
  switch (motif) {
    case 'compass':
      return 'compass';
    case 'lantern':
      return 'lantern';
    case 'palette':
      return 'palette';
    case 'garden':
    case 'cedar':
      return 'plant';
    case 'bridge':
      return 'bridge';
    case 'stars':
      return 'stars';
    case 'sparrow':
      return 'boat';
    default:
      return 'book';
  }
}

function inferCompanionFromMotif(motif: string): StorySceneMeta['companionType'] {
  switch (motif) {
    case 'sparrow':
      return 'sparrow';
    case 'garden':
      return 'butterfly';
    case 'cedar':
      return 'rabbit';
    case 'stars':
    case 'lantern':
      return 'owl';
    case 'compass':
      return 'squirrel';
    default:
      return 'friend';
  }
}

export function splitIntoSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?؟])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Ensures any story (even legacy 4-paragraph entries) produces exactly 6 sequential bilingual pages
 * with distinct progressive scene metadata.
 */
export function buildSixPagesFromStoryData(input: {
  title: string;
  titleEn?: string;
  titleAr?: string;
  language: 'en' | 'ar';
  grade: number;
  theme: string;
  summary: string;
  moral: string;
  coverMotif: string;
  paragraphs: string[];
}): BookPageSeed[] {
  if (
    input.title === FLAGSHIP_GOLDEN_KEY_EN.title ||
    input.title === FLAGSHIP_GOLDEN_KEY_AR.title
  ) {
    return GOLDEN_KEY_PAGES_DATA;
  }

  const h = hashString(`${input.title}:${input.grade}`);
  const protagonistColor = PROTAGONIST_COLORS[h % PROTAGONIST_COLORS.length];
  const companionType = inferCompanionFromMotif(input.coverMotif);
  const propType = inferPropFromMotif(input.coverMotif);

  // Collect individual sentences from paragraphs so 4 paragraphs cleanly expand into 6 distinct pages
  const allSentences = input.paragraphs.flatMap((p) => splitIntoSentences(p));
  const primaryChunks: string[] = [];

  if (allSentences.length >= 6) {
    const perPage = Math.ceil(allSentences.length / 6);
    for (let i = 0; i < 6; i++) {
      const slice = allSentences.slice(i * perPage, (i + 1) * perPage);
      primaryChunks.push(slice.join(' ') || allSentences[allSentences.length - 1]);
    }
  } else {
    const baseParas = input.paragraphs.length > 0 ? input.paragraphs : [input.summary, input.moral];
    while (baseParas.length < 6) {
      if (baseParas.length === 4) {
        baseParas.push(
          input.language === 'ar'
            ? `ومع استمرارِ المحاولةِ والتعاونِ، بدأتْ ملامحُ النجاحِ تظهرُ بوضوحٍ.`
            : `Step by step, careful teamwork and steady patience began to turn the plan into success.`
        );
      } else {
        baseParas.push(
          input.language === 'ar'
            ? `وفي ختامِ القصةِ، تعلّمَ الجميعُ أنّ ${input.moral}`
            : `At the end of the day, everyone remembered an important lesson: ${input.moral}`
        );
      }
    }
    for (let i = 0; i < 6; i++) {
      primaryChunks.push(baseParas[i]);
    }
  }

  const fallbackEnPages = [
    `Chapter 1 of "${input.titleEn || input.title}": Our story opens in a peaceful setting for Grade ${input.grade} readers.`,
    `Soon a gentle discovery sparks curiosity around ${input.theme}.`,
    `An unexpected challenge tests patience and encourages creative thinking.`,
    `Working thoughtfully together, the friends test a careful solution step by step.`,
    `Encouragement and focus bring steady progress when it matters most.`,
    `With bright smiles, the story concludes: ${input.moral}`,
  ];

  const fallbackArPages = [
    `في بدايةِ قصةِ «${input.titleAr || input.title}»، تنطلقُ الأحداثُ في أجواءٍ هادئةٍ ومُلهِمةٍ لطلبةِ الصفِّ ${input.grade}.`,
    `وسرعانَ ما يظهرُ شغفٌ جميلٌ بالاكتشافِ حولَ موضوعِ ${input.theme}.`,
    `تظهرُ عقبةٌ غيرُ متوقعةٍ تدعو إلى التفكيرِ الهادئِ والتعاونِ الصادقِ.`,
    `يتعاونُ الأصدقاءُ خطوةً بخطوةٍ لتجربةِ حلٍّ عمليٍّ ومُتقنٍ.`,
    `ومعَ المثابرةِ والتركيزِ، تبدأُ ثمارُ العملِ الجماعيِّ بالظهورِ بوضوحٍ.`,
    `وتُختتمُ الحكايةُ بفرحةِ الإنجازِ والعِبرةِ الجميلةِ: ${input.moral}`,
  ];

  return Array.from({ length: 6 }, (_, idx) => {
    const pageNumber = idx + 1;
    const stage = pageNumber as 1 | 2 | 3 | 4 | 5 | 6;
    const textEn = input.language === 'en' ? primaryChunks[idx] : fallbackEnPages[idx];
    const textAr = input.language === 'ar' ? primaryChunks[idx] : fallbackArPages[idx];

    return {
      pageNumber,
      textEn,
      textAr,
      scenePrompt: `Illustrated children's storybook scene (Page ${pageNumber}/6, ${TIME_PHASES[idx]} lighting) for "${input.title}": ${textEn}`,
      imageUrl: null,
      sceneMeta: {
        stage,
        motif: input.coverMotif,
        timeOfDay: TIME_PHASES[idx],
        mood: MOODS[idx],
        protagonistColor,
        companionType,
        propType,
        accentColor: protagonistColor,
      },
    };
  });
}

export function enrichSeedStory(story: SeedStory, indexHint = 0): RichBookStory {
  if (story.title === FLAGSHIP_GOLDEN_KEY_EN.title) {
    return FLAGSHIP_GOLDEN_KEY_EN;
  }
  if (story.title === FLAGSHIP_GOLDEN_KEY_AR.title) {
    return FLAGSHIP_GOLDEN_KEY_AR;
  }

  const titleEn =
    story.language === 'en'
      ? story.title
      : `${story.theme} — Grade ${story.grade} Story`;
  const titleAr =
    story.language === 'ar'
      ? story.title
      : `${story.title} (الصف ${story.grade})`;

  const summaryEn =
    story.language === 'en'
      ? story.summary
      : `An illustrated Grade ${story.grade} Arabic story exploring ${story.theme}.`;
  const summaryAr =
    story.language === 'ar'
      ? story.summary
      : `قصةٌ مصوّرةٌ للصفِّ ${story.grade} باللغةِ الإنجليزيةِ تدورُ حولَ ${story.theme}.`;

  const moralEn =
    story.language === 'en'
      ? story.moral
      : 'Patience, kindness, and curiosity help us overcome challenges together.';
  const moralAr =
    story.language === 'ar'
      ? story.moral
      : 'الصبرُ والتعاونُ وحُبُّ التعلّمِ تُساعدُنا على تخطّي الصعابِ معاً.';

  const pages = buildSixPagesFromStoryData({
    title: story.title,
    titleEn,
    titleAr,
    language: story.language,
    grade: story.grade,
    theme: story.theme,
    summary: story.summary,
    moral: story.moral,
    coverMotif: story.coverMotif,
    paragraphs: story.paragraphs,
  });

  return {
    ...story,
    titleEn,
    titleAr,
    summaryEn,
    summaryAr,
    moralEn,
    moralAr,
    coverImageUrl: pickCoverImageForStory(story.coverMotif, story.grade, story.title, indexHint),
    characterGuide: `Friendly LIC Adam Academy student protagonist in ${story.theme} setting with consistent outfit and ${story.coverMotif} motif.`,
    pages,
  };
}
