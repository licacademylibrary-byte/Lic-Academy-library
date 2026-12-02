import { createElement, type ComponentType } from 'react';
import { ArabicAlphabet, ArabicListen, ArabicWordBuilder } from './games/arabic';
import type { GameProps } from './types';

/** English activity, or its Arabic version when the World is switched to عربي. */
const byLang = (en: ComponentType<GameProps>, ar: ComponentType<GameProps>): ComponentType<GameProps> => (p) => createElement(p.lang === 'ar' ? ar : en, p);

// The KGS World activities, in display order. Each has its own instructions and skills for KG1, KG2 and KG3.
import { AlphabetAdventure, ListenAndChoose, WordBuilder } from './games/english';
import { MemoryChallenge, PuzzleWorld, TreasureHunt, WhatHappensNext } from './games/brain';
import { LittleScientists } from './games/science';
import { ArtistsStudio, MusicPlayground } from './games/creative';
import { DressForWeather, EmotionsDetective, LittleSupermarket } from './games/life';
import { CountingMission, NumberAdventure, ShapeColorSorter } from './games/math';
import type { GameDef } from './types';

export const GAMES: GameDef[] = [
  {
    id: 'alphabet', n: 1, title: 'Alphabet Adventure', titleAr: 'مغامرة الحروف', cat: 'english', emoji: '🔤', colors: ['#f472b6', '#a855f7'],
    howTo: {
      1: { en: 'Listen and tap the letter, find the same letter, then trace it with your finger!', ar: 'استمع واضغط على الحرف العربي، وجد الحرف نفسه، ثم تتبّعه بإصبعك!' },
      2: { en: 'Match big and small letters, find letter sounds, and trace!', ar: 'جد الحرف الأول من الكلمة، وميّز الحروف المتشابهة بنقاطها، وتتبّع!' },
      3: { en: 'Find first sounds, missing letters and tricky letters, then trace a word.', ar: 'جد الحرف الناقص بالترتيب الهجائي وفي الكلمات، واقرأ، ثم تتبّع كلمة.' },
    },
    skills: { 1: 'Letters A–L: hear, match and trace', 2: 'Big & small letters, letter sounds', 3: 'First sounds, ABC order, word tracing' },
    skillsAr: { 1: 'الحروف من أ إلى ذ: استمع وطابق وتتبّع', 2: 'الحرف الأول، الحروف المتشابهة بالنقاط', 3: 'الترتيب الهجائي، الحرف الناقص، قراءة الكلمات' },
    Component: byLang(AlphabetAdventure, ArabicAlphabet),
  },
  {
    id: 'words', n: 2, title: 'Word Builder', titleAr: 'بنّاء الكلمات', cat: 'english', emoji: '🧱', colors: ['#fb923c', '#f43f5e'],
    howTo: {
      1: { en: 'Put the letters in the boxes to build the word.', ar: 'ضع الحروف في المربعات لتبني الكلمة.' },
      2: { en: 'Build three-letter words, find the missing letter, and read!', ar: 'ابنِ كلمات من ثلاثة حروف، وجد الحرف الناقص، واقرأ!' },
      3: { en: 'Build longer words, read by yourself and spot the right spelling.', ar: 'ابنِ كلمات أطول، واقرأ وحدك، واختر الكتابة الصحيحة.' },
    },
    skills: { 1: '3-letter words with helper letters', 2: 'Spell CVC words, missing letters', 3: '4–5 letter words, reading, spelling' },
    skillsAr: { 1: 'كلمات قصيرة مع حروف مساعدة', 2: 'كلمات من ثلاثة حروف، الحرف الناقص', 3: 'كلمات من أربعة حروف، القراءة، الإملاء' },
    Component: byLang(WordBuilder, ArabicWordBuilder),
  },
  {
    id: 'listen', n: 3, title: 'Listen and Choose', titleAr: 'استمع واختر', cat: 'english', emoji: '👂', colors: ['#38bdf8', '#6366f1'],
    howTo: {
      1: { en: 'Listen to the word and tap the right picture.', ar: 'استمع إلى الكلمة واضغط على الصورة الصحيحة.' },
      2: { en: 'Listen carefully: animals, food, things and colours.', ar: 'استمع جيداً: حيوانات وطعام وأشياء وألوان.' },
      3: { en: 'Listen to the question and find the answer.', ar: 'استمع إلى السؤال وجد الجواب.' },
    },
    skills: { 1: 'Animals, fruits, 4 colours', 2: 'Everyday words, 8 colours', 3: 'Listening to questions' },
    skillsAr: { 1: 'حيوانات وفواكه وأربعة ألوان', 2: 'كلمات يومية وثمانية ألوان', 3: 'الاستماع إلى الأسئلة' },
    Component: byLang(ListenAndChoose, ArabicListen),
  },
  {
    id: 'counting', n: 4, title: 'Counting Mission', titleAr: 'مهمة العدّ', cat: 'math', emoji: '🧮', colors: ['#34d399', '#0ea5e9'],
    howTo: {
      1: { en: 'Count the pictures and feed the hungry animals!', ar: 'عُدّ الصور وأطعم الحيوانات الجائعة!' },
      2: { en: 'Count up to ten, feed the animals and find missing numbers.', ar: 'عُدّ حتى عشرة، وأطعم الحيوانات، وجد الأرقام الناقصة.' },
      3: { en: 'Count up to twenty, skip count and count backwards!', ar: 'عُدّ حتى عشرين، وعُدّ بالقفز، وعُدّ إلى الوراء!' },
    },
    skills: { 1: 'Count 1–5, feeding', 2: 'Count 1–10, missing numbers', 3: 'Count to 20, skip counting' },
    Component: CountingMission,
  },
  {
    id: 'numbers', n: 5, title: 'Number Adventure', titleAr: 'مغامرة الأرقام', cat: 'math', emoji: '🔢', colors: ['#facc15', '#f97316'],
    howTo: {
      1: { en: 'Find numbers and find which group has more.', ar: 'جد الأرقام، واعرف أيّ مجموعة أكثر.' },
      2: { en: 'Find numbers, what comes next, bigger and smaller.', ar: 'جد الأرقام، وما الرقم التالي، والأكبر والأصغر.' },
      3: { en: 'Add, take away, and compare numbers.', ar: 'اجمع واطرح وقارن الأرقام.' },
    },
    skills: { 1: 'Numbers 1–5, more or less', 2: 'Numbers 1–10, order, bigger/smaller', 3: 'Adding, subtracting, > < =' },
    Component: NumberAdventure,
  },
  {
    id: 'shapes', n: 6, title: 'Shape and Color Sorter', titleAr: 'فرز الأشكال والألوان', cat: 'math', emoji: '🔺', colors: ['#a78bfa', '#ec4899'],
    howTo: {
      1: { en: 'Sort the shapes by colour, and find the shapes.', ar: 'افرز الأشكال حسب اللون، وجد الأشكال.' },
      2: { en: 'Sort by shape and by colour, and learn new shapes.', ar: 'افرز حسب الشكل واللون، وتعلّم أشكالاً جديدة.' },
      3: { en: 'Shape AND colour must match! Then count sides and find patterns.', ar: 'يجب أن يتطابق الشكل واللون! ثم عُدّ الأضلاع وأكمل النمط.' },
    },
    skills: { 1: 'Colours, circle/square/triangle', 2: 'Sort by shape, star, heart, rectangle', 3: 'Two rules, hexagon, sides, patterns' },
    Component: ShapeColorSorter,
  },
  {
    id: 'memory', n: 7, title: 'Memory Challenge', titleAr: 'تحدي الذاكرة', cat: 'brain', emoji: '🃏', colors: ['#2dd4bf', '#3b82f6'],
    howTo: {
      1: { en: 'Turn over two cards. Find the pictures that are the same!', ar: 'اقلب بطاقتين، وجد الصور المتشابهة!' },
      2: { en: 'Find all the matching pairs. Try to remember where each card is!', ar: 'جد كل الأزواج المتطابقة. تذكّر مكان كل بطاقة!' },
      3: { en: 'Match big with small letters, numbers with dots, and words with pictures.', ar: 'طابق الحرف الكبير بالصغير، والرقم بالنقاط، والكلمة بالصورة.' },
    },
    skills: { 1: '2–4 pairs of pictures', 2: '4–8 pairs', 3: 'Letter, number and word pairs' },
    Component: MemoryChallenge,
  },
  {
    id: 'puzzle', n: 8, title: 'Puzzle World', titleAr: 'عالم الأحاجي', cat: 'brain', emoji: '🧩', colors: ['#fb7185', '#f59e0b'],
    howTo: {
      1: { en: 'Put the puzzle pieces in the right places.', ar: 'ضع قطع الأحجية في أماكنها الصحيحة.' },
      2: { en: 'Nine pieces! Look at the picture and put them back together.', ar: 'تسع قطع! انظر إلى الصورة وأعد تركيبها.' },
      3: { en: 'Sixteen pieces! Use Peek if you need to see the picture.', ar: 'ست عشرة قطعة! اضغط "انظر" لترى الصورة.' },
    },
    skills: { 1: '4-piece puzzles with a guide', 2: '9-piece puzzles', 3: '16-piece puzzles, no guide' },
    Component: PuzzleWorld,
  },
  {
    id: 'sequence', n: 9, title: 'What Happens Next?', titleAr: 'ماذا يحدث بعد ذلك؟', cat: 'brain', emoji: '🔮', colors: ['#818cf8', '#c026d3'],
    howTo: {
      1: { en: 'What happens first? Put the three pictures in order.', ar: 'ماذا يحدث أولاً؟ رتّب الصور الثلاث.' },
      2: { en: 'Put the four pictures in the right order.', ar: 'رتّب الصور الأربع بالترتيب الصحيح.' },
      3: { en: 'Order longer stories, then guess what happens next.', ar: 'رتّب قصصاً أطول، ثم توقّع ماذا يحدث بعد ذلك.' },
    },
    skills: { 1: '3-step stories', 2: '4-step stories', 3: '5 steps & predicting' },
    Component: WhatHappensNext,
  },
  {
    id: 'treasure', n: 10, title: 'Treasure Hunt', titleAr: 'البحث عن الكنز', cat: 'brain', emoji: '🗺️', colors: ['#f59e0b', '#16a34a'],
    howTo: {
      1: { en: 'Look at the picture clue and find it in the scene!', ar: 'انظر إلى الصورة وجدها في المشهد!' },
      2: { en: 'Read the clue and find the right thing. Look under bushes too!', ar: 'اقرأ الدليل وجد الشيء الصحيح. ابحث تحت الشجيرات أيضاً!' },
      3: { en: 'Solve the riddle or the sum, then find the treasure!', ar: 'حلّ اللغز أو المسألة، ثم جد الكنز!' },
    },
    skills: { 1: 'Picture clues', 2: 'Colour & category clues, hidden things', 3: 'Riddles, sums and letters' },
    Component: TreasureHunt,
  },
  {
    id: 'scientists', n: 11, title: 'Little Scientists', titleAr: 'العلماء الصغار', cat: 'science', emoji: '🔬', colors: ['#22d3ee', '#16a34a'],
    howTo: {
      1: { en: 'Do real experiments: float or sink, grow a plant, day and night, weather, colours and senses!', ar: 'قم بتجارب حقيقية: يطفو أم يغرق، ازرع نبتة، الليل والنهار، الطقس، الألوان والحواس!' },
      2: { en: 'Experiment and sort: what plants need, day or night, mixing colours and your five senses.', ar: 'جرّب وافرز: ما تحتاجه النباتات، الليل أو النهار، مزج الألوان وحواسك الخمس.' },
      3: { en: 'Predict, test and explain why! Read the thermometer and mix new colours.', ar: 'توقّع وجرّب واشرح السبب! اقرأ ميزان الحرارة وامزج ألواناً جديدة.' },
    },
    skills: { 1: '6 mini experiments', 2: 'Sorting & fair tests', 3: 'Predict & explain why' },
    Component: LittleScientists,
  },
  {
    id: 'artist', n: 12, title: 'Little Artists Studio', titleAr: 'مرسم الفنانين الصغار', cat: 'creative', emoji: '🎨', colors: ['#f472b6', '#f59e0b'],
    howTo: {
      1: { en: 'Colour the picture and draw anything you like!', ar: 'لوّن الصورة وارسم ما تحب!' },
      2: { en: 'Colour the whole picture, mix new paint colours and draw.', ar: 'لوّن الصورة كلها، وامزج ألواناً جديدة، وارسم.' },
      3: { en: 'Colour by numbers, mix colours and draw your own picture.', ar: 'لوّن حسب الأرقام، وامزج الألوان، وارسم صورتك الخاصة.' },
    },
    skills: { 1: 'Colouring & drawing', 2: 'Full picture & paint mixing', 3: 'Colour by numbers' },
    Component: ArtistsStudio,
  },
  {
    id: 'music', n: 13, title: 'Music Playground', titleAr: 'ملعب الموسيقى', cat: 'creative', emoji: '🎵', colors: ['#8b5cf6', '#06b6d4'],
    howTo: {
      1: { en: 'Play the xylophone, copy the light patterns, and listen: loud or soft?', ar: 'اعزف على الإكسيلفون، وقلّد الأضواء، واستمع: عالٍ أم منخفض؟' },
      2: { en: 'Play a song, copy longer patterns, and listen: high or low?', ar: 'اعزف أغنية، وقلّد أنماطاً أطول، واستمع: حاد أم غليظ؟' },
      3: { en: 'Play a longer song, copy long patterns, count the beats!', ar: 'اعزف أغنية أطول، وقلّد أنماطاً طويلة، وعُدّ الدقات!' },
    },
    skills: { 1: 'Free play, short rhythms, loud/soft', 2: 'Twinkle song, high/low', 3: 'Long rhythms, beats, fast/slow' },
    Component: MusicPlayground,
  },
  {
    id: 'dress', n: 14, title: 'Dress for the Weather', titleAr: 'البس حسب الطقس', cat: 'life', emoji: '🧥', colors: ['#60a5fa', '#f97316'],
    howTo: {
      1: { en: 'Look at the weather. What should you wear?', ar: 'انظر إلى الطقس. ماذا يجب أن تلبس؟' },
      2: { en: 'Dress the child for the weather, then press Ready!', ar: 'ألبس الطفل حسب الطقس، ثم اضغط جاهز!' },
      3: { en: 'Read the thermometer. Wear everything you need, and nothing you don’t!', ar: 'اقرأ ميزان الحرارة. البس كل ما تحتاجه فقط!' },
    },
    skills: { 1: 'One right item', 2: 'Dress up with 2 items', 3: 'Temperature & full outfit' },
    Component: DressForWeather,
  },
  {
    id: 'market', n: 15, title: 'Little Supermarket', titleAr: 'السوبرماركت الصغير', cat: 'life', emoji: '🛒', colors: ['#34d399', '#f59e0b'],
    howTo: {
      1: { en: 'Put the food from your list in the basket!', ar: 'ضع الطعام الموجود في قائمتك في السلة!' },
      2: { en: 'Shop for two things, count, and sort fruits and vegetables.', ar: 'تسوّق شيئين، وعُدّ، وافرز الفواكه والخضار.' },
      3: { en: 'Shop with prices and pay with the right coins!', ar: 'تسوّق بالأسعار وادفع بالقطع النقدية الصحيحة!' },
    },
    skills: { 1: 'One item, fruit or vegetable', 2: 'Lists of two, counting', 3: 'Prices, coins, paying' },
    Component: LittleSupermarket,
  },
  {
    id: 'emotions', n: 16, title: 'Emotions Detective', titleAr: 'محقق المشاعر', cat: 'life', emoji: '🕵️', colors: ['#fb7185', '#8b5cf6'],
    howTo: {
      1: { en: 'Find the feeling faces: happy, sad, angry and scared.', ar: 'جد وجوه المشاعر: سعيد وحزين وغاضب وخائف.' },
      2: { en: 'What would you feel? Match the feeling to what happened.', ar: 'بماذا تشعر؟ طابق الشعور بما حدث.' },
      3: { en: 'Feelings and kind choices: what is the best thing to do?', ar: 'المشاعر والتصرفات اللطيفة: ما أفضل شيء نفعله؟' },
    },
    skills: { 1: '4 feelings, matching faces', 2: 'Feelings in situations', 3: 'Kind & calm responses' },
    Component: EmotionsDetective,
  },
];
