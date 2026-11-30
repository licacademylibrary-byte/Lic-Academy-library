export interface SeedQuestion {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface SeedStory {
  title: string;
  language: 'en' | 'ar';
  grade: number;
  theme: string;
  readingMinutes: number;
  summary: string;
  moral: string;
  coverMotif: string;
  paragraphs: string[];
  questions: SeedQuestion[];
}

export const SEED_STORIES: SeedStory[] = [
  // GRADE 1
  {
    title: "The Little Blue Sparrow's Nest",
    language: 'en',
    grade: 1,
    theme: 'Kindness & Sharing',
    readingMinutes: 3,
    summary: 'A small blue sparrow shares dry twigs with a shivering squirrel before the spring rain arrives.',
    moral: 'Sharing even a small gift can keep a friend warm and safe.',
    coverMotif: 'sparrow',
    paragraphs: [
      'High in the olive tree outside the schoolyard, Pip the little blue sparrow was building a neat round nest. Every morning he carried soft moss and thin dry twigs in his beak.',
      'Dark gray clouds rolled over the hills. Soon, cool raindrops began to tap on the green leaves. Pip tucked his wings and hopped under the thickest branch.',
      'Below him sat Milo, a young brown squirrel whose tail was soaked. Milo had forgotten to gather leaves for his tree hollow before the storm started.',
      'Pip looked at his warm, dry nest. He picked up half of his soft moss and dropped it gently into Milo’s paws. Together they lined Milo’s hollow just in time, and when the sun returned, Milo brought Pip two sweet pine nuts to say thank you.'
    ],
    questions: [
      {
        prompt: 'Where did Pip build his nest?',
        options: ['In an olive tree', 'Under a park bench', 'Inside a red barn', 'Beside a quiet river'],
        correctIndex: 0,
        explanation: 'The story begins with Pip building his neat round nest high in the olive tree.'
      },
      {
        prompt: 'Why was Milo the squirrel shivering?',
        options: ['He lost his acorn basket', 'He forgot to line his tree hollow before the rain', 'He climbed too high', 'He was afraid of the wind'],
        correctIndex: 1,
        explanation: 'Milo had forgotten to gather dry leaves for his hollow before the rain arrived.'
      },
      {
        prompt: 'How did Pip help his friend?',
        options: ['He sang a loud song', 'He flew away to find a cave', 'He shared half of his soft moss', 'He built a roof out of stones'],
        correctIndex: 2,
        explanation: 'Pip picked up half of his soft moss and dropped it into Milo’s paws.'
      },
      {
        prompt: 'What did Milo bring Pip after the sun came out?',
        options: ['Two sweet pine nuts', 'A shiny blue feather', 'Three green leaves', 'A pebble from the stream'],
        correctIndex: 0,
        explanation: 'Milo brought Pip two sweet pine nuts to thank him for sharing.'
      }
    ]
  },
  {
    title: 'عصفور الحديقة الصغير',
    language: 'ar',
    grade: 1,
    theme: 'التعاون والمشاركة',
    readingMinutes: 3,
    summary: 'عصفور صغير يتعاون مع النملة والفراشة لحماية بذرة زهرة جميلة من المطر.',
    moral: 'التعاون بين الأصدقاء يجعل العمل الصعب سهلاً وممتعاً.',
    coverMotif: 'garden',
    paragraphs: [
      'في صباحٍ مشرق داخل حديقة المدرسة، وجد العصفورُ تامر بذرةً صغيرةً تحت شجرة الليمون. أراد تامر أن يزرع البذرة لتصبح زهرةً جميلة.',
      'فجأةً، هبّت ريحٌ باردة، وتجمّعت الغيوم في السماء. خاف تامر أن يجرف المطرُ البذرة قبل أن تغوص في التراب.',
      'اقتربت النملة النشيطة والفراشة اللطيفة وقالتا: لا تقلق يا تامر، سنساعدك حالاً! حفرت النملة حفرةً صغيرةً، ووضع تامر البذرة فيها برفق.',
      'غطّى الأصدقاء البذرة بالتراب الدافئ قبل نزول المطر. وبعد أيام قليلة، تفتّحت زهرةٌ صفراءُ جميلةٌ أسعدت الجميع.'
    ],
    questions: [
      {
        prompt: 'أين وجد العصفور تامر البذرة الصغيرة؟',
        options: ['تحت شجرة الليمون', 'فوق سطح المنزل', 'بجانب البحر', 'داخل الصف'],
        correctIndex: 0,
        explanation: 'وجد تامر البذرة الصغيرة تحت شجرة الليمون في حديقة المدرسة.'
      },
      {
        prompt: 'ممن طلب تامر المساعدة أو من ساعده؟',
        options: ['القطة والكلب', 'النملة والفراشة', 'السنجاب والأرنب', 'النحلة والسمكة'],
        correctIndex: 1,
        explanation: 'تقدّمت النملة النشيطة والفراشة اللطيفة لمساعدة تامر.'
      },
      {
        prompt: 'ماذا فعلت النملة لمساعدة تامر؟',
        options: ['جلبت الماء', 'حفرت حفرة صغيرة في التراب', 'أبعدت الغيوم', 'أكلت البذرة'],
        correctIndex: 1,
        explanation: 'حفرت النملة حفرة صغيرة ليضع تامر البذرة فيها.'
      },
      {
        prompt: 'ما لون الزهرة التي تفتّحت في النهاية؟',
        options: ['حمراء', 'زرقاء', 'صفراء', 'بيضاء'],
        correctIndex: 2,
        explanation: 'تفتّحت زهرة صفراء جميلة بعد أيام قليلة.'
      }
    ]
  },

  // GRADE 2
  {
    title: 'Maya and the Missing Paintbrush',
    language: 'en',
    grade: 2,
    theme: 'Honesty & Creativity',
    readingMinutes: 3,
    summary: 'When Maya loses her favorite art brush before the class mural, she discovers the power of asking kindly and creating together.',
    moral: 'Speaking up honestly helps friends solve problems together.',
    coverMotif: 'palette',
    paragraphs: [
      'Friday was mural day in Grade 2. Maya packed her apron and reached into her art pouch for her favorite wide blue brush, the one that painted smooth ocean waves.',
      'Her pouch was empty! Maya checked under her desk, inside her backpack, and along the hallway rug, but the brush was nowhere to be found.',
      'At first, Maya felt shy about telling Ms. Nadia. She worried she would slow down her table group. Finally, she took a deep breath and explained what had happened.',
      'Ms. Nadia smiled and opened the supply cabinet. Better yet, Maya’s desk partner Karim offered to share his sponge brush while they painted the sky. The mural turned out brighter than Maya had imagined.'
    ],
    questions: [
      {
        prompt: 'What special event was happening in Grade 2 on Friday?',
        options: ['Science fair', 'Mural day', 'Sports race', 'Spelling bee'],
        correctIndex: 1,
        explanation: 'Friday was mural day in Grade 2.'
      },
      {
        prompt: 'Which item was missing from Maya’s pouch?',
        options: ['Her green scissors', 'Her wide blue paintbrush', 'Her sketchbook', 'Her silver pencil'],
        correctIndex: 1,
        explanation: 'Maya could not find her favorite wide blue paintbrush.'
      },
      {
        prompt: 'How did Maya solve her problem?',
        options: ['She hid under her desk', 'She went home early', 'She spoke honestly to Ms. Nadia', 'She painted with her shoes'],
        correctIndex: 2,
        explanation: 'Maya took a deep breath and honestly told Ms. Nadia what happened.'
      },
      {
        prompt: 'How did Karim help Maya?',
        options: ['He shared his sponge brush with her', 'He drew a map', 'He washed the floor', 'He lent her his lunchbox'],
        correctIndex: 0,
        explanation: 'Karim kindly offered to share his sponge brush while they painted.'
      }
    ]
  },
  {
    title: 'سلمى والكتاب السحري',
    language: 'ar',
    grade: 2,
    theme: 'حب القراءة والخيال',
    readingMinutes: 4,
    summary: 'تكتشف سلمى في مكتبة جدها كتاباً يأخذها بخيالها في رحلة بين الكواكب والبحار.',
    moral: 'القراءة تفتح لنا أبواباً واسعة إلى عوالم المعرفة والخيال.',
    coverMotif: 'book',
    paragraphs: [
      'في عطلة نهاية الأسبوع، زارت سلمى بيت جدّها في القرية. كانت تحبّ الجلوس في غرفة المكتبة الهادئة ذات الرفوف الخشبية الطويلة.',
      'لفت نظرها كتابٌ قديمٌ غلافه أخضر عليه رسمة نجمة لامعة. عندما فتحته، شعرت كأنّ الصور تنبض بالحياة أمام عينيها.',
      'في الصفحة الأولى قرأت عن حوتٍ أزرق يسبح في أعماق المحيط، وفي الصفحة التالية سافرت بخيالها إلى كوكبٍ تدور حوله أقمارٌ فضية.',
      'عندما ناداها جدها لتناول الغداء، ابتسم وقال: هذا هو سرّ الكتب يا سلمى، كلّ صفحة تقرئينها تأخذك في مغامرة جديدة.'
    ],
    questions: [
      {
        prompt: 'أين كانت غرفة المكتبة التي أحبتها سلمى؟',
        options: ['في بيت جدّها', 'في محطة القطار', 'في الحديقة العامة', 'في المتجر'],
        correctIndex: 0,
        explanation: 'زارت سلمى بيت جدّها وجلست في مكتبته الهادئة.'
      },
      {
        prompt: 'ما لون غلاف الكتاب الذي اختارته سلمى؟',
        options: ['أحمر', 'أخضر', 'أسود', 'رمادي'],
        correctIndex: 1,
        explanation: 'كان غلاف الكتاب أخضر وعليه رسمة نجمة لامعة.'
      },
      {
        prompt: 'ماذا رأت سلمى في الصفحة الأولى من الكتاب؟',
        options: ['جبل ثلج', 'حوتاً أزرق في المحيط', 'سيارة سباق', 'قطاراً سريعاً'],
        correctIndex: 1,
        explanation: 'قرأت في الصفحة الأولى عن حوت أزرق يسبح في أعماق المحيط.'
      },
      {
        prompt: 'ما الدرس الذي أخبرها به جدّها؟',
        options: ['أن اللعب أفضل من القراءة', 'أن الكتب القديمة ثقيلة', 'أن القراءة تأخذنا في مغامرات جديدة', 'أن الغرفة تحتاج إلى إضاءة'],
        correctIndex: 2,
        explanation: 'قال جدها إن كل صفحة تقرؤها تأخذها في مغامرة جديدة.'
      }
    ]
  },

  // GRADE 3
  {
    title: "The Clockmaker's Secret Garden",
    language: 'en',
    grade: 3,
    theme: 'Patience & Observation',
    readingMinutes: 4,
    summary: 'Young Rami helps his grandfather repair a brass sundial and learns how sunlight measures time across the seasons.',
    moral: 'Careful observation reveals quiet wonders hiding in everyday things.',
    coverMotif: 'compass',
    paragraphs: [
      'Behind Grandfather’s watch shop lay a narrow stone courtyard covered in climbing jasmine. In the center stood a weathered brass sundial that had not been cleaned in twenty years.',
      'Rami asked why a clockmaker kept a stone clock with no gears or batteries. Grandfather handed him a soft cloth and said, "Polish the numbers first, then watch the shadow."',
      'At nine o’clock, the pointer’s shadow fell sharply across the Roman numeral IX. By noon, it had shortened and crept steadily toward XII as the sun climbed above the tiled roof.',
      'Rami realized that patience was the secret ingredient in every clock. Whether guided by tiny brass springs or the steady movement of the sun, time rewarded those who took care to notice it.'
    ],
    questions: [
      {
        prompt: 'What stood in the center of Grandfather’s courtyard?',
        options: ['A wooden windmill', 'A weathered brass sundial', 'A marble fountain', 'A glass greenhouse'],
        correctIndex: 1,
        explanation: 'A weathered brass sundial stood in the center of the courtyard.'
      },
      {
        prompt: 'What did Grandfather ask Rami to do before watching the shadow?',
        options: ['Water the jasmine', 'Wind a pocket watch', 'Polish the numbers with a soft cloth', 'Paint the stone wall'],
        correctIndex: 2,
        explanation: 'Grandfather told Rami to polish the numbers first and then watch the shadow.'
      },
      {
        prompt: 'What happened to the shadow between nine o’clock and noon?',
        options: ['It disappeared completely', 'It shortened and moved toward XII', 'It turned bright green', 'It stayed on IX all day'],
        correctIndex: 1,
        explanation: 'By noon, the shadow shortened and crept toward XII as the sun rose.'
      },
      {
        prompt: 'What lesson did Rami learn from the sundial?',
        options: ['Patience and careful observation reveal how things work', 'Sundials only work in winter', 'Batteries are stronger than sunlight', 'Clocks should never be cleaned'],
        correctIndex: 0,
        explanation: 'Rami learned that patience and careful observation reveal quiet wonders.'
      }
    ]
  },
  {
    title: 'سرّ البستان القديم',
    language: 'ar',
    grade: 3,
    theme: 'الصبر والاهتمام بالطبيعة',
    readingMinutes: 4,
    summary: 'يكتشف طارق وأخته لين كيف تعود الحياة إلى بستان جاف بالعناية المنتظمة والماء.',
    moral: 'الاهتمام المستمر والصبر يحولان المكان المهمل إلى واحة نابضة بالحياة.',
    coverMotif: 'garden',
    paragraphs: [
      'في طرف الحيّ كان هناك بستانٌ صغيرٌ جفّت تربته بعد صيفٍ طويل. مرّ طارق وأخته لين من أمامه وقرّرا أن يعيدا إليه الخضرة.',
      'في الأسبوع الأول، نظّفا الممرّات من الأغصان اليابسة، وقلّبا التربة برفق ثم غرسا شتلات النعناع والريحان.',
      'سقى الطفلان البستان كلّ مساء بكمية معتدلة من الماء، وراقبا البراعم الصغيرة وهي تكبر يوماً بعد يوم.',
      'بعد شهرٍ واحد، امتلأ البستان برائحة النعناع، وعادت النحلات والفراشات لتحلّق فوق الأزهار الجديدة.'
    ],
    questions: [
      {
        prompt: 'ماذا قرر طارق وأخته لين عندما رأيا البستان الجاف؟',
        options: ['بناء ملعب فيه', 'إعادة الخضرة والحياة إليه', 'بيع التربة', 'إغلاق الباب الخشبي'],
        correctIndex: 1,
        explanation: 'قرّر الطفلان أن يعيدا الخضرة والحياة إلى البستان الصغير.'
      },
      {
        prompt: 'ما النباتات التي غرسها الطفلان؟',
        options: ['النخيل والتفاح', 'النعناع والريحان', 'القمح والشعير', 'الصبار والزيتون'],
        correctIndex: 1,
        explanation: 'غرس طارق ولين شتلات النعناع والريحان.'
      },
      {
        prompt: 'متى كانا يسقيان البستان؟',
        options: ['مرّة في السنة', 'كلّ مساء باعتدال', 'عند منتصف الليل فقط', 'في فصل الشتاء فقط'],
        correctIndex: 1,
        explanation: 'سقى الطفلان البستان كل مساء بكمية معتدلة من الماء.'
      },
      {
        prompt: 'ما النتيجة التي ظهرت بعد شهر واحد؟',
        options: ['جفّت الشتلات', 'امتلأ البستان بالرائحة الزكية وعادت الفراشات', 'هربت الطيور', 'تغيّر لون السور'],
        correctIndex: 1,
        explanation: 'امتلأ البستان برائحة النعناع وعادت النحلات والفراشات.'
      }
    ]
  },

  // GRADE 4
  {
    title: 'Cedar Ridge Weather Station',
    language: 'en',
    grade: 4,
    theme: 'Curiosity & Teamwork',
    readingMinutes: 5,
    summary: 'Fourth-graders build a rooftop anemometer and rain gauge, turning daily measurements into a school forecast board.',
    moral: 'Consistent data and teamwork turn simple curiosity into real science.',
    coverMotif: 'compass',
    paragraphs: [
      'Every morning at LIC Adam Academy, fourth-graders checked the sky above Cedar Ridge before homeroom. Mr. Tareq challenged the class to stop guessing the weather and start measuring it.',
      'Divided into three teams, the students built a spinning paper-cup anemometer for wind speed, a clear millimeter rain gauge, and a shaded thermometer box.',
      'For the first three days, the wind spinner barely turned. Then on Thursday afternoon, a cool mountain breeze swept through the valley, spinning the cups twenty-four times in thirty seconds.',
      'By recording every reading in a shared ledger, the class predicted Friday’s afternoon shower hours before the clouds arrived. The principal invited them to post their daily forecast near the main courtyard.'
    ],
    questions: [
      {
        prompt: 'What challenge did Mr. Tareq give the fourth-grade class?',
        options: ['To paint clouds on canvas', 'To measure the weather instead of guessing it', 'To memorize mountain names', 'To build a solar car'],
        correctIndex: 1,
        explanation: 'Mr. Tareq challenged the students to stop guessing and start measuring the weather.'
      },
      {
        prompt: 'Which instrument did the students make out of paper cups?',
        options: ['A barometer', 'A thermometer', 'An anemometer for wind speed', 'A compass'],
        correctIndex: 2,
        explanation: 'They built a spinning paper-cup anemometer to measure wind speed.'
      },
      {
        prompt: 'Why was the thermometer kept in a shaded box?',
        options: ['To keep birds away', 'Because direct sunlight can skew air temperature readings', 'To hide it from the principal', 'To collect rainwater inside it'],
        correctIndex: 1,
        explanation: 'A shaded thermometer box protects the thermometer from direct sunlight so air temperature is accurate.'
      },
      {
        prompt: 'What did the class achieve by keeping a daily ledger?',
        options: ['They stopped the wind', 'They predicted Friday’s afternoon shower early', 'They won a trophy in another city', 'They cancelled recess'],
        correctIndex: 1,
        explanation: 'Their recorded measurements helped them predict Friday’s afternoon shower hours before it arrived.'
      }
    ]
  },
  {
    title: 'رحلة إلى جبل الأرز',
    language: 'ar',
    grade: 4,
    theme: 'العمل الجماعي وحب الوطن',
    readingMinutes: 5,
    summary: 'خلال رحلة مدرسية إلى غابة الأرز، يتعلّم التلاميذ كيف تصمد الأشجار العتيقة معاً أمام العواصف.',
    moral: 'التجذّر في الأرض والتآزر يصنعان القوة والثبات.',
    coverMotif: 'cedar',
    paragraphs: [
      'انطلقت حافلة الصف الرابع في صباح ربيعيّ نحو جبال الأرز الشامخة. كانت نسمات الهواء النقيّ ترحّب بالتلاميذ وهم ينظرون إلى القمم الخضراء.',
      'رافقهم المرشدُ البيئيّ الأستاذ سامي، وأشار إلى شجرة أرز ضخمة يتجاوز عمرها مئات السنين. سألت نور: كيف بقيت هذه الشجرة صامدةً كل هذا الزمن؟',
      'ابتسم الأستاذ سامي وقال: انظروا إلى جذورها العميقة، وإلى الأشجار المحيطة بها. إنّها تتشارك حماية التربة وتصدّ الرياح القوية معاً.',
      'دوّن التلاميذ ملاحظاتهم في دفاترهم، وتعاهدوا على حماية البيئة وزراعة شتلة صغيرة في ساحة المدرسة عند عودتهم.'
    ],
    questions: [
      {
        prompt: 'إلى أين انطلقت رحلة الصف الرابع؟',
        options: ['إلى الصحراء', 'إلى جبال الأرز', 'إلى الميناء البحري', 'إلى المتحف العلمي'],
        correctIndex: 1,
        explanation: 'انطلقت حافلة الصف الرابع نحو جبال الأرز الشامخة.'
      },
      {
        prompt: 'من رافق التلاميذ وشرح لهم عن الأشجار؟',
        options: ['المرشد البيئي الأستاذ سامي', 'سائق الحافلة', 'حارس المتحف', 'طبيب القرية'],
        correctIndex: 0,
        explanation: 'رافقهم المرشد البيئي الأستاذ سامي.'
      },
      {
        prompt: 'ما سرّ صمود شجرة الأرز لمئات السنين كما شرح المرشد؟',
        options: ['ارتفاعها فقط', 'جذورها العميقة وتعاون الأشجار معاً ضد الرياح', 'وجود سور حولها', 'قربها من الشارع'],
        correctIndex: 1,
        explanation: 'تصمد بفضل جذورها العميقة وتشارك الأشجار في حماية التربة وصدّ الرياح.'
      },
      {
        prompt: 'ماذا تعاهد التلاميذ أن يفعلوا عند عودتهم إلى المدرسة؟',
        options: ['زراعة شتلة صغيرة وحماية البيئة', 'تنظيم مسابقة رسم فقط', 'كتابة رسالة قصيرة', 'جمع الحجارة'],
        correctIndex: 0,
        explanation: 'تعاهدوا على حماية البيئة وزراعة شتلة صغيرة في ساحة المدرسة.'
      }
    ]
  },

  // GRADE 5
  {
    title: 'The Lanterns of Old Beirut',
    language: 'en',
    grade: 5,
    theme: 'Heritage & Generosity',
    readingMinutes: 5,
    summary: 'During a neighborhood power outage, Zeina and her elderly neighbor repair vintage brass lanterns to light up the whole street.',
    moral: 'Preserving skills from older generations brings light to the entire community.',
    coverMotif: 'lantern',
    paragraphs: [
      'A sudden coastal storm knocked out the streetlights along Olive Lane just as dusk settled over the stone balconies. Families stepped outside holding small phone flashlights.',
      'Next door, Uncle Fouad opened his workshop window and held up a gleaming brass lantern with stained-glass panes. "Come help me trim the wicks, Zeina," he called out.',
      'Zeina carefully polished each glass panel while Uncle Fouad showed her how to adjust the cotton wick so the flame burned steady and bright without smoking.',
      'Soon, six warm lanterns hung along the balcony railings of Olive Lane. Neighbors brought chairs outside, shared warm tea and stories, and realized the storm had given them an unforgettable evening together.'
    ],
    questions: [
      {
        prompt: 'What caused Olive Lane to become dark at dusk?',
        options: ['Everyone went to sleep early', 'A coastal storm knocked out the streetlights', 'The moon was covered by fog', 'The shops closed for a holiday'],
        correctIndex: 1,
        explanation: 'A coastal storm knocked out the streetlights along Olive Lane.'
      },
      {
        prompt: 'What did Uncle Fouad bring from his workshop?',
        options: ['A solar battery', 'Vintage brass lanterns with glass panes', 'A box of candles', 'An electric generator'],
        correctIndex: 1,
        explanation: 'Uncle Fouad brought gleaming brass lanterns with stained-glass panes.'
      },
      {
        prompt: 'Why did Uncle Fouad carefully adjust the cotton wick?',
        options: ['To make the lantern heavier', 'So the flame burned steady without smoking', 'To change the glass color', 'To cool down the brass'],
        correctIndex: 1,
        explanation: 'Adjusting the wick helped the flame burn steady and bright without smoking.'
      },
      {
        prompt: 'How did the neighborhood respond to the hanging lanterns?',
        options: ['They stayed locked indoors', 'They gathered outside to share tea and stories', 'They drove to another town', 'They turned off the lanterns'],
        correctIndex: 1,
        explanation: 'Neighbors brought chairs outside and shared warm tea and stories under the lanterns.'
      }
    ]
  },
  {
    title: 'فوانيس الحي العتيق',
    language: 'ar',
    grade: 5,
    theme: 'الكرم واحترام الجيران',
    readingMinutes: 5,
    summary: 'يجتمع أهل الحيّ في أمسية عاصفة لتبادل المساعدة وإضاءة البيوت بالفوانيس التراثية.',
    moral: 'التكافل بين الجيران يحوّل الصعاب إلى ذكريات دافئة.',
    coverMotif: 'lantern',
    paragraphs: [
      'مع غروب الشمس واشتداد العاصفة، انقطعت الكهرباء عن حارة الياسمين ذات البيوت الحجرية القديمة.',
      'بادر العمّ فؤاد إلى إخراج مجموعة من الفوانيس النحاسية التي كان يصنعها في شبابه، وطلب من ابن جاره كريم مساعدته في تنظيف الزجاج.',
      'علّق الاثنان الفوانيس على الشرفات، ووزّعا الباقي على بيوت الجيران وخاصةً كبار السنّ كي لا يشعر أحد بالوحدة أو الظلام.',
      'أحسّ الجميع بدفء التضامن، وتبادلوا الأحاديث اللطيفة والشاي الساخن حتى عادت الأنوار عند منتصف الليل.'
    ],
    questions: [
      {
        prompt: 'ماذا حدث في حارة الياسمين عند غروب الشمس؟',
        options: ['هطلت الثلوج بكثافة', 'انقطعت الكهرباء بسبب العاصفة', 'أُقيم مهرجان كبير', 'انكسرت نافذة'],
        correctIndex: 1,
        explanation: 'انقطعت الكهرباء عن حارة الياسمين مع اشتداد العاصفة.'
      },
      {
        prompt: 'كيف ساعد كريم العمّ فؤاد؟',
        options: ['ساعده في تنظيف زجاج الفوانيس وتوزيعها', 'اشترى مصابيح جديدة من السوق', 'اتصل بمحطة الإطفاء', 'أصلح عمود الكهرباء'],
        correctIndex: 0,
        explanation: 'ساعد كريم العمّ فؤاد في تنظيف الزجاج وتعليق الفوانيس وتوزيعها.'
      },
      {
        prompt: 'على من ركّزا في توزيع الفوانيس الإضافية؟',
        options: ['على المتاجر المغلقة', 'على بيوت الجيران وكبار السنّ', 'على المدارس البعيدة', 'على المارة في الطريق العام'],
        correctIndex: 1,
        explanation: 'وزّعا الفوانيس على بيوت الجيران وخاصة كبار السنّ.'
      },
      {
        prompt: 'ما الفكرة الأساسية التي تعلّمها القارئ من القصة؟',
        options: ['الاحتفاظ بالأشياء القديمة للبيع', 'التكافل بين الجيران يخفف الصعاب', 'السهر الطويل مفيد', 'العواصف تأتي في الصيف فقط'],
        correctIndex: 1,
        explanation: 'التكافل والتضامن بين الجيران يحوّلان الأوقات الصعبة إلى ذكريات دافئة.'
      }
    ]
  },

  // GRADE 6
  {
    title: 'A Bridge Across the River',
    language: 'en',
    grade: 6,
    theme: 'Empathy & Problem-Solving',
    readingMinutes: 5,
    summary: 'Two rival village schools learn to cooperate when floodwaters wash away the wooden footbridge they both rely on.',
    moral: 'Shared challenges often reveal that cooperation achieves more than competition.',
    coverMotif: 'bridge',
    paragraphs: [
      'For years, Northbank and Southbank Schools competed fiercely in debate, chess, and track. The narrow wooden footbridge over the Litani stream was the only path connecting the two neighborhoods.',
      'After three days of heavy mountain rain, the swollen stream swept the old planks downstream. Suddenly, Northbank students could not reach the library, and Southbank students could not reach the sports field.',
      'Instead of waiting months for a contractor, the sixth-grade student councils from both schools met on opposite banks and sketched a sturdy temporary truss bridge using donated cedar beams.',
      'Working side by side on Saturday morning, engineers’ parents and students bolted the beams into place. When they walked across from both sides and met in the middle, the rivalry turned into a lasting partnership.'
    ],
    questions: [
      {
        prompt: 'What connected Northbank and Southbank neighborhoods before the storm?',
        options: ['A stone tunnel', 'A narrow wooden footbridge', 'A ferry boat', 'A cable car'],
        correctIndex: 1,
        explanation: 'A narrow wooden footbridge over the stream connected both neighborhoods.'
      },
      {
        prompt: 'How did losing the bridge affect both schools?',
        options: ['Neither school could reach important shared facilities', 'Only Northbank lost electricity', 'Both schools closed for the winter', 'The river dried up'],
        correctIndex: 0,
        explanation: 'Northbank students lost access to the library, and Southbank students could not reach the sports field.'
      },
      {
        prompt: 'Who initiated the plan to build a temporary bridge?',
        options: ['The town mayor alone', 'Sixth-grade student councils from both schools', 'A visiting sports referee', 'A radio announcer'],
        correctIndex: 1,
        explanation: 'The sixth-grade student councils from both schools met and sketched the plan.'
      },
      {
        prompt: 'What changed between the two schools by the end of the story?',
        options: ['They stopped playing sports', 'Their rivalry turned into a partnership', 'They moved to new buildings', 'They built a taller fence'],
        correctIndex: 1,
        explanation: 'Building the bridge together transformed their rivalry into a lasting partnership.'
      }
    ]
  },
  {
    title: 'جسر فوق النهر',
    language: 'ar',
    grade: 6,
    theme: 'التسامح وحل الخلافات',
    readingMinutes: 5,
    summary: 'مشكلة بيئية تجمع قريتين متجاورتين لبناء جسر متين وممرّ آمن للطلاب.',
    moral: 'الحوار والتفاهم يحوّلان الخلاف إلى تعاون مثمر.',
    coverMotif: 'bridge',
    paragraphs: [
      'فصلَ نهرٌ متدفّق بين ضفّتين تضمّان مدرستين متنافستين في المسابقات الرياضية والثقافية.',
      'ذات شتاءٍ غزير الأمطار، جرفت المياه الجسرَ الخشبيّ القديم، فتوقّف وصول الطلبة إلى المكتبة المشتركة في الضفة المقابلة.',
      'دعا طلبة الصف السادس في المدرستين إلى اجتماعٍ مشترك، ووضعوا خطّةً عمليةً لبناء جسرٍ مؤقت آمن بمساعدة أولياء الأمور والمهندسين.',
      'ومع وضع آخر لوح خشبيّ في مكانه، تصافح الفريقان في منتصف الجسر، وأدرك الجميع أنّ المصلحة المشتركة تجمع القلوب.'
    ],
    questions: [
      {
        prompt: 'ماذا جرفت مياه النهر في فصل الشتاء؟',
        options: ['قوارب الصيد', 'الجسر الخشبي القديم', 'أبواب المدرسة', 'أشجار التفاح'],
        correctIndex: 1,
        explanation: 'جرفت مياه النهر الجسر الخشبي القديم.'
      },
      {
        prompt: 'ما المكان الذي تعذّر وصول الطلبة إليه؟',
        options: ['السوق الأسبوعي', 'المكتبة المشتركة', 'محطة الحافلات', 'الملعب المغلق'],
        correctIndex: 1,
        explanation: 'توقّف وصول الطلبة إلى المكتبة المشتركة في الضفة المقابلة.'
      },
      {
        prompt: 'من دعا إلى الاجتماع المشترك لحل الأزمة؟',
        options: ['طلبة الصف السادس في المدرستين', 'حارس المكتبة', 'المزارعون فقط', 'شرطة المرور'],
        correctIndex: 0,
        explanation: 'دعا طلبة الصف السادس في المدرستين إلى الاجتماع المشترك.'
      },
      {
        prompt: 'ما دلالة تصافح الفريقين في منتصف الجسر؟',
        options: ['نهاية العام الدراسي', 'تحوّل التنافس إلى تعاون ومصلحة مشتركة', 'افتتاح مسابقة جري', 'بداية العطلة الصيفية'],
        correctIndex: 1,
        explanation: 'أظهر التصافح أنّ التعاون والمصلحة المشتركة يجمعان الجميع.'
      }
    ]
  },

  // GRADE 7
  {
    title: 'The Observatory on Pine Hill',
    language: 'en',
    grade: 7,
    theme: 'Perseverance & Discovery',
    readingMinutes: 6,
    summary: 'Lina restores an abandoned school telescope mount and maps lunar craters with patience and mathematical precision.',
    moral: 'Setbacks in discovery are invitations to refine your method, not reasons to quit.',
    coverMotif: 'stars',
    paragraphs: [
      'When Lina joined the Grade 7 astronomy club, the school’s brass refractor telescope sat inside a dusty wooden crate. Its tripod hinge was bent, causing every view of the Moon to drift rapidly out of frame.',
      'For two weeks, Lina spent her afternoons measuring gear teeth and sketching alignment wedges. Her first wooden shim cracked under the weight of the tube, leaving her frustrated as the full moon approached.',
      'Instead of giving up, she asked the metalworking teacher to help mill a thin aluminum collar. Combined with careful counterweight balancing, the telescope finally held steady on the crater Tycho.',
      'That clear Thursday evening, twenty students lined up to trace the jagged shadows along the lunar ridge. Lina realized that scientific wonder rarely arrives without persistence behind the scenes.'
    ],
    questions: [
      {
        prompt: 'Why was the astronomy club’s telescope unusable at first?',
        options: ['The lens was missing', 'A bent tripod hinge made objects drift out of frame', 'The dome roof was locked', 'It had no eyepiece'],
        correctIndex: 1,
        explanation: 'A bent tripod hinge caused every view of the Moon to drift rapidly out of frame.'
      },
      {
        prompt: 'What happened to Lina’s first repair attempt?',
        options: ['The wooden shim cracked under the tube’s weight', 'She lost the brass screws', 'The telescope fell off the roof', 'Rain ruined the mirror'],
        correctIndex: 0,
        explanation: 'Her first wooden shim cracked under the weight of the telescope tube.'
      },
      {
        prompt: 'How did she finally stabilize the telescope?',
        options: ['By gluing the legs shut', 'By milling an aluminum collar and balancing counterweights', 'By holding it by hand', 'By using a smaller camera'],
        correctIndex: 1,
        explanation: 'She worked with the metalworking teacher to mill an aluminum collar and balanced the counterweights.'
      },
      {
        prompt: 'What broader truth did Lina discover through this project?',
        options: ['Astronomy only works in summer', 'Persistence behind the scenes makes scientific discovery possible', 'Aluminum is heavier than brass', 'Clubs should meet less often'],
        correctIndex: 1,
        explanation: 'Lina learned that scientific wonder depends on patient persistence behind the scenes.'
      }
    ]
  },
  {
    title: 'مرصد النجوم على التلة',
    language: 'ar',
    grade: 7,
    theme: 'المثابرة والشغف بالعلم',
    readingMinutes: 6,
    summary: 'تُصلح ليلى تلسكوب النادي العلمي بعد عدة محاولات فاشلة وتنجح في رصد فوهات القمر لزملائها.',
    moral: 'الفشل الأولي خطوة طبيعية في طريق الإتقان والاكتشاف العلمي.',
    coverMotif: 'stars',
    paragraphs: [
      'في نادي الفلك المدرسي، وجدت ليلى تلسكوباً قديماً مهجوراً بسبب خللٍ في حامل التوازن الخاص به، مما كان يمنع تثبيت العدسة نحو السماء.',
      'حاولت في البداية تثبيته بقطعة خشبية، لكنّها انكسرت تحت ثقل الأنبوب المعدني قبل ليلة اكتمال القمر بأيام قليلة.',
      'لم تستسلم ليلى؛ بل استشارت معلم الفيزياء وصمّمت معه حلقةً معدنيةً دقيقةً مع ثقلٍ موازن أعاد للتلسكوب استقراره الكامل.',
      'وفي مساء الخميس الصافي، اصطفّ الطلبة لمشاهدة تضاريس القمر بوضوح مدهش، فأدركت ليلى أن الصبر العلمي يصنع الإنجاز.'
    ],
    questions: [
      {
        prompt: 'ما المشكلة التي منعت استخدام التلسكوب في البداية؟',
        options: ['كسر في العدسة الأمامية', 'خلل في حامل التوازن', 'ضيق الغرفة', 'غياب الحامل الثلاثي'],
        correctIndex: 1,
        explanation: 'كان هناك خلل في حامل التوازن يمنع تثبيت العدسة.'
      },
      {
        prompt: 'ماذا حدث في محاولة ليلى الأولى لإصلاحه؟',
        options: ['انكسرت القطعة الخشبية تحت ثقل الأنبوب', 'توقفت عن الحضور للنادي', 'تغيّر اتجاه التلسكوب للأسفل', 'فُقدت العدسة'],
        correctIndex: 0,
        explanation: 'انكسرت القطعة الخشبية تحت ثقل الأنبوب المعدني.'
      },
      {
        prompt: 'مع من تعاونت ليلى لإيجاد حل دائم؟',
        options: ['مع معلم الفيزياء', 'مع مدرب السباحة', 'مع أمين المكتبة', 'مع سائق المدرسة'],
        correctIndex: 0,
        explanation: 'استشارت معلم الفيزياء وصمّمت معه حلقة معدنية دقيقة.'
      },
      {
        prompt: 'ما الذي استمتع الطلبة بمشاهدته مساء الخميس؟',
        options: ['سحب المطر', 'تضاريس القمر بوضوح', 'أضواء المدينة', 'حركة الطيور'],
        correctIndex: 1,
        explanation: 'اصطفّ الطلبة لمشاهدة تضاريس القمر بوضوح مدهش.'
      }
    ]
  },

  // GRADE 8
  {
    title: 'Letters in the Library Attic',
    language: 'en',
    grade: 8,
    theme: 'Integrity & Historical Memory',
    readingMinutes: 6,
    summary: 'While cataloging donated books, eighth-graders uncover 1960s school alumni letters and return a cherished keepsake to its rightful family.',
    moral: 'True stewardship means protecting the stories entrusted to our care.',
    coverMotif: 'book',
    paragraphs: [
      'While organizing boxes of donated encyclopedias in the upper archive room, Adam and Farah heard paper crinkle inside a hollow leather binding.',
      'Tucked neatly behind a false spine was a bundle of handwritten letters dated 1964, tied with faded blue ribbon, alongside a silver graduation medal engraved with the initials N.H.',
      'Some classmates suggested framing the medal in the hallway trophy case immediately. Yet Farah noticed a return street address on the oldest envelope and urged the team to check the school alumni register.',
      'Two weeks later, eighty-year-old Dr. Nabil Haddad visited campus to receive his late brother’s letters. Moved by their honesty, he donated a set of modern bilingual literature volumes to the library in gratitude.'
    ],
    questions: [
      {
        prompt: 'Where did Adam and Farah find the bundle of letters?',
        options: ['Under a library desk', 'Inside a hollow leather book binding', 'Behind a chalkboard', 'Inside a gym locker'],
        correctIndex: 1,
        explanation: 'The letters and medal were tucked behind a false spine inside a hollow leather binding.'
      },
      {
        prompt: 'What detail helped Farah trace the owner of the keepsake?',
        options: ['A phone number on the medal', 'A return street address on the oldest envelope', 'A library stamp from last year', 'A photograph in the yearbook'],
        correctIndex: 1,
        explanation: 'Farah noticed a return street address on the oldest envelope and checked the alumni register.'
      },
      {
        prompt: 'Why did Farah disagree with immediately putting the medal in a display case?',
        options: ['The medal was broken', 'She believed it belonged to a living family who might cherish it', 'There was no space in the hallway', 'The letters were unreadable'],
        correctIndex: 1,
        explanation: 'She felt responsible to locate the rightful family using the address and initials.'
      },
      {
        prompt: 'How did Dr. Nabil Haddad thank the students?',
        options: ['He painted the archive room', 'He donated modern bilingual literature books to the library', 'He gave a speech at another school', 'He lent them his car'],
        correctIndex: 1,
        explanation: 'He donated modern bilingual literature volumes to the school library in gratitude.'
      }
    ]
  },
  {
    title: 'رسائل في عليّة المكتبة',
    language: 'ar',
    grade: 8,
    theme: 'الأمانة وحفظ التراث',
    readingMinutes: 6,
    summary: 'يعثر طلاب الصف الثامن أثناء فهرسة الكتب المتبرّع بها على رسائل قديمة ويعيدونها إلى عائلتها بأمانة.',
    moral: 'الأمانة العلمية والأخلاقية تحفظ للناس ذاكرتهم وحقوقهم.',
    coverMotif: 'book',
    paragraphs: [
      'أثناء تطوّع آدم وفرح في ترتيب الكتب المتبرَّع بها في الطابق العلوي للمكتبة، سمعا حفيف أوراقٍ مخبّأةٍ داخل غلافِ مجلّدٍ جلديٍّ سميك.',
      'عثر الاثنان على رزمة رسائلَ مكتوبةٍ بخطٍّ أنيق تعود لعام ١٩٦٤، وإلى جانبها ميداليةٌ فضّية محفورٌ عليها الأحرف الأولى لخريج قديم.',
      'رغم إعجاب الزملاء بجمال الميدالية، أصرّت فرح على تتبّع العنوان المدوّن على المظروف والبحث في سجلّ الخرّيجين لإيصال الأمانة إلى أهلها.',
      'وبعد أسبوعين، زار الطبيب المتقاعد نبيل حداد المدرسة لتسلّم رسائل شقيقه الراحل، وقدّم للمكتبة مجموعةً قيّمةً من القصص العربية والعالمية تقديراً لأمانة الطلبة.'
    ],
    questions: [
      {
        prompt: 'ماذا كان يفعل آدم وفرح عندما عثرا على الرسائل؟',
        options: ['تنظيف ملعب المدرسة', 'ترتيب وفهرسة الكتب المتبرّع بها', 'إعداد مسرحية', 'تصوير فيلم قصير'],
        correctIndex: 1,
        explanation: 'كانا يتطوّعان في ترتيب وفهرسة الكتب المتبرَّع بها في المكتبة.'
      },
      {
        prompt: 'إلى أي عام تعود الرسائل المكتشفة؟',
        options: ['١٩٩٩', '١٩٦٤', '٢٠١٠', '١٩٨٥'],
        correctIndex: 1,
        explanation: 'عادت الرسائل إلى عام ١٩٦٤.'
      },
      {
        prompt: 'ما الموقف الأخلاقي الذي أصرّت عليه فرح؟',
        options: ['بيع الميدالية في المزاد', 'البحث عن صاحبها الحقيقي عبر العنوان وسجل الخرّيجين', 'إخفاء الرسائل في حقيبتها', 'الاحتفاظ بها دون إخبار أحد'],
        correctIndex: 1,
        explanation: 'أصرّت فرح على تتبع العنوان وسجل الخرّيجين لإعادة الأمانة إلى أهلها.'
      },
      {
        prompt: 'كيف عبّر الدكتور نبيل حداد عن امتنانه؟',
        options: ['بإهداء المكتبة مجموعة قصص عربية وعالمية', 'بإقامة حفل رياضي', 'بتغيير اسم القاعة', 'بتقديم تذاكر سفر'],
        correctIndex: 0,
        explanation: 'قدّم للمكتبة مجموعة قيّمة من القصص العربية والعالمية تقديراً لأمانتهم.'
      }
    ]
  },

  // GRADE 9
  {
    title: 'The Quiet Architect of Light',
    language: 'en',
    grade: 9,
    theme: 'Responsibility & Civic Vision',
    readingMinutes: 6,
    summary: 'Ninth-grader Layla redesigns the school courtyard shade and solar study lamps after studying how daylight affects reading focus.',
    moral: 'Thoughtful design listens to how people actually live, study, and share space.',
    coverMotif: 'architecture',
    paragraphs: [
      'Before finals week, ninth-grader Layla noticed that students avoided the west study pergola after three o’clock. Harsh afternoon glare bounced off the pale limestone wall, making pages uncomfortable to read.',
      'Rather than proposing an expensive enclosed building, Layla measured sun angles over five consecutive afternoons and interviewed twelve classmates across Grades 5 through 9 about where they studied best.',
      'Her blueprint combined angled cedar louvers—blocking harsh horizontal rays while welcoming soft northern light—with low-wattage solar reading lamps tucked neatly beneath the bench eaves.',
      'When the academy board approved the student-led renovation, the west pergola became the busiest reading corner on campus, proving that careful listening is the foundation of purposeful design.'
    ],
    questions: [
      {
        prompt: 'Why did students avoid the west study pergola after three o’clock?',
        options: ['It was too far from the cafeteria', 'Harsh afternoon glare bounced off the limestone wall', 'There were no benches', 'The roof leaked constantly'],
        correctIndex: 1,
        explanation: 'Harsh afternoon glare off the limestone wall made pages uncomfortable to read.'
      },
      {
        prompt: 'What research did Layla conduct before drawing her blueprint?',
        options: ['She guessed based on photos', 'She measured sun angles and interviewed twelve classmates', 'She copied a mall food court', 'She ordered lamps online first'],
        correctIndex: 1,
        explanation: 'She measured sun angles for five days and interviewed students from Grades 5 through 9.'
      },
      {
        prompt: 'How did the angled cedar louvers improve the space?',
        options: ['They blocked all air flow', 'They blocked harsh glare while letting in soft northern light', 'They turned the courtyard pitch dark', 'They collected snow'],
        correctIndex: 1,
        explanation: 'The angled louvers blocked harsh horizontal rays while welcoming soft northern light.'
      },
      {
        prompt: 'What principle does Layla’s project illustrate?',
        options: ['Expensive buildings are always better', 'Listening to real needs leads to purposeful design', 'Students should only study indoors', 'Solar lamps replace windows'],
        correctIndex: 1,
        explanation: 'Her project shows that careful listening and measurement lead to effective, thoughtful design.'
      }
    ]
  },
  {
    title: 'مهندس النور الصامت',
    language: 'ar',
    grade: 9,
    theme: 'المسؤولية وبناء المستقبل',
    readingMinutes: 6,
    summary: 'تدرس طالبة في الصف التاسع حركة الشمس لتطوير زاوية مطالعة هادئة ومستدامة في فناء المدرسة.',
    moral: 'التصميم الواعي يبدأ بفهم احتياجات الناس واحترام البيئة المحيطة.',
    coverMotif: 'architecture',
    paragraphs: [
      'لاحظت ليلى في الصف التاسع أنّ الطلبة يتجنّبون مقاعد المطالعة الغربية بعد الساعة الثالثة عصراً بسبب انعكاس أشعة الشمس القوية على الجدار الحجريّ الأبيض.',
      'بدلاً من اقتراح بناء غرفة مغلقة باهظة التكلفة، رصدت ليلى زوايا الشمس خمسة أيام متتالية، واستطلعت آراء زملائها من الصف الخامس حتى التاسع حول بيئة القراءة المثالية.',
      'وضعت تصميماً يجمع بين ألواح الأرز المائلة لكسر الوهج المباشر، ومصابيحَ شمسيةٍ هادئة تحت السقف الخشبي للقراءة المسائية.',
      'وحين اعتمدت إدارة الأكاديمية مشروعها، تحوّلت الزاوية المهجورة إلى أكثر أركان المدرسة حيويةً وهدوءاً للقراءة والبحث.'
    ],
    questions: [
      {
        prompt: 'لماذا كان الطلبة يتجنّبون مقاعد المطالعة الغربية عصراً؟',
        options: ['بسبب الضجيج المستمر', 'بسبب انعكاس أشعة الشمس القوية على الجدار', 'لعدم وجود طاولات', 'لبُعدها عن المكتبة'],
        correctIndex: 1,
        explanation: 'انعكاس أشعة الشمس القوية على الجدار الحجريّ أزعج القارئين.'
      },
      {
        prompt: 'كم يوماً استغرقت ليلى في رصد زوايا الشمس؟',
        options: ['يوماً واحداً', 'خمسة أيام متتالية', 'شهراً كاملاً', 'ثلاث ساعات فقط'],
        correctIndex: 1,
        explanation: 'رصدت ليلى زوايا الشمس خمسة أيام متتالية.'
      },
      {
        prompt: 'ما العنصران الرئيسيان في تصميم ليلى الجديد؟',
        options: ['ستائر بلاستيكية ومراوح', 'ألواح أرز مائلة ومصابيح شمسية', 'جدار زجاجي مغلق ومكيف', 'مظلات ورقية ملونة'],
        correctIndex: 1,
        explanation: 'جمع التصميم بين ألواح الأرز المائلة لكسر الوهج ومصابيح شمسية للقراءة.'
      },
      {
        prompt: 'ماذا يثبت نجاح مشروع ليلى في نهاية القصة؟',
        options: ['أن الاستماع للاحتياجات الواقعية يصنع تصميماً ناجحاً', 'أن القراءة في الفناء مستحيلة', 'أن المشاريع الكبيرة لا تنجح', 'أن المصابيح الشمسية لا تعمل في المدارس'],
        correctIndex: 0,
        explanation: 'نجاح الزاوية يثبت أن الملاحظة الدقيقة والاستماع للناس أساس التصميم الواعي.'
      }
    ]
  }
];

export interface SeedStudentRecord {
  username: string;
  fullName: string;
  grade: number;
  completions: Array<{
    storyIndex: number;
    score: number;
    daysAgo: number;
  }>;
}

export const SEED_SAMPLE_STUDENTS: SeedStudentRecord[] = [
  {
    username: 'omar.g2',
    fullName: 'Omar Mansour',
    grade: 2,
    completions: [
      { storyIndex: 2, score: 4, daysAgo: 5 },
      { storyIndex: 3, score: 3, daysAgo: 2 },
      { storyIndex: 0, score: 4, daysAgo: 1 }
    ]
  },
  {
    username: 'yasmin.g4',
    fullName: 'Yasmin Khoury',
    grade: 4,
    completions: [
      { storyIndex: 6, score: 4, daysAgo: 6 },
      { storyIndex: 7, score: 4, daysAgo: 3 }
    ]
  },
  {
    username: 'karim.g5',
    fullName: 'Karim Darwish',
    grade: 5,
    completions: [
      { storyIndex: 8, score: 3, daysAgo: 4 },
      { storyIndex: 9, score: 4, daysAgo: 1 }
    ]
  },
  {
    username: 'nadia.g7',
    fullName: 'Nadia Salameh',
    grade: 7,
    completions: [
      { storyIndex: 12, score: 4, daysAgo: 7 },
      { storyIndex: 13, score: 4, daysAgo: 3 },
      { storyIndex: 10, score: 3, daysAgo: 2 }
    ]
  },
  {
    username: 'tariq.g9',
    fullName: 'Tariq Haddad',
    grade: 9,
    completions: [
      { storyIndex: 16, score: 4, daysAgo: 4 },
      { storyIndex: 17, score: 3, daysAgo: 1 }
    ]
  }
];
