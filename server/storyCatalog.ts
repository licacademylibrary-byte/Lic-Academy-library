import { SEED_STORIES, type SeedQuestion, type SeedStory } from './seedData.ts';
import {
  FLAGSHIP_GOLDEN_KEY_AR,
  FLAGSHIP_GOLDEN_KEY_EN,
  enrichSeedStory,
  type RichBookStory,
} from './storyPageBuilder.ts';

interface EnglishScenario {
  title: string;
  theme: string;
  motif: string;
  protagonist: string;
  companion: string;
  setting: string;
  object: string;
  problem: string;
  action: string;
  resolution: string;
  moral: string;
  distractorObjects: [string, string, string];
  distractorSettings: [string, string, string];
  distractorActions: [string, string, string];
}

interface ArabicScenario {
  title: string;
  theme: string;
  motif: string;
  protagonist: string;
  companion: string;
  setting: string;
  object: string;
  problem: string;
  action: string;
  resolution: string;
  moral: string;
  distractorObjects: [string, string, string];
  distractorSettings: [string, string, string];
  distractorActions: [string, string, string];
}

const EN_CHARACTERS = [
  'Sami', 'Lina', 'Karim', 'Nour', 'Tarek', 'Maya', 'Ziad', 'Hana',
  'Rami', 'Salma', 'Youssef', 'Dina', 'Fadi', 'Yasmin', 'Adam', 'Farah',
  'Jad', 'Rana', 'Nabil', 'Tala', 'Omar', 'Leila', 'Wael', 'Mariam',
];

const EN_COMPANIONS = [
  'his sister Jana', 'her cousin Mira', 'his grandfather', 'her art teacher Ms. Rima',
  'his classmate Hadi', 'her neighbor Auntie Samira', 'the school librarian Mr. Fares',
  'his science partner Mazen', 'her music coach', 'his younger brother Zayd',
  'her friend Celine', 'the garden caretaker Uncle Elias',
];

const EN_SETTINGS: Array<{ place: string; motif: string }> = [
  { place: 'the sunlit school courtyard', motif: 'garden' },
  { place: 'the cedar hillside trail', motif: 'cedar' },
  { place: 'the quiet village library', motif: 'book' },
  { place: 'the coastal harbor pier', motif: 'compass' },
  { place: 'the ceramic workshop on Olive Street', motif: 'lantern' },
  { place: 'the rooftop science terrace', motif: 'stars' },
  { place: 'the old stone bridge by the stream', motif: 'bridge' },
  { place: 'the bright art studio', motif: 'palette' },
  { place: 'the community botanical greenhouse', motif: 'garden' },
  { place: 'the neighborhood reading pavilion', motif: 'architecture' },
  { place: 'the pine-shaded valley path', motif: 'sparrow' },
  { place: 'the academy music room', motif: 'book' },
];

const EN_TOPICS_BY_BAND: Record<
  1 | 2 | 3,
  Array<{
    titlePattern: (c: string, obj: string) => string;
    theme: string;
    object: string;
    problem: string;
    action: string;
    resolution: string;
    moral: string;
    distractorObjects: [string, string, string];
    distractorActions: [string, string, string];
  }>
> = {
  // Grades 1-3
  1: [
    {
      titlePattern: (c) => `${c} and the Painted Birdhouse`,
      theme: 'Kindness & Care',
      object: 'a small cedar birdhouse',
      problem: 'a spring breeze knocked the birdhouse loose before the sparrows arrived',
      action: 'measured twine carefully and tied the birdhouse snugly to a sturdy branch',
      resolution: 'two tiny songbirds moved in the very next morning and sang above the yard',
      moral: 'Gentle care makes the world safer for smaller creatures.',
      distractorObjects: ['a red bicycle bell', 'a silver spoon', 'a wool scarf'],
      distractorActions: ['hid the box indoors', 'painted the fence blue', 'bought a plastic cage'],
    },
    {
      titlePattern: (c) => `${c}'s Lost Library Bookmark`,
      theme: 'Responsibility',
      object: 'an embroidered ribbon bookmark',
      problem: 'the bookmark slipped out of a borrowed storybook on the walk home',
      action: 'retraced every step along the sidewalk and checked the classroom reading rug',
      resolution: 'found the ribbon tucked neatly beside the bookshelf and returned the book early',
      moral: 'Retracing our steps calmly helps us take care of borrowed treasures.',
      distractorObjects: ['a brass key', 'a green umbrella', 'a tin whistle'],
      distractorActions: ['forgot about the book', 'drew in the margins', 'blamed a classmate'],
    },
    {
      titlePattern: (c) => `The Rainy Day Paper Boats`,
      theme: 'Creativity & Sharing',
      object: 'folded origami boats',
      problem: 'heavy rain canceled outdoor play and everyone felt restless',
      action: 'taught the whole table how to fold crisp paper boats from recycled sheets',
      resolution: 'raced the colorful fleet across a shallow courtyard puddle until the sun returned',
      moral: 'Creative ideas can turn a rainy wait into shared joy.',
      distractorObjects: ['wooden kites', 'clay marbles', 'chalk sticks'],
      distractorActions: ['waited silently by the window', 'stacked empty chairs', 'went to sleep early'],
    },
    {
      titlePattern: (c) => `The Mint Plant on the Sill`,
      theme: 'Patience',
      object: 'a terracotta mint pot',
      problem: 'the young leaves drooped after sitting too far from morning light',
      action: 'moved the pot to the sunny east window and watered it gently each afternoon',
      resolution: 'within a week, fresh green shoots perked up and filled the room with scent',
      moral: 'Steady daily care helps living things grow strong.',
      distractorObjects: ['a glass marble jar', 'a paper lantern', 'a copper compass'],
      distractorActions: ['poured icy juice on the soil', 'locked it in a closet', 'pulled out the roots'],
    },
    {
      titlePattern: (c) => `A Surprise Basket of Figs`,
      theme: 'Generosity',
      object: 'a woven basket of sweet figs',
      problem: 'there were far more ripe figs on the tree than one family could finish',
      action: 'packed small paper bags of figs and delivered them to three elderly neighbors',
      resolution: 'the neighbors shared warm stories and homemade lemon biscuits in return',
      moral: 'Sharing abundance builds lasting warmth across a neighborhood.',
      distractorObjects: ['a crate of walnuts', 'a bundle of pencils', 'a jar of pebbles'],
      distractorActions: ['left the fruit to spoil', 'hid the basket under the stairs', 'sold them at night'],
    },
    {
      titlePattern: (c) => `The Chalk Hopscotch Map`,
      theme: 'Friendship & Inclusion',
      object: 'pastel sidewalk chalk',
      problem: 'a new student stood quietly by the wall unsure how to join the game',
      action: 'invited the new classmate to draw an extra lane of numbered stars together',
      resolution: 'everyone laughed and played side by side until the afternoon bell rang',
      moral: 'Making room for someone new turns strangers into friends.',
      distractorObjects: ['jump ropes', 'rubber cones', 'colored stickers'],
      distractorActions: ['ignored the quiet student', 'erased the numbers', 'ran inside early'],
    },
    {
      titlePattern: (c) => `The Missing Button Mystery`,
      theme: 'Observation',
      object: 'a shiny mother-of-pearl button',
      problem: 'the coat button popped off right before the morning school assembly',
      action: 'searched carefully around the coat hooks with a small pocket flashlight',
      resolution: 'spotted the button gleaming beside the umbrella stand and sewed it back safely',
      moral: 'Slow, careful looking solves small mysteries quickly.',
      distractorObjects: ['a silver coin', 'a blue shoelace', 'a wooden ruler'],
      distractorActions: ['threw the coat away', 'wore someone else’s jacket', 'skipped the assembly'],
    },
    {
      titlePattern: (c) => `The Whispering Seashell`,
      theme: 'Wonder & Listening',
      object: 'a spiraled pink seashell',
      problem: 'everyone talked at once during show-and-tell and missed the quiet details',
      action: 'passed the shell around as a listening token so each child could speak calmly',
      resolution: 'the class heard every story clearly and asked thoughtful questions',
      moral: 'Listening respectfully lets every voice be heard.',
      distractorObjects: ['a smooth river stone', 'a brass bell', 'a pine cone'],
      distractorActions: ['shouted louder than the others', 'hid the shell in a bag', 'turned off the lights'],
    },
  ],
  // Grades 4-6
  2: [
    {
      titlePattern: (c) => `${c} and the Solar Oven Experiment`,
      theme: 'Scientific Curiosity',
      object: 'a foil-lined cardboard solar oven',
      problem: 'cloudy morning skies kept the oven from warming up before noon',
      action: 'angled the reflective lid toward the afternoon sun and sealed the clear top flap',
      resolution: 'by two o’clock the thermometer climbed steadily and baked warm apple slices',
      moral: 'Adjusting your setup based on evidence turns setbacks into discovery.',
      distractorObjects: ['a battery lantern', 'a wooden birdhouse', 'a rain barrel'],
      distractorActions: ['gave up after five minutes', 'placed the box in deep shade', 'used an indoor stove'],
    },
    {
      titlePattern: (c) => `The Map of Forgotten Trails`,
      theme: 'Heritage & Stewardship',
      object: 'a hand-drawn village trail map',
      problem: 'overgrown brush had hidden the stone markers along the historic hillside path',
      action: 'cleared fallen branches and painted clean wooden trail signs at each fork',
      resolution: 'families safely walked the scenic ridge again during the weekend nature walk',
      moral: 'Caring for shared paths preserves local history for everyone.',
      distractorObjects: ['an old compass case', 'a brass telescope', 'a leather satchel'],
      distractorActions: ['closed the path permanently', 'burned the old map', 'took a bus instead'],
    },
    {
      titlePattern: (c) => `The Choir's Broken Metronome`,
      theme: 'Teamwork & Rhythm',
      object: 'an antique wooden metronome',
      problem: 'the spring slipped mid-rehearsal just two days before the spring concert',
      action: 'practiced steady clapping cues together while repairing the tiny pendulum latch',
      resolution: 'the choir sang in crisp harmony and earned a warm standing ovation',
      moral: 'When tools falter, steady teamwork keeps everyone in rhythm.',
      distractorObjects: ['a silver flute', 'a music stand', 'a velvet curtain'],
      distractorActions: ['canceled the concert', 'sang at different speeds', 'blamed the pianist'],
    },
    {
      titlePattern: (c) => `Compost Crew at Cedar Yard`,
      theme: 'Environmental Care',
      object: 'a cedar-slat compost bin',
      problem: 'cafeteria fruit peels were being tossed into regular trash bins every day',
      action: 'organized labeled collection buckets and mixed dry leaves into the garden bin',
      resolution: 'by spring, rich dark soil nourished forty new tomato and herb seedlings',
      moral: 'Small daily habits can transform waste into new life.',
      distractorObjects: ['plastic watering cans', 'metal lockers', 'painted benches'],
      distractorActions: ['buried plastic wrappers', 'stopped eating fruit', 'locked the garden gate'],
    },
    {
      titlePattern: (c) => `The Chess Club Tiebreaker`,
      theme: 'Sportsmanship',
      object: 'a carved walnut chessboard',
      problem: 'a tense tournament match ended with a disputed clock tap near the final minute',
      action: 'honestly confirmed that the opponent had pressed the timer in time and replayed cleanly',
      resolution: 'both schools praised the fairness, and the opponents invited them to a friendly workshop',
      moral: 'Integrity during competition matters far more than an easy trophy.',
      distractorObjects: ['a silver stopwatch', 'a stack of certificates', 'a folding table'],
      distractorActions: ['argued loudly with the judge', 'walked out of the hall', 'hid the pieces'],
    },
    {
      titlePattern: (c) => `Letters Across the Sea`,
      theme: 'Empathy & Connection',
      object: 'bilingual pen-pal notebooks',
      problem: 'students felt nervous writing full paragraphs in a second language',
      action: 'paired English and Arabic drafts side by side with cheerful small illustrations',
      resolution: 'every student exchanged confident letters and learned twenty new idioms',
      moral: 'Practicing bravely with friends makes a second language feel welcoming.',
      distractorObjects: ['postage stamps', 'wooden rulers', 'chalk erasers'],
      distractorActions: ['copied single words from a chart', 'left the pages blank', 'spoke only in whispers'],
    },
    {
      titlePattern: (c) => `The Water Filter Challenge`,
      theme: 'Engineering Design',
      object: 'a layered sand-and-gravel filter column',
      problem: 'the first prototype let fine clay cloud the test water in the beaker',
      action: 'added activated charcoal and finer washed sand between clean cloth layers',
      resolution: 'the third test ran remarkably clear and earned top marks for iterative design',
      moral: 'Testing and refining prototypes is the heart of engineering.',
      distractorObjects: ['a glass prism', 'a copper wire coil', 'a paper windmill'],
      distractorActions: ['poured ink into the beaker', 'stopped after the first test', 'threw out the notes'],
    },
    {
      titlePattern: (c) => `The Book Swap Kiosk`,
      theme: 'Community Service',
      object: 'a weatherproof wooden book cabinet',
      problem: 'younger grades lacked enough storybooks for summer vacation reading',
      action: 'collected gently read paperbacks, sorted them by grade, and built a courtyard kiosk',
      resolution: 'over ninety books circulated among neighborhood families before August ended',
      moral: 'Sharing finished books multiplies their value across a community.',
      distractorObjects: ['a metal mailbox', 'a bulletin board', 'a snack cart'],
      distractorActions: ['kept all books in storage', 'charged high rental fees', 'locked the cabinet'],
    },
  ],
  // Grades 7-9
  3: [
    {
      titlePattern: (c) => `${c} and the Acoustic Courtyard`,
      theme: 'Applied Physics & Civic Care',
      object: 'woven acoustic baffle panels',
      problem: 'echoes inside the stone reading hall made group study exhausting for students',
      action: 'measured reverberation times and hung lightweight fabric-wrapped panels along the upper arches',
      resolution: 'noise dropped noticeably, turning the echoing hall into a calm study sanctuary',
      moral: 'Understanding how sound behaves allows thoughtful design to improve daily life.',
      distractorObjects: ['brass chandeliers', 'marble pedestals', 'steel shutters'],
      distractorActions: ['banned speaking in the building', 'removed all wooden desks', 'opened every window during storms'],
    },
    {
      titlePattern: (c) => `The Oral History Archive`,
      theme: 'Cultural Memory',
      object: 'a portable digital voice recorder',
      problem: 'local craftspeople’s stories of traditional stonework and weaving were never written down',
      action: 'recorded careful bilingual interviews and transcribed each story with photographs',
      resolution: 'the school published an accessible digital archive honored by the town council',
      moral: 'Listening deeply to elders preserves wisdom that textbooks rarely capture.',
      distractorObjects: ['a tripod lamp', 'an old typewriter', 'a ledger of receipts'],
      distractorActions: ['summarized rumors from memory', 'erased the recordings', 'kept the notes private'],
    },
    {
      titlePattern: (c) => `The Rainwater Cistern Blueprint`,
      theme: 'Sustainability & Planning',
      object: 'a gravity-fed roof catchment system',
      problem: 'summer dry spells forced the school orchard to rely on costly trucked water',
      action: 'calculated roof area against winter rainfall and mapped filtration into an underground tank',
      resolution: 'the student proposal saved thousands of liters of water across the next dry season',
      moral: 'Careful arithmetic paired with civic initiative solves real resource challenges.',
      distractorObjects: ['a diesel pump', 'plastic sprinklers', 'decorative fountains'],
      distractorActions: ['cut down the orchard trees', 'ignored winter runoff', 'painted the roof black'],
    },
    {
      titlePattern: (c) => `Signal Fires in the Fog`,
      theme: 'Critical Thinking',
      object: 'a maritime semaphore chart',
      problem: 'a sudden sea mist cut off radio reception during the coastal orienteering camp',
      action: 'organized relay flags along visible headlands using clear rhythmic signals',
      resolution: 'all hiking teams navigated safely back to base camp ahead of dusk',
      moral: 'Knowing backup fundamentals keeps teams calm when modern tools fail.',
      distractorObjects: ['a flare gun', 'a broken compass', 'a heavy anchor'],
      distractorActions: ['split the group in darkness', 'waited without signaling', 'ran down the cliffs'],
    },
    {
      titlePattern: (c) => `The Restored Sundial Inscription`,
      theme: 'History & Precision',
      object: 'a carved limestone plaza sundial',
      problem: 'centuries of dust obscured the Arabic and Latin numerals on the courtyard plinth',
      action: 'cleaned the stone gently with soft brushes and verified true solar noon with plumb lines',
      resolution: 'visitors could once again read the seasonal shadow markers accurately',
      moral: 'Respectful restoration honors both historical craft and scientific accuracy.',
      distractorObjects: ['a neon wall clock', 'a brass bell', 'a mosaic tile'],
      distractorActions: ['scrubbed the stone with acid', 'painted over the numerals', 'moved the plinth indoors'],
    },
    {
      titlePattern: (c) => `Debate on the Olive Terrace`,
      theme: 'Civic Discourse',
      object: 'structured debate brief cards',
      problem: 'a heated student discussion over campus screen time split into personal arguments',
      action: 'proposed evidence-based rounds where each side summarized the other’s strongest point first',
      resolution: 'the assembly drafted a balanced policy supported by both students and faculty',
      moral: 'Fair listening transforms polarized arguments into workable consensus.',
      distractorObjects: ['a megaphone', 'a stopwatch', 'a ballot box'],
      distractorActions: ['canceled student assemblies', 'shouted over opposing speakers', 'refused to read data'],
    },
    {
      titlePattern: (c) => `The Microclimate Sensor Grid`,
      theme: 'Data Literacy',
      object: 'three shaded temperature loggers',
      problem: 'planted saplings fared poorly on the south slope despite identical watering schedules',
      action: 'compared soil moisture and afternoon heat readings across shaded and exposed plots',
      resolution: 'adding natural mulch and morning shade screens raised sapling survival to ninety percent',
      moral: 'Measuring hidden variables reveals why identical efforts produce different results.',
      distractorObjects: ['a weather vane', 'a magnifying glass', 'a brick wall'],
      distractorActions: ['overwatered the clay soil', 'stopped planting altogether', 'ignored temperature differences'],
    },
    {
      titlePattern: (c) => `The Apprentice Bookbinder`,
      theme: 'Craftsmanship & Care',
      object: 'linen thread and archival paste',
      problem: 'twenty beloved bilingual reference books in the library were falling apart at the spine',
      action: 'learned traditional kettle-stitch sewing and rebound every volume neatly over winter break',
      resolution: 'the restored shelf looked crisp and served three more graduating classes',
      moral: 'Quiet craftsmanship extends the life of tools that serve everyone.',
      distractorObjects: ['duct tape rolls', 'metal staples', 'plastic folders'],
      distractorActions: ['discarded the worn books', 'glued pages shut', 'hid the damaged shelf'],
    },
  ],
};

const AR_CHARACTERS = [
  'سامي', 'ليلى', 'كريم', 'نور', 'طارق', 'مايا', 'زياد', 'هنا',
  'رامي', 'سلمى', 'يوسف', 'دينا', 'فادي', 'ياسمين', 'آدم', 'فرح',
  'جاد', 'رنا', 'نبيل', 'تالا', 'عمر', 'ليان', 'وائل', 'مريم',
];

const AR_COMPANIONS = [
  'أخته جنى', 'ابنة عمه ميرا', 'جدّه الحكيم', 'معلمة الفنون الأستاذة ريما',
  'زميله هادي', 'جارته الخالة سميرة', 'أمين المكتبة الأستاذ فارس', 'شريكه في العلوم مازن',
  'أستاذ الموسيقى', 'أخوه الصغير زيد', 'صديقته سيلين', 'بستاني الحي العم إلياس',
];

const AR_SETTINGS: Array<{ place: string; motif: string }> = [
  { place: 'فناء المدرسة المشمس', motif: 'garden' },
  { place: 'ممر غابة الأرز الهادئ', motif: 'cedar' },
  { place: 'مكتبة القرية القديمة', motif: 'book' },
  { place: 'رصيف الميناء البحري', motif: 'compass' },
  { place: 'مشغل الفخار في شارع الزيتون', motif: 'lantern' },
  { place: 'مرصد السطح العلمي', motif: 'stars' },
  { place: 'الجسر الحجري فوق النهر', motif: 'bridge' },
  { place: 'قاعة الرسم المضيئة', motif: 'palette' },
  { place: 'البيت الزجاجي للنباتات', motif: 'garden' },
  { place: 'زاوية المطالعة الخشبية', motif: 'architecture' },
  { place: 'طريق الوادي المظلل بالصنوبر', motif: 'sparrow' },
  { place: 'غرفة الموسيقى في الأكاديمية', motif: 'book' },
];

const AR_TOPICS_BY_BAND: Record<
  1 | 2 | 3,
  Array<{
    titlePattern: (c: string) => string;
    theme: string;
    object: string;
    problem: string;
    action: string;
    resolution: string;
    moral: string;
    distractorObjects: [string, string, string];
    distractorActions: [string, string, string];
  }>
> = {
  1: [
    {
      titlePattern: (c) => `${c} وبيت العصفور الملوّن`,
      theme: 'الرفق بالحيوان',
      object: 'بيت عصفور خشبي صغير',
      problem: 'أزاحت رياح الربيع البيت الخشبي قبل وصول العصافير',
      action: 'ربط البيت بإحكام بخيط متين على غصن آمن ومرتفع',
      resolution: 'سكن عصفوران لطيفان البيت في الصباح التالي وغرّدا بفرح',
      moral: 'العناية اللطيفة تحمي الكائنات الصغيرة وتنشر البهجة.',
      distractorObjects: ['جرس دراجة', 'ملعقة فضية', 'وشاح صوفي'],
      distractorActions: ['أخفى البيت في الخزانة', 'رمى الخيط بعيداً', 'أغلق النافذة'],
    },
    {
      titlePattern: (c) => `فاصل الكتاب المفقود لدى ${c}`,
      theme: 'الأمانة والمسؤولية',
      object: 'شريط قماشي مطرّز للقراءة',
      problem: 'سقط الشريط من كتاب مستعار في طريق العودة إلى البيت',
      action: 'تتبّع خطواته بهدوء وبحث قرب سجادة الصف وممر المكتبة',
      resolution: 'وجد الشريط بجانب الرفّ وأعاد الكتاب نظيفاً قبل الموعد',
      moral: 'الهدوء والبحث المنظّم يعيدان إلينا أشياءنا المفقودة.',
      distractorObjects: ['مفتاح نحاسي', 'مظلة خضراء', 'صفارة صغيرة'],
      distractorActions: ['نسي أمر الكتاب', 'رسم على الصفحات', 'ترك الحقيبة في الحديقة'],
    },
    {
      titlePattern: (c) => `قوارب المطر الورقية مع ${c}`,
      theme: 'الإبداع والمشاركة',
      object: 'قوارب ورقية مطوية بإتقان',
      problem: 'منعت الأمطار الغزيرة اللعب في الساحة فشعر الأطفال بالملل',
      action: 'علّم الجميع طريقة طيّ أوراق معاد تدويرها لصنع قوارب ملونة',
      resolution: 'سابق الأطفال قواربهم في بركة الفناء حتى أشرقت الشمس',
      moral: 'الأفكار الإبداعية تحوّل وقت الانتظار إلى متعة مشتركة.',
      distractorObjects: ['طائرات خشبية', 'كرات زجاجية', 'طباشير ملونة'],
      distractorActions: ['جلس صامتاً قرب الباب', 'كدّس الكراسي الفارغة', 'نام مبكراً'],
    },
    {
      titlePattern: (c) => `شتلة النعناع على النافذة`,
      theme: 'الصبر والعناية',
      object: 'أصيص فخاري فيه شتلة نعناع',
      problem: 'ذبلت الأوراق الصغيرة لأنها كانت بعيدة عن ضوء الصباح',
      action: 'نقل الأصيص إلى النافذة الشرقية وسقاه باعتدال كل عصر',
      resolution: 'تفتّحت براعم خضراء نضرة وفاحت رائحة النعناع في الغرفة',
      moral: 'الاهتمام اليومي المنتظم يمنح النباتات قوة ونمواً.',
      distractorObjects: ['جرة زجاجية', 'فانوس ورقي', 'بوصلة نحاسية'],
      distractorActions: ['سكب عصيراً بارداً عليها', 'وضعها في غرفة مظلمة', 'اقتلع الجذور'],
    },
    {
      titlePattern: (c) => `سلة التين الحلو في حيّ ${c}`,
      theme: 'الكرم ومشاركة الجيران',
      object: 'سلة قشّ مليئة بالتين الناضج',
      problem: 'أثمرت الشجرة كمية كبيرة تفوق حاجة الأسرة الواحدة',
      action: 'رتّب حصصاً صغيرة في أكياس ورقية وأهداها لثلاثة جيران كبار',
      resolution: 'فرح الجيران بالهدية وشاركوه حكايات جميلة وكعك الليمون',
      moral: 'مشاركة الخيرات تقوّي المحبة بين أبناء الحيّ.',
      distractorObjects: ['صندوق جوز', 'حزمة أقلام', 'كيس حصى'],
      distractorActions: ['ترك الثمار تفسد', 'أخفى السلة تحت الدرج', 'أغلق باب البستان'],
    },
    {
      titlePattern: (c) => `لعبة النجوم بالطباشير`,
      theme: 'الصداقة واحتواء الجميع',
      object: 'علبة طباشير ملونة للرسم',
      problem: 'وقف تلميذ جديد وحيداً قرب الجدار متردداً في الانضمام للعب',
      action: 'دعا التلميذ الجديد لرسم مسار نجوم مرقّم ليلعبا معاً',
      resolution: 'ضحك الجميع ولعبوا بانسجام حتى رنّ جرس الحصة التالية',
      moral: 'الترحيب بالآخرين يصنع صداقات دافئة من اللحظة الأولى.',
      distractorObjects: ['حبال قفز', 'أقماع بلاستيكية', 'ملصقات ورقية'],
      distractorActions: ['تجاهل التلميذ الجديد', 'مسح الأرقام عن الأرض', 'ركض داخل الصف'],
    },
    {
      titlePattern: (c) => `لغز الزرّ المفقود`,
      theme: 'دقّة الملاحظة',
      object: 'زرّ صدفي لامع',
      problem: 'سقط زرّ المعطف قبل بدء الطابور الصباحي بدقائق',
      action: 'بحث بدقّة حول علاّقات المعاطف مستعيناً بمصباح جيب صغير',
      resolution: 'عثر على الزرّ قرب حامل المظلات وأعاد تثبيته بأمان',
      moral: 'البحث الهادئ والدقيق يحلّ المشكلات الصغيرة بسرعة.',
      distractorObjects: ['عملة فضية', 'رباط حذاء أزرق', 'مسطرة خشبية'],
      distractorActions: ['ترك المعطف في الساحة', 'ارتدى معطف غيره', 'تغيّب عن الطابور'],
    },
    {
      titlePattern: (c) => `صدفة البحر الهامسة`,
      theme: 'أدب الاستماع',
      object: 'صدفة وردية حلزونية',
      problem: 'تحدّث التلاميذ معاً بصوت مرتفع فضاعت تفاصيل القصص الجميلة',
      action: 'مرّر الصدفة بين الأصدقاء كي يتحدّث حاملها بينما يستمع البقية',
      resolution: 'سمع الصفّ كل حكاية بوضوح وطرح أسئلة ذكية ومفيدة',
      moral: 'الاستماع باحترام يمنح كلّ متحدث فرصته الكاملة.',
      distractorObjects: ['حصاة ناعمة', 'جرس نحاسي', 'كوز صنوبر'],
      distractorActions: ['رفع صوته فوق الجميع', 'خبّأ الصدفة في جيبه', 'أطفأ المصابيح'],
    },
  ],
  2: [
    {
      titlePattern: (c) => `${c} وتجربة الفرن الشمسي`,
      theme: 'الفضول العلمي',
      object: 'فرن شمسي مبطّن بورق القصدير',
      problem: 'حجبت غيوم الصباح الخفيفة الحرارة عن التجربة قبل الظهر',
      action: 'عدّل زاوية الغطاء العاكس نحو شمس العصر وأحكم إغلاق الغطاء الشفاف',
      resolution: 'ارتفع مقياس الحرارة تدريجياً ونضجت شرائح التفاح بنجاح',
      moral: 'تعديل التجربة وفق الملاحظة يحوّل العوائق إلى اكتشاف.',
      distractorObjects: ['مصباح بطارية', 'قفص خشبي', 'برميل ماء'],
      distractorActions: ['توقف بعد خمس دقائق', 'وضع الصندوق في الظل', 'استخدم موقد المطبخ'],
    },
    {
      titlePattern: (c) => `خريطة الدروب المنسية`,
      theme: 'حماية التراث والبيئة',
      object: 'خريطة مرسومة باليد لدروب القرية',
      problem: 'غطّت الأعشاب الكثيفة علامات الحجارة على ممر التلة القديم',
      action: 'أزال الأغصان اليابسة وثبّت لوحات إرشادية خشبية واضحة عند المفترقات',
      resolution: 'عادت العائلات للمشي بأمان في نزهة نهاية الأسبوع',
      moral: 'العناية بالمرافق المشتركة تحفظ جمال المكان للجميع.',
      distractorObjects: ['علبة بوصلة قديمة', 'منظار نحاسي', 'حقيبة جلدية'],
      distractorActions: ['أغلق الدرب نهائياً', 'مزّق الخريطة القديمة', 'استقل الحافلة فقط'],
    },
    {
      titlePattern: (c) => `إيقاع الجوقة المتناغم`,
      theme: 'العمل الجماعي',
      object: 'جهاز ضبط إيقاع خشبي',
      problem: 'تعطّل النابض الداخلي للجهاز قبل الحفل المدرسي بيومين',
      action: 'درّب الفريق على إشارات التصفيق المنتظم أثناء إصلاح القفل الصغير',
      resolution: 'قدّمت الجوقة نشيداً متناسقاً نال تصفيقاً حاراً من الحضور',
      moral: 'عندما تتعطل الأدوات يحفظ التعاون الجماعي توازن الفريق.',
      distractorObjects: ['ناي فضي', 'حامل نوتات', 'ستارة مخملية'],
      distractorActions: ['ألغى الحفل المدرسي', 'غنّى كل فرد بسرعة مختلفة', 'لام عازف البيانو'],
    },
    {
      titlePattern: (c) => `فريق السماد العضوي في المدرسة`,
      theme: 'الاستدامة البيئية',
      object: 'صندوق خشبي لتحويل البقايا إلى سماد',
      problem: 'كانت قشور الفاكهة تُرمى يومياً في سلال النفايات العادية',
      action: 'نظّم سلالاً مخصصة ومزج القشور بأوراق الشجر الجافة في الحديقة',
      resolution: 'أنتج الصندوق تربةً غنيةً غذّت أربعين شتلة من النعناع والطماطم',
      moral: 'العادات اليومية البسيطة تحوّل المهملات إلى حياة جديدة.',
      distractorObjects: ['أباريق بلاستيكية', 'خزائن معدنية', 'مقاعد مدهونة'],
      distractorActions: ['دفن أكياس البلاستيك', 'امتنع عن أكل الفاكهة', 'أقفل باب الحديقة'],
    },
    {
      titlePattern: (c) => `مباراة الشطرنج الفاصلة`,
      theme: 'النزاهة والروح الرياضية',
      object: 'رقعة شطرنج من خشب الجوز',
      problem: 'انتهت الجولة الحاسمة بخلاف بسيط حول ضغط مؤقّت الوقت في اللحظة الأخيرة',
      action: 'شهد بصدق أنّ خصمه ضغط المؤقّت في الوقت القانوني وأعاد اللعب بعدل',
      resolution: 'أشادت المدرستان بنزاهته ودعاه الفريق المنافس إلى ورشة ودّية',
      moral: 'الأمانة في المنافسة أغلى من أي كأس أو ميدالية.',
      distractorObjects: ['ساعة إيقاف فضية', 'رزمة شهادات', 'طاولة قابلة للطي'],
      distractorActions: ['تجادل بصوت عالٍ مع الحكم', 'غادر القاعة غاضباً', 'أخفى القطع الخشبية'],
    },
    {
      titlePattern: (c) => `رسائل عبر البحر`,
      theme: 'التواصل وتعلّم اللغات',
      object: 'دفاتر مراسلة ثنائية اللغة',
      problem: 'تردّد الطلبة في كتابة فقرات كاملة بلغة ثانية خوفاً من الأخطاء',
      action: 'جمع المسودات العربية والإنجليزية جنباً إلى جنب مع رسوم توضيحية لطيفة',
      resolution: 'تبادل الجميع رسائل واثقة وتعلّموا عشرات التعابير الجديدة',
      moral: 'المحاولة الشجاعة مع الأصدقاء تجعل تعلّم اللغات ممتعاً.',
      distractorObjects: ['طوابع بريدية', 'مساطر خشبية', 'ممحاة سبورة'],
      distractorActions: ['نسخ كلمات منفردة فقط', 'ترك الصفحات فارغة', 'همس بصوت منخفض'],
    },
    {
      titlePattern: (c) => `تحدّي تنقية المياه`,
      theme: 'التصميم الهندسي',
      object: 'مرشّح طبقات من الرمل والحصى',
      problem: 'سمحت التجربة الأولى بمرور ذرّات طين دقيقة عكّرت الماء في الكأس',
      action: 'أضاف طبقة فحم نشط ورملاً مغسولاً أدقّ بين طبقات القماش النظيف',
      resolution: 'خرج الماء صافياً في الاختبار الثالث ونال الفريق إشادة المعلم',
      moral: 'اختبار النماذج وتحسينها هما جوهر التفكير الهندسي.',
      distractorObjects: ['منشور زجاجي', 'سلك نحاسي', 'طاحونة ورقية'],
      distractorActions: ['سكب حبراً في الكأس', 'توقف بعد أول محاولة', 'أهمل تدوين الملاحظات'],
    },
    {
      titlePattern: (c) => `خزانة تبادل الكتب`,
      theme: 'الخدمة المجتمعية',
      object: 'خزانة خشبية مقاومة للمطر للكتب',
      problem: 'احتاج طلبة الصفوف الصغرى إلى قصص إضافية لقراءة العطلة الصيفية',
      action: 'جمع القصص المقروءة بحالة ممتازة ورتّبها حسب الصف في فناء المدرسة',
      resolution: 'تداولت العائلات أكثر من تسعين قصة خلال أشهر الصيف',
      moral: 'تدوير الكتب بين القراء يضاعف أثر المعرفة في المجتمع.',
      distractorObjects: ['صندوق بريد معدني', 'لوحة إعلانات', 'عربة عصير'],
      distractorActions: ['أبقى الكتب في المخزن', 'فرض رسوماً مرتفعة', 'أقفل الخزانة'],
    },
  ],
  3: [
    {
      titlePattern: (c) => `${c} وهندسة الصوت في القاعة`,
      theme: 'الفيزياء التطبيقية',
      object: 'ألواح نسيجية ممتصة للصدى',
      problem: 'أرهق الصدى العالي داخل القاعة الحجرية الطلبة أثناء المذاكرة الجماعية',
      action: 'قاس زمن ارتداد الصوت وثبّت ألواحاً خفيفة مغلّفة بالقماش على الأقواس العليا',
      resolution: 'انخفض الضجيج بوضوح وتحوّلت القاعة إلى مساحة قراءة هادئة',
      moral: 'فهم سلوك الصوت يمكّن التصميم الواعي من تحسين حياتنا اليومية.',
      distractorObjects: ['ثريات نحاسية', 'قواعد رخامية', 'مصاريع حديدية'],
      distractorActions: ['منع الكلام داخل المبنى', 'أزال المقاعد الخشبية', 'فتح النوافذ أثناء العواصف'],
    },
    {
      titlePattern: (c) => `أرشيف الحكايات الشفوية`,
      theme: 'حفظ الذاكرة الثقافية',
      object: 'مسجّل صوت رقمي محمول',
      problem: 'لم تكن حكايات الحرفيين القدامى في البناء والنسيج مدوّنة في الكتب',
      action: 'أجرى مقابلات دقيقة باللغتين وفرّغها مع صور فوتوغرافية موثّقة',
      resolution: 'نشرت المدرسة أرشيفاً رقمياً مفتوحاً كرّمه المجلس المحلي',
      moral: 'الإصغاء لكبار السنّ يحفظ خبرات ثمينة لا تغني عنها الكتب وحدها.',
      distractorObjects: ['مصباح ثلاثي القوائم', 'آلة كاتبة معطلة', 'دفتر فواتير'],
      distractorActions: ['اعتمد على الشائعات', 'مسح التسجيلات الصوتية', 'أخفى الدفاتر'],
    },
    {
      titlePattern: (c) => `مخطط خزّان مياه الأمطار`,
      theme: 'الاستدامة والتخطيط',
      object: 'شبكة تجميع مياه من السطح',
      problem: 'اضطُرّ بستان المدرسة في الصيف للاعتماد على صهاريج المياه المكلفة',
      action: 'حسب مساحة السطح وكمية الأمطار الشتوية وصمّم نظام ترشيح نحو خزان أرضي',
      resolution: 'وفّر المشروع آلاف الليترات من المياه طوال موسم الجفاف التالي',
      moral: 'الحساب الدقيق والمبادرة الواعية يحلّان مشكلات الموارد الواقعية.',
      distractorObjects: ['مضخة ديزل', 'مرشّات بلاستيكية', 'نوافير زينة'],
      distractorActions: ['قطع أشجار البستان', 'أهمل مياه الشتاء', 'دهن السطح باللون الأسود'],
    },
    {
      titlePattern: (c) => `إشارات الضباب على الساحل`,
      theme: 'التفكير النقدي',
      object: 'لوحة إشارات بحرية بالأعلام',
      problem: 'قطع ضباب البحر الكثيف الاتصال اللاسلكي خلال رحلة التوجيه الكشفي',
      action: 'نظّم نقاط تواصل متتابعة بالأعلام الملوّنة فوق التلال المكشوفة',
      resolution: 'عادت جميع الفرق بأمان إلى المخيم الرئيسي قبل حلول الظلام',
      moral: 'إتقان المهارات الأساسية يحفظ هدوء الفريق عند تعطل التقنيات الحديثة.',
      distractorObjects: ['شعلة إشارة', 'بوصلة مكسورة', 'مرساة ثقيلة'],
      distractorActions: ['فرّق المجموعات في الضباب', 'انتظر دون إشارة', 'ركض نحو المنحدرات'],
    },
    {
      titlePattern: (c) => `نقش المزولة الشمسية العتيقة`,
      theme: 'التاريخ والدقّة العلمية',
      object: 'مزولة شمسية حجرية في الساحة',
      problem: 'طمست أتربة السنين الأرقام العربية واللاتينية المحفورة على القاعدة',
      action: 'نظّف الحجر بفرشاة ناعمة وضبط خط الظهر الشمسي بخيوط الشاقول',
      resolution: 'استعاد الزوّار القدرة على قراءة ساعات الظلّ الموسمية بدقّة',
      moral: 'الترميم المتأنّي يجمع بين احترام التراث والدقّة العلمية.',
      distractorObjects: ['ساعة حائط نيون', 'جرس نحاسي', 'لوحة فسيفساء'],
      distractorActions: ['نظّف الحجر بمواد حارقة', 'طلى الأرقام بالدهان', 'نقل القاعدة إلى قبو مظلم'],
    },
    {
      titlePattern: (c) => `حوار على شرفة الزيتون`,
      theme: 'أدب الحوار المدني',
      object: 'بطاقات مناظرة منظّمة بالأدلة',
      problem: 'انقسم نقاش الطلبة حول وقت الشاشات إلى جدال شخصي حادّ',
      action: 'اقترح جولات حوار يلخّص فيها كل طرف أقوى حجة للطرف الآخر أولاً',
      resolution: 'صاغ المجلس الطلابي ميثاقاً متوازناً وافق عليه الطلبة والمعلمون',
      moral: 'الإنصات المنصف يحوّل الخلافات الحادّة إلى حلول عملية مشتركة.',
      distractorObjects: ['مكبر صوت', 'ساعة رملية', 'صندوق اقتراع'],
      distractorActions: ['ألغى اجتماعات الطلبة', 'قاطع المتحدثين', 'رفض مراجعة البيانات'],
    },
    {
      titlePattern: (c) => `شبكة قياس المناخ المصغّر`,
      theme: 'قراءة البيانات',
      object: 'ثلاثة مسجّلات حرارة مظلّلة',
      problem: 'ذبلت الشتلات في المنحدر الجنوبي رغم تساوي كمية الريّ مع بقية الحقول',
      action: 'قارن رطوبة التربة ودرجة الحرارة عصراً بين المواقع المظلّلة والمكشوفة',
      resolution: 'أدت إضافة النشارة الطبيعية وتظليل الصباح إلى نجاح تسعين بالمئة من الشتلات',
      moral: 'قياس العوامل الخفية يفسّر اختلاف النتائج رغم تشابه الجهود.',
      distractorObjects: ['دوارة رياح', 'عدسة مكبرة', 'جدار طوبي'],
      distractorActions: ['أغرق التربة الطينية بالماء', 'توقف عن الزراعة', 'تجاهل فروق الحرارة'],
    },
    {
      titlePattern: (c) => `تجليد المراجع القديمة`,
      theme: 'الإتقان وحفظ الكتب',
      object: 'خيط كتان وغراء أرشيفي للكتب',
      problem: 'تآكلت كعوب عشرين مرجعاً ثنائي اللغة في مكتبة الأكاديمية من كثرة الاستخدام',
      action: 'تعلّم الخياطة التقليدية للكتب وأعاد تجليد كل مجلّد بعناية خلال العطلة',
      resolution: 'عاد الرفّ أنيقاً ومتيناً ليخدم ثلاثة أجيال دراسية جديدة',
      moral: 'الإتقان الهادئ يطيل عمر الأدوات التي ينتفع بها الجميع.',
      distractorObjects: ['شريط لاصق عريض', 'دبابيس معدنية', 'ملفات بلاستيكية'],
      distractorActions: ['تخلّص من المراجع التالفة', 'ألصق الصفحات ببعضها', 'أخفى الرفّ المتضرر'],
    },
  ],
};

function buildEnglishStory(grade: number, variantIndex: number): SeedStory {
  const band: 1 | 2 | 3 = grade <= 3 ? 1 : grade <= 6 ? 2 : 3;
  const topics = EN_TOPICS_BY_BAND[band];
  const topic = topics[variantIndex % topics.length];
  const round = Math.floor(variantIndex / topics.length);

  const protagonist = EN_CHARACTERS[(grade * 3 + variantIndex) % EN_CHARACTERS.length];
  const companion = EN_COMPANIONS[(grade * 2 + variantIndex * 3) % EN_COMPANIONS.length];
  const settingInfo = EN_SETTINGS[(grade + variantIndex * 2) % EN_SETTINGS.length];

  // Ensure completely distinct titles across grades & rounds
  const rawTitle = topic.titlePattern(protagonist, topic.object);
  const seasons = ['Spring', 'Autumn', 'Winter', 'Morning', 'Twilight', 'Harvest', 'Cedar', 'Coastal'];
  const title =
    round === 0
      ? `${protagonist}: ${rawTitle}`
      : round === 1
        ? `${rawTitle} at ${settingInfo.place.replace(/^the\s+/i, '')}`
        : round === 2
          ? `${protagonist}'s Grade ${grade} Tale: ${rawTitle}`
          : `${seasons[round % seasons.length]} Edition — ${protagonist}'s ${rawTitle} (G${grade})`;

  const summary = `${protagonist} works with ${companion} at ${settingInfo.place} when ${topic.problem}.`;

  const p1 =
    band === 1
      ? `One bright morning at ${settingInfo.place}, ${protagonist} met ${companion}. Beside them rested ${topic.object}, ready for a careful day of work and play.`
      : band === 2
        ? `During a busy school week at ${settingInfo.place}, ${protagonist} and ${companion} were preparing ${topic.object} for their Grade ${grade} project.`
        : `At ${settingInfo.place}, ninth-period calm settled in while ${protagonist} examined ${topic.object} alongside ${companion} to test an idea for Grade ${grade}.`;

  const p2 = `Before long, they noticed a real challenge: ${topic.problem}. At first, neither of them was sure which step to try first.`;

  const p3 = `Rather than rushing or giving up, ${protagonist} paused to think clearly and ${topic.action}. With steady focus, ${companion} helped check every detail along the way.`;

  const p4 = `Their patience paid off: ${topic.resolution}. Walking home from ${settingInfo.place}, ${protagonist} remembered that ${topic.moral.charAt(0).toLowerCase()}${topic.moral.slice(1)}`;

  const otherSettings = EN_SETTINGS.filter((s) => s.place !== settingInfo.place)
    .slice(0, 3)
    .map((s) => s.place);

  const questions: SeedQuestion[] = [
    {
      prompt: `Where did ${protagonist}'s story take place?`,
      options: [
        settingInfo.place.replace(/^the\s+/i, 'The '),
        otherSettings[0].replace(/^the\s+/i, 'The '),
        otherSettings[1].replace(/^the\s+/i, 'The '),
        otherSettings[2].replace(/^the\s+/i, 'The '),
      ],
      correctIndex: 0,
      explanation: `The story opens at ${settingInfo.place}.`,
    },
    {
      prompt: `What item was central to the story?`,
      options: [
        topic.distractorObjects[0],
        topic.object,
        topic.distractorObjects[1],
        topic.distractorObjects[2],
      ],
      correctIndex: 1,
      explanation: `${protagonist} and ${companion} worked with ${topic.object}.`,
    },
    {
      prompt: `How did ${protagonist} respond when ${topic.problem}?`,
      options: [
        `By choosing to ${topic.distractorActions[0]}`,
        `By deciding to ${topic.distractorActions[1]}`,
        `By carefully choosing to ${topic.action}`,
        `By trying to ${topic.distractorActions[2]}`,
      ],
      correctIndex: 2,
      explanation: `${protagonist} solved the problem because they ${topic.action}.`,
    },
    {
      prompt: `What is the main lesson of this story?`,
      options: [
        topic.moral,
        'Working alone is always faster than asking for help.',
        'Small problems should always be left for someone else.',
        'First attempts never need careful adjustments.',
      ],
      correctIndex: 0,
      explanation: topic.moral,
    },
  ];

  return {
    title,
    language: 'en',
    grade,
    theme: topic.theme,
    readingMinutes: band === 1 ? 3 : band === 2 ? 4 : 5,
    summary,
    moral: topic.moral,
    coverMotif: settingInfo.motif,
    paragraphs: [p1, p2, p3, p4],
    questions,
  };
}

function buildArabicStory(grade: number, variantIndex: number): SeedStory {
  const band: 1 | 2 | 3 = grade <= 3 ? 1 : grade <= 6 ? 2 : 3;
  const topics = AR_TOPICS_BY_BAND[band];
  const topic = topics[variantIndex % topics.length];
  const round = Math.floor(variantIndex / topics.length);

  const protagonist = AR_CHARACTERS[(grade * 5 + variantIndex) % AR_CHARACTERS.length];
  const companion = AR_COMPANIONS[(grade * 3 + variantIndex * 2) % AR_COMPANIONS.length];
  const settingInfo = AR_SETTINGS[(grade * 2 + variantIndex) % AR_SETTINGS.length];

  const rawTitle = topic.titlePattern(protagonist);
  const arSeasons = ['الربيع', 'الخريف', 'الشتاء', 'الصباح', 'المساء', 'الوادي', 'الأرز', 'الساحل'];
  const title =
    round === 0
      ? `${protagonist} — ${rawTitle}`
      : round === 1
        ? `${rawTitle} في ${settingInfo.place}`
        : round === 2
          ? `حكاية الصف ${grade}: ${rawTitle}`
          : `إصدار ${arSeasons[round % arSeasons.length]} — ${protagonist}: ${rawTitle} (ص${grade})`;

  const summary = `يتعاون ${protagonist} مع ${companion} في ${settingInfo.place} حين ${topic.problem}.`;

  const p1 =
    band === 1
      ? `في صباحٍ جميل داخل ${settingInfo.place}، التقى ${protagonist} مع ${companion}. كان بجانبهما ${topic.object}، وبدأ الاثنان يومهما بحماسٍ ولطف.`
      : band === 2
        ? `خلال أسبوعٍ دراسيّ نشيط في ${settingInfo.place}، انشغل ${protagonist} برفقة ${companion} بتجهيز ${topic.object} لمشروع الصف ${grade}.`
        : `في أجواءٍ هادئة داخل ${settingInfo.place}، فحص ${protagonist} ${topic.object} بالتعاون مع ${companion} لاختبار فكرة علمية وعملية لطلبة الصف ${grade}.`;

  const p2 = `وسرعان ما واجها عقبةً غير متوقعة؛ إذ ${topic.problem}. في اللحظة الأولى، تردّد الاثنان في اختيار الخطوة الأنسب.`;

  const p3 = `ولم يستسلم ${protagonist}؛ بل فكّر بهدوء ثم ${topic.action}. وشاركه ${companion} في متابعة كلّ تفصيلٍ بصبرٍ وتنظيم.`;

  const p4 = `وهكذا أثمرت جهودهما؛ فقد ${topic.resolution}. وعند عودته من ${settingInfo.place}، أدرك ${protagonist} أنّ ${topic.moral}`;

  const otherSettings = AR_SETTINGS.filter((s) => s.place !== settingInfo.place)
    .slice(0, 3)
    .map((s) => s.place);

  const questions: SeedQuestion[] = [
    {
      prompt: `أين دارت أحداث قصة ${protagonist}؟`,
      options: [settingInfo.place, otherSettings[0], otherSettings[1], otherSettings[2]],
      correctIndex: 0,
      explanation: `بدأت أحداث القصة في ${settingInfo.place}.`,
    },
    {
      prompt: `ما الشيء الرئيسي الذي اهتمّ به ${protagonist}؟`,
      options: [
        topic.distractorObjects[0],
        topic.object,
        topic.distractorObjects[1],
        topic.distractorObjects[2],
      ],
      correctIndex: 1,
      explanation: `عمل ${protagonist} مع ${companion} على ${topic.object}.`,
    },
    {
      prompt: `كيف تصرّف ${protagonist} عندما ${topic.problem}؟`,
      options: [
        topic.distractorActions[0],
        topic.distractorActions[1],
        topic.action,
        topic.distractorActions[2],
      ],
      correctIndex: 2,
      explanation: `تغلّب على المشكلة حين ${topic.action}.`,
    },
    {
      prompt: `ما الحكمة الأساسية التي تعلّمناها من القصة؟`,
      options: [
        topic.moral,
        'التسرّع في العمل أفضل من التخطيط الهادئ.',
        'لا فائدة من التعاون مع الآخرين.',
        'الانسحاب عند أول عقبة يوفّر الوقت.',
      ],
      correctIndex: 0,
      explanation: topic.moral,
    },
  ];

  return {
    title,
    language: 'ar',
    grade,
    theme: topic.theme,
    readingMinutes: band === 1 ? 3 : band === 2 ? 4 : 5,
    summary,
    moral: topic.moral,
    coverMotif: settingInfo.motif,
    paragraphs: [p1, p2, p3, p4],
    questions,
  };
}

export function buildFullCurriculumCatalog(): RichBookStory[] {
  const rawCatalog: SeedStory[] = [
    FLAGSHIP_GOLDEN_KEY_EN,
    FLAGSHIP_GOLDEN_KEY_AR,
    ...SEED_STORIES,
  ];
  const seenKeys = new Set(rawCatalog.map((s) => `${s.language}:${s.title}`));

  // Target: 24+ English + 24+ Arabic per grade across Grades 1-9 = 432+ stories
  for (let grade = 1; grade <= 9; grade++) {
    let enInGrade = rawCatalog.filter((s) => s.language === 'en' && s.grade === grade).length;
    for (let enVariant = 0; enInGrade < 24 && enVariant < 200; enVariant++) {
      const candidate = buildEnglishStory(grade, enVariant);
      const key = `${candidate.language}:${candidate.title}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        rawCatalog.push(candidate);
        enInGrade += 1;
      }
    }

    let arInGrade = rawCatalog.filter((s) => s.language === 'ar' && s.grade === grade).length;
    for (let arVariant = 0; arInGrade < 24 && arVariant < 200; arVariant++) {
      const candidate = buildArabicStory(grade, arVariant);
      const key = `${candidate.language}:${candidate.title}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        rawCatalog.push(candidate);
        arInGrade += 1;
      }
    }
  }

  return rawCatalog.map((story, idx) => enrichSeedStory(story, idx));
}
