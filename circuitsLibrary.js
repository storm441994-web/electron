// 50 Educational Circuit Projects for Kids & Young Inventors
// Divided into 5 progressive STEM levels

export const CIRCUIT_LEVELS = [
  {
    id: 1,
    nameAr: 'المستوى 1: مستكشف الشرارة',
    nameEn: 'Level 1: Spark Explorer',
    badge: '⚡',
    badgeNameAr: 'مستكشف الدوائر',
    descAr: 'اكتشف سحر الكهرباء البسيطة، سريان التيار، البطاريات، وإضاءة مصابيح LED بدون تعقيد.',
    color: 'from-amber-400 to-orange-500',
    icon: 'Zap'
  },
  {
    id: 2,
    nameAr: 'المستوى 2: باني لوحة التجارب',
    nameEn: 'Level 2: Breadboard Builder',
    badge: '🧱',
    badgeNameAr: 'مهندس التوصيلات',
    descAr: 'تعلم استخدام لوحة التجارب Breadboard، خلط ألوان RGB، ومفاتيح التحكم والمكثفات.',
    color: 'from-emerald-400 to-teal-600',
    icon: 'Grid'
  },
  {
    id: 3,
    nameAr: 'المستوى 3: سحر الترانزستور والمؤقت 555',
    nameEn: 'Level 3: Analog & 555 Magician',
    badge: '🎛️',
    badgeNameAr: 'ساحر الترانزستور',
    descAr: 'التحكم التلقائي الذكي بالمفاتيح الترانزستورية، ومؤقت الوميض والصفارات الصوتية.',
    color: 'from-cyan-400 to-blue-600',
    icon: 'Cpu'
  },
  {
    id: 4,
    nameAr: 'المستوى 4: عبقري الأردوينو والحساسات',
    nameEn: 'Level 4: Arduino & Smart Sensors',
    badge: '🤖',
    badgeNameAr: 'مبرمج الروبوتات',
    descAr: 'دمج البرمجة المرئية مع المتحكمات وقراءة حساسات المسافة والحرارة وشاشات LCD.',
    color: 'from-violet-500 to-purple-700',
    icon: 'Radio'
  },
  {
    id: 5,
    nameAr: 'المستوى 5: مخترع الأنظمة والروبوتات',
    nameEn: 'Level 5: Master STEM Roboticist',
    badge: '🚀',
    badgeNameAr: 'المخترع العبقري',
    descAr: 'قيادة محركات الروبوتات L293D، أشرطة الإضاءة الذكية NeoPixels، وأنظمة المنزل الذكي IoT.',
    color: 'from-pink-500 to-rose-600',
    icon: 'Rocket'
  }
];

export const CIRCUITS_DATA = [
  // ==========================================
  // LEVEL 1: SPARK EXPLORER (CIRCUITS 1 - 10)
  // ==========================================
  {
    id: 1,
    level: 1,
    titleAr: 'مصباح اليراعة المضيئة (LED مع بطارية قرصية)',
    titleEn: 'The Glowing Firefly (LED + Coin Cell)',
    taglineAr: 'أول دائرة كهربائية تصنعها بيدك!',
    storyAr: 'تخيل أنك تصنع شارة حشرة اليراعة المضيئة لتنير لك أثناء استكشاف الغابة ليلاً!',
    conceptAr: 'القطبية (+ و -) وسريان التيار الكهربائي في حلقة مغلقة من القطب الموجب إلى السالب.',
    difficulty: 'سهل جداً',
    duration: '2 دقيقة',
    videoUrl: '',
    components: [
      { instanceId: 'c1', type: 'coin_cell_3v', x: 220, y: 150, rotation: 0 },
      { instanceId: 'c2', type: 'led_red', x: 420, y: 155, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'pos', toComp: 'c2', toPin: 'anode', color: '#ef4444' },
      { id: 'w2', fromComp: 'c1', fromPin: 'neg', toComp: 'c2', toPin: 'cathode', color: '#1e293b' }
    ],
    animatedSteps: [
      {
        stepNumber: 1,
        titleAr: 'ضع البطارية القرصية 3V',
        descAr: 'اسحب البطارية القرصية وضعها في مساحة العمل. لاحظ الطرف الموجب (+) بالأعلى والسالب (-) بالأسفل.',
        highlightComp: 'c1'
      },
      {
        stepNumber: 2,
        titleAr: 'أضف مصباح الـ LED الأحمر',
        descAr: 'اسحب مصباح الـ LED. تذكر أن الطرف الطويل هو المصعد (+) والطرف القصير هو المهبط (-).',
        highlightComp: 'c2'
      },
      {
        stepNumber: 3,
        titleAr: 'وصل السلك الموجب (أحمر)',
        descAr: 'اضغط على الطرف الموجب للبطارية ثم وصله بالطرف المصعد (+) للمصباح.',
        highlightWire: 'w1'
      },
      {
        stepNumber: 4,
        titleAr: 'وصل السلك السالب (أسود)',
        descAr: 'اضغط على الطرف السالب للبطارية وصله بمهبط المصباح (-) لاكتمال الحلقة واشتعال الضوء!',
        highlightWire: 'w2'
      }
    ],
    simulationBehavior: {
      isClosedLoop: true,
      ledGlow: { c2: 1.0 },
      soundEffect: 'snap'
    }
  },
  {
    id: 2,
    level: 1,
    titleAr: 'الكشاف السري بالزر الضاغط',
    titleEn: 'Secret Handheld Flashlight',
    taglineAr: 'تحكم في تشغيل الضوء متى ما أردت!',
    storyAr: 'اصنع كشافاً يدوياً سرياً يضيء فقط عندما تضغط على الزر لاستكشاف خيمتك المنزلية.',
    conceptAr: 'المفتاح اللحظي (Pushbutton) يقطع الدائرة الكهربائية ويوصلها عند الضغط فقط.',
    difficulty: 'سهل جداً',
    duration: '3 دقائق',
    components: [
      { instanceId: 'c1', type: 'battery_aa_pack', x: 180, y: 150, rotation: 0 },
      { instanceId: 'c2', type: 'pushbutton', x: 370, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'led_green', x: 520, y: 150, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'pos', toComp: 'c2', toPin: 't1a', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 't2a', toComp: 'c3', toPin: 'anode', color: '#22c55e' },
      { id: 'w3', fromComp: 'c3', fromPin: 'cathode', toComp: 'c1', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'ضع حزمة بطاريات 4.5V', descAr: 'حزمة البطاريات توفر الجهد المناسب للدائرة.', highlightComp: 'c1' },
      { stepNumber: 2, titleAr: 'ضع الزر الضاغط والمصباح الأخضر', descAr: 'الزر سيعمل كجسر يمرر الكهرباء عند الضغط.', highlightComp: 'c2' },
      { stepNumber: 3, titleAr: 'وصل الطاقة من البطارية إلى الزر', descAr: 'وصل السلك الأحمر من (+) البطارية إلى مدخل الزر.', highlightWire: 'w1' },
      { stepNumber: 4, titleAr: 'وصل مخرج الزر بالمصباح', descAr: 'وصل سلكاً من مخرج الزر إلى مصعد المصباح (+).', highlightWire: 'w2' },
      { stepNumber: 5, titleAr: 'أكمل المسار إلى سالب البطارية', descAr: 'وصل مهبط المصباح بسالب البطارية (-) واضغط الزر للتجربة!', highlightWire: 'w3' }
    ],
    simulationBehavior: { isClosedLoop: true, interactiveKey: 'c2', ledGlow: { c3: 1.0 } }
  },
  {
    id: 3,
    level: 1,
    titleAr: 'مفتاح الأمان ومقاومة الحماية',
    titleEn: 'Safety Switch & Current Limiter',
    taglineAr: 'احمِ مصباحك من الاحتراق بمقاومة الحماية!',
    storyAr: 'تثبيت مفتاح تشغيل رئيسي في لوحة تحكم مركبة الفضاء لحماية المكونات من التيارات العالية.',
    conceptAr: 'قانون أوم ودور المقاومة الكهربائية (Resistor) في تقليل التيار لحماية العناصر الحساسة.',
    difficulty: 'مبتدئ',
    duration: '3 دقائق',
    components: [
      { instanceId: 'c1', type: 'battery_9v', x: 170, y: 140, rotation: 0 },
      { instanceId: 'c2', type: 'slide_switch', x: 330, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'resistor_220', x: 460, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'led_yellow', x: 590, y: 140, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'pos', toComp: 'c2', toPin: 'common', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'term1', toComp: 'c3', toPin: 'p1', color: '#f59e0b' },
      { id: 'w3', fromComp: 'c3', fromPin: 'p2', toComp: 'c4', toPin: 'anode', color: '#eab308' },
      { id: 'w4', fromComp: 'c4', fromPin: 'cathode', toComp: 'c1', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'ضع بطارية 9V والمفتاح الانزلاقي', descAr: 'المفتاح الانزلاقي يبقى ثابتاً في وضع التشغيل أو الإيقاف.', highlightComp: 'c2' },
      { stepNumber: 2, titleAr: 'أضف مقاومة الحماية 220 أوم', descAr: 'المقاومة تحمي المصباح من احتراق 9V.', highlightComp: 'c3' },
      { stepNumber: 3, titleAr: 'وصل المفتاح بالمقاومة والـ LED', descAr: 'اربط المسار بالأسلاك الملونة.', highlightWire: 'w2' },
      { stepNumber: 4, titleAr: 'أغلق الدائرة بالسالب', descAr: 'شغل المفتاح وشاهد المصباح الأصفر يضيء بأمان!', highlightWire: 'w4' }
    ],
    simulationBehavior: { isClosedLoop: true, switchKey: 'c2', ledGlow: { c4: 1.0 } }
  },
  {
    id: 4,
    level: 1,
    titleAr: 'أضواء الزينة: التوصيل على التوالي',
    titleEn: 'Series Circuit: Dual Holiday Lights',
    taglineAr: 'كيف تقتسم المصابيح جهد البطارية؟',
    storyAr: 'تزيين شجرة العيد بمصابيح متصلة على التوالي، مسار واحد يمر عبر المصباحين معاً!',
    conceptAr: 'في التوصيل على التوالي يتوزع الجهد (V1 + V2 = Vtotal) وإذا انطفأ مصباح ينطفئ الآخر.',
    difficulty: 'مبتدئ',
    duration: '4 دقائق',
    components: [
      { instanceId: 'c1', type: 'battery_9v', x: 180, y: 150, rotation: 0 },
      { instanceId: 'c2', type: 'resistor_220', x: 320, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'led_red', x: 440, y: 140, rotation: 0 },
      { instanceId: 'c4', type: 'led_blue', x: 560, y: 140, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'pos', toComp: 'c2', toPin: 'p1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'p2', toComp: 'c3', toPin: 'anode', color: '#ef4444' },
      { id: 'w3', fromComp: 'c3', fromPin: 'cathode', toComp: 'c4', toPin: 'anode', color: '#3b82f6' },
      { id: 'w4', fromComp: 'c4', fromPin: 'cathode', toComp: 'c1', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تجهيز المكونات على التوالي', descAr: 'ضع المصباح الأحمر والأزرق والمقاومة في صف متتابع.', highlightComp: 'c3' },
      { stepNumber: 2, titleAr: 'ربط المصابيح ببعضها', descAr: 'وصل مهبط المصباح الأحمر بمصعد المصباح الأزرق مباشرة.', highlightWire: 'w3' },
      { stepNumber: 3, titleAr: 'إكمال الدائرة', descAr: 'شاهد كيف يضيء المصباحان معاً في نفس المسار.', highlightWire: 'w4' }
    ],
    simulationBehavior: { isClosedLoop: true, ledGlow: { c3: 0.8, c4: 0.8 } }
  },
  {
    id: 5,
    level: 1,
    titleAr: 'أضواء السيارة المستقلة: التوصيل على التوازي',
    titleEn: 'Parallel Circuit: Independent Headlights',
    taglineAr: 'كل مصباح يحصل على القوة الكاملة!',
    storyAr: 'توصيل كشافات السيارة الأمامية بحيث إذا تلف أحد الكشافين يستمر الآخر في الإنارة بقوة!',
    conceptAr: 'في التوصيل على التوازي يحصل كل فرع على الجهد الكامل للبطارية بشكل مستقل.',
    difficulty: 'مبتدئ',
    duration: '4 دقائق',
    components: [
      { instanceId: 'c1', type: 'battery_aa_pack', x: 160, y: 170, rotation: 0 },
      { instanceId: 'c2', type: 'led_red', x: 380, y: 110, rotation: 0 },
      { instanceId: 'c3', type: 'led_green', x: 380, y: 230, rotation: 0 },
      { instanceId: 'c4', type: 'resistor_220', x: 520, y: 110, rotation: 0 },
      { instanceId: 'c5', type: 'resistor_220', x: 520, y: 230, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'pos', toComp: 'c2', toPin: 'anode', color: '#ef4444' },
      { id: 'w2', fromComp: 'c1', fromPin: 'pos', toComp: 'c3', toPin: 'anode', color: '#ef4444' },
      { id: 'w3', fromComp: 'c2', fromPin: 'cathode', toComp: 'c4', toPin: 'p1', color: '#ef4444' },
      { id: 'w4', fromComp: 'c3', fromPin: 'cathode', toComp: 'c5', toPin: 'p1', color: '#22c55e' },
      { id: 'w5', fromComp: 'c4', fromPin: 'p2', toComp: 'c1', toPin: 'neg', color: '#1e293b' },
      { id: 'w6', fromComp: 'c5', fromPin: 'p2', toComp: 'c1', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'إنشاء فرعين مستقلين', descAr: 'ضع المصباح الأحمر في الفرع العلوي والمصباح الأخضر في الفرع السفلي.', highlightComp: 'c2' },
      { stepNumber: 2, titleAr: 'توزيع القطب الموجب على الفرعين', descAr: 'وصل (+) البطارية بمصعد كلا المصباحين.', highlightWire: 'w1' },
      { stepNumber: 3, titleAr: 'ربط مقاومات الحماية والسالب', descAr: 'أكمل تجميع مسار السالب للفرعين معاً.', highlightWire: 'w5' }
    ],
    simulationBehavior: { isClosedLoop: true, ledGlow: { c2: 1.0, c3: 1.0 } }
  },
  {
    id: 6,
    level: 1,
    titleAr: 'جرس شفرة مورس السرية',
    titleEn: 'Secret Morse Code Buzzer',
    taglineAr: 'أرسل رسائل صوتية مشفرة لأصدقائك!',
    storyAr: 'اصنع تلغراف صوتي صغير لإرسال إشارات الاستغاثة والرسائل السرية بنقرات زر سريعة.',
    conceptAr: 'تحويل الطاقة الكهربائية إلى ذبذبات صوتية باستخدام عنصر Piezo Buzzer.',
    difficulty: 'سهل',
    duration: '3 دقائق',
    components: [
      { instanceId: 'c1', type: 'battery_9v', x: 200, y: 150, rotation: 0 },
      { instanceId: 'c2', type: 'pushbutton', x: 380, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'buzzer', x: 530, y: 150, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'pos', toComp: 'c2', toPin: 't1a', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 't2a', toComp: 'c3', toPin: 'pos', color: '#ef4444' },
      { id: 'w3', fromComp: 'c3', fromPin: 'neg', toComp: 'c1', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تجهيز الجرس الكهربائي والزر', descAr: 'الجرس يصدر صوتاً واضحاً فور اكتمال الدائرة.', highlightComp: 'c3' },
      { stepNumber: 2, titleAr: 'توصيل زر التلغراف', descAr: 'اربط الزر بالبطارية والجرس ليتحكم بالنغمات.', highlightWire: 'w2' },
      { stepNumber: 3, titleAr: 'جرب شفرة SOS', descAr: 'اضغط 3 نقرات قصيرة، 3 طويلة، ثم 3 قصيرة لإرسال SOS!', highlightComp: 'c2' }
    ],
    simulationBehavior: { isClosedLoop: true, interactiveKey: 'c2', buzzerSound: { freq: 1100, type: 'square' } }
  },
  {
    id: 7,
    level: 1,
    titleAr: 'مروحة الصيف الكهربائية',
    titleEn: 'Electric Summer Fan',
    taglineAr: 'حول الكهرباء إلى حركة وانتعاش!',
    storyAr: 'اصنع مروحة مكتبية لتلطيف الجو في يوم صيفي حار بمحرك ألعاب كهربائي صغير.',
    conceptAr: 'المحرك الكهربائي (DC Motor) يحول الطاقة الكهرومغناطيسية إلى حركة دورانية سريعة.',
    difficulty: 'سهل',
    duration: '3 دقائق',
    components: [
      { instanceId: 'c1', type: 'battery_aa_pack', x: 200, y: 150, rotation: 0 },
      { instanceId: 'c2', type: 'slide_switch', x: 370, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'dc_motor', x: 530, y: 140, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'pos', toComp: 'c2', toPin: 'common', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'term1', toComp: 'c3', toPin: 'term1', color: '#ef4444' },
      { id: 'w3', fromComp: 'c3', fromPin: 'term2', toComp: 'c1', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'ضع المحرك الكهربائي DC والمفتاح', descAr: 'المحرك يدور بسرعة عند تدفق التيار في ملفاته.', highlightComp: 'c3' },
      { stepNumber: 2, titleAr: 'توصيل مسار التشغيل', descAr: 'وصل الطاقة من البطارية عبر المفتاح إلى المحرك.', highlightWire: 'w2' },
      { stepNumber: 3, titleAr: 'شغل المروحة', descAr: 'حرك المفتاح وشاهد ريش المروحة تدور وتولد الهواء!', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, switchKey: 'c2', motorSpin: { c3: 1800 } }
  },
  {
    id: 8,
    level: 1,
    titleAr: 'محرك القارب العكسي (تغيير اتجاه الدوران)',
    titleEn: 'Reverse Spin Boat Engine',
    taglineAr: 'كيف تجعل المحرك يدور بالعكس بضغطة زر؟',
    storyAr: 'التحكم في حركة قارب كهربائي: الحركة للأمام والرجوع للخلف عن طريق عكس قطبية المحرك!',
    conceptAr: 'عكس قطبية الجهد على محرك DC يغير اتجاه المجال المغناطيسي ويعكس اتجاه الدوران.',
    difficulty: 'مبتدئ+',
    duration: '4 دقائق',
    components: [
      { instanceId: 'c1', type: 'battery_aa_pack', x: 180, y: 150, rotation: 0 },
      { instanceId: 'c2', type: 'slide_switch', x: 370, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'dc_motor', x: 530, y: 150, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'pos', toComp: 'c2', toPin: 'common', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'term1', toComp: 'c3', toPin: 'term1', color: '#3b82f6' },
      { id: 'w3', fromComp: 'c2', fromPin: 'term2', toComp: 'c3', toPin: 'term2', color: '#f97316' },
      { id: 'w4', fromComp: 'c1', fromPin: 'neg', toComp: 'c3', toPin: 'term2', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل مفتاح SPDT ذو المسارين', descAr: 'المفتاح يتيح التبديل بين طرفي المحرك.', highlightComp: 'c2' },
      { stepNumber: 2, titleAr: 'عكس أسلاك التغذية', descAr: 'عند التبديل يتغير مسار التيار ليدور المحرك عكسياً.', highlightWire: 'w3' }
    ],
    simulationBehavior: { isClosedLoop: true, switchKey: 'c2', motorSpin: { c3: -1800 } }
  },
  {
    id: 9,
    level: 1,
    titleAr: 'مصباح التخييم الخافت (التحكم بالمقاومة المتغيرة)',
    titleEn: 'Cozy Camping Dimmer Lantern',
    taglineAr: 'اضبط درجة الإضاءة بالمليمتر كما تحب!',
    storyAr: 'صناعة فانوس تخييم دافئ يمكنك رفع إضاءته للقراءة أو خفضه لنوم هادئ تحت النجوم.',
    conceptAr: 'المقاومة المتغيرة (Potentiometer) تغير قيمة المقاومة وتتحكم بكمية التيار المار للمصباح.',
    difficulty: 'مبتدئ',
    duration: '4 دقائق',
    components: [
      { instanceId: 'c1', type: 'battery_9v', x: 180, y: 150, rotation: 0 },
      { instanceId: 'c2', type: 'potentiometer', x: 360, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'resistor_220', x: 480, y: 160, rotation: 0 },
      { instanceId: 'c4', type: 'led_yellow', x: 590, y: 150, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'pos', toComp: 'c2', toPin: 'term1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'wiper', toComp: 'c3', toPin: 'p1', color: '#f59e0b' },
      { id: 'w3', fromComp: 'c3', fromPin: 'p2', toComp: 'c4', toPin: 'anode', color: '#eab308' },
      { id: 'w4', fromComp: 'c4', fromPin: 'cathode', toComp: 'c1', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل المقاومة المتغيرة Potentiometer', descAr: 'طرف المنزلق Wiper يعطي جهداً متغيراً حسب تدوير المقبض.', highlightComp: 'c2' },
      { stepNumber: 2, titleAr: 'ربط المصباح الأصفر ومقاومة الحماية', descAr: 'حرك مقبض المقاومة وشاهد تدرج سطوع الضوء بنعومة.', highlightWire: 'w2' }
    ],
    simulationBehavior: { isClosedLoop: true, potControl: 'c2', ledGlowDynamic: 'c4' }
  },
  {
    id: 10,
    level: 1,
    titleAr: 'بطارية الليمون العجيبة وقياس الفولتية',
    titleEn: 'The Citrus Fruit Battery & Voltage Test',
    taglineAr: 'هل يمكن للفاكهة أن تولد الكهرباء؟',
    storyAr: 'اكتشف كيف يولد التفاعل الكيميائي بين المعادن وعصير الليمون تياراً كهربائياً يقاس بالفولتميتر!',
    conceptAr: 'توليد الكهرباء الكهروكيميائية وقياس فرق الجهد (Voltage) بواسطة أجهزة القياس الرقمية.',
    difficulty: 'مبتدئ',
    duration: '4 دقائق',
    components: [
      { instanceId: 'c1', type: 'bench_power', x: 220, y: 150, rotation: 0 },
      { instanceId: 'c2', type: 'resistor_1k', x: 400, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'led_green', x: 540, y: 150, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'pos', toComp: 'c2', toPin: 'p1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'p2', toComp: 'c3', toPin: 'anode', color: '#22c55e' },
      { id: 'w3', fromComp: 'c3', fromPin: 'cathode', toComp: 'c1', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'ضبط مزود الطاقة الرقمي', descAr: 'ارفع الجهد بالتدريج من 1V إلى 5V ولاحظ بداية توهج المصباح.', highlightComp: 'c1' },
      { stepNumber: 2, titleAr: 'فهم عتبة الجهد (Forward Voltage)', descAr: 'يحتاج المصباح على الأقل 2V ليبدأ في الإضاءة.', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, ledGlow: { c3: 1.0 } }
  },

  // ==========================================
  // LEVEL 2: BREADBOARD BUILDER (CIRCUITS 11 - 20)
  // ==========================================
  {
    id: 11,
    level: 2,
    titleAr: 'أول لوحة تجارب (Breadboard Starter)',
    titleEn: 'First Breadboard Circuit',
    taglineAr: 'وداعاً للأسلاك المعقدة، مرحباً بلوحة التجارب!',
    storyAr: 'بناء دائرة منظمة وأنيقة على لوحة التجارب لتجهيز مختبرك الإلكتروني المحترف.',
    conceptAr: 'خطوط التغذية الأفقية (+ و -) والأعمدة الرأسية المتصلة داخلياً في لوحة التجارب.',
    difficulty: 'متوسط',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'resistor_220', x: 350, y: 180, rotation: 0 },
      { instanceId: 'c4', type: 'led_red', x: 450, y: 180, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'p1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c3', fromPin: 'p2', toComp: 'c4', toPin: 'anode', color: '#ef4444' },
      { id: 'w3', fromComp: 'c4', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تثبيت لوحة التجارب Half Breadboard', descAr: 'لوحة التجارب تحتوي على 400 نقطة توصيل داخلية.', highlightComp: 'c1' },
      { stepNumber: 2, titleAr: 'تثبيت المقاومة والـ LED في الثقوب', descAr: 'ضع أرجل المكونات في أعمدة مختلفة من اللوحة.', highlightComp: 'c3' },
      { stepNumber: 3, titleAr: 'توصيل خطوط التغذية الرئيسية', descAr: 'وصل الأحمر بالقناة الموجبة والأسود بالسالبة.', highlightWire: 'w1' }
    ],
    simulationBehavior: { isClosedLoop: true, ledGlow: { c4: 1.0 } }
  },
  {
    id: 12,
    level: 2,
    titleAr: 'ستوديو خلط الألوان الضوئية (RGB Color Mixer)',
    titleEn: 'RGB Stage Light Color Mixer',
    taglineAr: 'اخلط الأحمر والأخضر والأزرق لتصنع ألوان قوس قزح!',
    storyAr: 'تصميم وحدة تحكم بإضاءة المسرح في الحفلات عبر خلط الألوان الأساسية الثلاثة بأزرار منفصلة.',
    conceptAr: 'نظرية الألوان المضافة (Additive Color Mixing) والتحكم في مصباح RGB ذي المهبط المشترك.',
    difficulty: 'متوسط',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_aa_pack', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'led_rgb', x: 460, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'pushbutton', x: 280, y: 140, rotation: 0 },
      { instanceId: 'c5', type: 'pushbutton', x: 280, y: 210, rotation: 0 },
      { instanceId: 'c6', type: 'pushbutton', x: 280, y: 280, rotation: 0 },
      { instanceId: 'c7', type: 'resistor_220', x: 370, y: 140, rotation: 0 },
      { instanceId: 'c8', type: 'resistor_220', x: 370, y: 210, rotation: 0 },
      { instanceId: 'c9', type: 'resistor_220', x: 370, y: 280, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'neg', toComp: 'c3', toPin: 'cathode', color: '#1e293b' },
      { id: 'w2', fromComp: 'c2', fromPin: 'pos', toComp: 'c4', toPin: 't1a', color: '#ef4444' },
      { id: 'w3', fromComp: 'c2', fromPin: 'pos', toComp: 'c5', toPin: 't1a', color: '#ef4444' },
      { id: 'w4', fromComp: 'c2', fromPin: 'pos', toComp: 'c6', toPin: 't1a', color: '#ef4444' },
      { id: 'w5', fromComp: 'c4', fromPin: 't2a', toComp: 'c7', toPin: 'p1', color: '#ef4444' },
      { id: 'w6', fromComp: 'c7', fromPin: 'p2', toComp: 'c3', toPin: 'red', color: '#ef4444' },
      { id: 'w7', fromComp: 'c5', fromPin: 't2a', toComp: 'c8', toPin: 'p1', color: '#22c55e' },
      { id: 'w8', fromComp: 'c8', fromPin: 'p2', toComp: 'c3', toPin: 'green', color: '#22c55e' },
      { id: 'w9', fromComp: 'c6', fromPin: 't2a', toComp: 'c9', toPin: 'p1', color: '#3b82f6' },
      { id: 'w10', fromComp: 'c9', fromPin: 'p2', toComp: 'c3', toPin: 'blue', color: '#3b82f6' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تثبيت مصباح RGB والأزرار الثلاثة', descAr: 'زر للون الأحمر، وزر للأخضر، وزر للأزرق.', highlightComp: 'c3' },
      { stepNumber: 2, titleAr: 'توصيل الأرضي المشترك (GND)', descAr: 'وصل الطرف الثاني الأطول في مصباح RGB بالسالب.', highlightWire: 'w1' },
      { stepNumber: 3, titleAr: 'جرب خلط الألوان', descAr: 'اضغط الأحمر والأزرق معاً لإنتاج البنفسجي، أو الألوان الثلاثة لإنتاج الأبيض!', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, rgbMode: true, ledGlow: { c3: 1.0 } }
  },
  {
    id: 13,
    level: 2,
    titleAr: 'مقسم الجهد والتعتيم السلس',
    titleEn: 'Precision Voltage Divider Dimmer',
    taglineAr: 'كيف نقسم الجهد بدقة على لوحة التجارب؟',
    storyAr: 'صناعة وحدة خافتة لإضاءة مسرح الدمى بدقة متناهية عبر تقسيم الجهد.',
    conceptAr: 'مقسم الجهد (Voltage Divider) ونسبة المقاومة في إنتاج جهد وسيط.',
    difficulty: 'متوسط',
    duration: '4 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'potentiometer', x: 360, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'resistor_220', x: 460, y: 170, rotation: 0 },
      { instanceId: 'c5', type: 'led_blue', x: 550, y: 170, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'term1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'neg', toComp: 'c3', toPin: 'term2', color: '#1e293b' },
      { id: 'w3', fromComp: 'c3', fromPin: 'wiper', toComp: 'c4', toPin: 'p1', color: '#3b82f6' },
      { id: 'w4', fromComp: 'c4', fromPin: 'p2', toComp: 'c5', toPin: 'anode', color: '#3b82f6' },
      { id: 'w5', fromComp: 'c5', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل طرفي المقاومة بالـ 9V والأرضي', descAr: 'هذا يجعل المقاومة مقسماً للجهد بين 0 و 9 فولت.', highlightComp: 'c3' },
      { stepNumber: 2, titleAr: 'أخذ الإشارة من المنزلق Wiper', descAr: 'وصل المنزلق بالمصباح الأزرق والمقاومة.', highlightWire: 'w3' }
    ],
    simulationBehavior: { isClosedLoop: true, potControl: 'c3', ledGlowDynamic: 'c5' }
  },
  {
    id: 14,
    level: 2,
    titleAr: 'إسفنجة الطاقة: تلاشي ضوء المكثف (Fade Out)',
    titleEn: 'The Energy Sponge: Capacitor Fade Out',
    taglineAr: 'تخزين الكهرباء وتفريغها ببطء وسحر!',
    storyAr: 'مثل مصباح سقف السيارة الحديثة الذي ينطفئ تدريجياً وببطء بعد إغلاق الباب!',
    conceptAr: 'شحن وتفريغ المكثف الكهربائي (Capacitor) ومنحنى التضاؤل الزمني RC.',
    difficulty: 'متوسط',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'pushbutton', x: 260, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'capacitor_electrolytic', x: 390, y: 170, rotation: 0 },
      { instanceId: 'c5', type: 'resistor_1k', x: 480, y: 170, rotation: 0 },
      { instanceId: 'c6', type: 'led_green', x: 570, y: 170, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 't1a', color: '#ef4444' },
      { id: 'w2', fromComp: 'c3', fromPin: 't2a', toComp: 'c4', toPin: 'pos', color: '#ef4444' },
      { id: 'w3', fromComp: 'c4', fromPin: 'pos', toComp: 'c5', toPin: 'p1', color: '#22c55e' },
      { id: 'w4', fromComp: 'c5', fromPin: 'p2', toComp: 'c6', toPin: 'anode', color: '#22c55e' },
      { id: 'w5', fromComp: 'c6', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w6', fromComp: 'c4', fromPin: 'neg', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل المكثف الكهربائي الكيميائي', descAr: 'انتبه للقطبية: الطرف الطويل موجب والطرف المخطط سالب.', highlightComp: 'c4' },
      { stepNumber: 2, titleAr: 'اشحن المكثف بالضغط على الزر', descAr: 'عند الضغط يمتلئ المكثف بالشحنات فوراً.', highlightComp: 'c3' },
      { stepNumber: 3, titleAr: 'اترك الزر ولاحظ التلاشي البطيء', descAr: 'يفرغ المكثف شحنته في المصباح الأخضر لينطفئ بنعومة.', highlightComp: 'c6' }
    ],
    simulationBehavior: { isClosedLoop: true, capacitorFade: true, ledGlow: { c6: 1.0 } }
  },
  {
    id: 15,
    level: 2,
    titleAr: 'قفل الخزنة السري: بوابة المنطق (AND Logic)',
    titleEn: 'Dual-Key Vault Lock (AND Gate)',
    taglineAr: 'يجب الضغط على كلا المفتاحين معاً للفتح!',
    storyAr: 'خزنة البنك السري التي تتطلب حضور الحارسين معاً والضغط على مفتاحيهما في نفس اللحظة!',
    conceptAr: 'البوابة المنطقية AND: لا يمر التيار إلا إذا كانت جميع المفاتيح المتصلة على التوالي مغلقة.',
    difficulty: 'متوسط',
    duration: '4 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'pushbutton', x: 260, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'pushbutton', x: 370, y: 170, rotation: 0 },
      { instanceId: 'c5', type: 'resistor_220', x: 470, y: 170, rotation: 0 },
      { instanceId: 'c6', type: 'led_green', x: 570, y: 170, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 't1a', color: '#ef4444' },
      { id: 'w2', fromComp: 'c3', fromPin: 't2a', toComp: 'c4', toPin: 't1a', color: '#10b981' },
      { id: 'w3', fromComp: 'c4', fromPin: 't2a', toComp: 'c5', toPin: 'p1', color: '#10b981' },
      { id: 'w4', fromComp: 'c5', fromPin: 'p2', toComp: 'c6', toPin: 'anode', color: '#22c55e' },
      { id: 'w5', fromComp: 'c6', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل الزرين على التوالي', descAr: 'مخرج الزر الأول يدخل إلى مدخل الزر الثاني.', highlightWire: 'w2' },
      { stepNumber: 2, titleAr: 'تجربة المنطق AND', descAr: 'اضغط زراً واحداً: لا يضيء المصباح. اضغط الاثنين معاً: تفتح الخزنة ويضيء!', highlightComp: 'c6' }
    ],
    simulationBehavior: { isClosedLoop: true, logicAnd: ['c3', 'c4'], ledGlow: { c6: 1.0 } }
  },
  {
    id: 16,
    level: 2,
    titleAr: 'إنذار البابين: بوابة المنطق (OR Logic)',
    titleEn: 'Dual-Door Alarm System (OR Gate)',
    taglineAr: 'إذا فتح أي باب من البابين، ينطلق الإنذار فوراً!',
    storyAr: 'حماية المنزل بتركيب حساسين على الباب الأمامي والباب الخلفي لإطلاق صفارة الإنذار.',
    conceptAr: 'البوابة المنطقية OR: يمر التيار إذا تم تفعيل أي من المفاتيح المتصلة على التوازي.',
    difficulty: 'متوسط',
    duration: '4 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'pushbutton', x: 280, y: 130, rotation: 0 },
      { instanceId: 'c4', type: 'pushbutton', x: 280, y: 220, rotation: 0 },
      { instanceId: 'c5', type: 'buzzer', x: 480, y: 170, rotation: 0 },
      { instanceId: 'c6', type: 'led_red', x: 570, y: 170, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 't1a', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'pos', toComp: 'c4', toPin: 't1a', color: '#ef4444' },
      { id: 'w3', fromComp: 'c3', fromPin: 't2a', toComp: 'c5', toPin: 'pos', color: '#ef4444' },
      { id: 'w4', fromComp: 'c4', fromPin: 't2a', toComp: 'c5', toPin: 'pos', color: '#ef4444' },
      { id: 'w5', fromComp: 'c5', fromPin: 'pos', toComp: 'c6', toPin: 'anode', color: '#ef4444' },
      { id: 'w6', fromComp: 'c6', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w7', fromComp: 'c5', fromPin: 'neg', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل الزرين على التوازي', descAr: 'كلا الزرين قادران على إيصال الطاقة للجرس بشكل مستقل.', highlightWire: 'w3' },
      { stepNumber: 2, titleAr: 'تجربة بوابة OR', descAr: 'اضغط أي زر منهما لتنطلق صفارة الإنذار ويضيء المصباح الأحمر!', highlightComp: 'c5' }
    ],
    simulationBehavior: { isClosedLoop: true, logicOr: ['c3', 'c4'], buzzerSound: { freq: 900 } }
  },
  {
    id: 17,
    level: 2,
    titleAr: 'منارة العد التنازلي لإطلاق الصاروخ',
    titleEn: 'Rocket Launch Countdown Delay',
    taglineAr: 'تأخير زمني محسوب باستخدام المكثف والمقاومة!',
    storyAr: 'محاكاة منارة إطلاق صاروخ الفضاء التي تشحن طاقتها وتضيء بعد ثوانٍ من بدء العد.',
    conceptAr: 'ثابت الوقت الزمني (RC Time Constant = R * C) وتأخير الشحن.',
    difficulty: 'متوسط',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'resistor_10k', x: 280, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'capacitor_electrolytic', x: 390, y: 170, rotation: 0 },
      { instanceId: 'c5', type: 'led_yellow', x: 500, y: 170, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'p1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c3', fromPin: 'p2', toComp: 'c4', toPin: 'pos', color: '#f59e0b' },
      { id: 'w3', fromComp: 'c4', fromPin: 'pos', toComp: 'c5', toPin: 'anode', color: '#eab308' },
      { id: 'w4', fromComp: 'c5', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w5', fromComp: 'c4', fromPin: 'neg', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'بناء دائرة التأخير RC', descAr: 'المقاومة الكبيرة 10k تجعل شحن المكثف يأخذ وقتاً أطول.', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, ledGlow: { c5: 0.9 } }
  },
  {
    id: 18,
    level: 2,
    titleAr: 'محدد الشفرات الرباعي (4-Bit DIP Switch)',
    titleEn: '4-Bit Binary Code Selector',
    taglineAr: 'تعلم لغة الكمبيوتر الثنائية (0 و 1)!',
    storyAr: 'إدخال كلمة السر الرقمية المكونة من 4 خانات ثنائية لإلغاء قفل الباب السري للنادي.',
    conceptAr: 'النظام الثنائي (Binary Code) والمفاتيح المتعددة DIP Switches.',
    difficulty: 'متوسط',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_aa_pack', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'dip_switch', x: 300, y: 160, rotation: 0 },
      { instanceId: 'c4', type: 'led_red', x: 440, y: 110, rotation: 0 },
      { instanceId: 'c5', type: 'led_green', x: 440, y: 160, rotation: 0 },
      { instanceId: 'c6', type: 'led_blue', x: 440, y: 210, rotation: 0 },
      { instanceId: 'c7', type: 'led_yellow', x: 440, y: 260, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'in1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'in2', color: '#ef4444' },
      { id: 'w3', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'in3', color: '#ef4444' },
      { id: 'w4', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'in4', color: '#ef4444' },
      { id: 'w5', fromComp: 'c3', fromPin: 'out1', toComp: 'c4', toPin: 'anode', color: '#ef4444' },
      { id: 'w6', fromComp: 'c3', fromPin: 'out2', toComp: 'c5', toPin: 'anode', color: '#22c55e' },
      { id: 'w7', fromComp: 'c3', fromPin: 'out3', toComp: 'c6', toPin: 'anode', color: '#3b82f6' },
      { id: 'w8', fromComp: 'c3', fromPin: 'out4', toComp: 'c7', toPin: 'anode', color: '#eab308' },
      { id: 'w9', fromComp: 'c4', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w10', fromComp: 'c5', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w11', fromComp: 'c6', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w12', fromComp: 'c7', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تركيب مفتاح الـ 4-DIP والمصابيح الأربعة', descAr: 'كل مفتاح يمثل بتاً واحداً (Bit) يتحكم في مصباحه الخاص.', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, dipControls: 'c3' }
  },
  {
    id: 19,
    level: 2,
    titleAr: 'كاشف بومة الليل الضوئي (مستشعر LDR)',
    titleEn: 'Night Owl Light Detector (LDR)',
    taglineAr: 'المصباح الذي يستشعر حلول الظلام!',
    storyAr: 'اصنع فانوس حديقة ذكي يستشعر غروب الشمس ويبدأ بالتوهج تلقائياً عندما يحل الليل.',
    conceptAr: 'المقاومة الضوئية (LDR) تقل مقاومتها مع الضوء وتزداد في الظلام.',
    difficulty: 'متوسط',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'photoresistor_ldr', x: 280, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'resistor_220', x: 400, y: 170, rotation: 0 },
      { instanceId: 'c5', type: 'led_white', x: 520, y: 170, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'pin1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c3', fromPin: 'pin2', toComp: 'c4', toPin: 'p1', color: '#f59e0b' },
      { id: 'w3', fromComp: 'c4', fromPin: 'p2', toComp: 'c5', toPin: 'anode', color: '#ffffff' },
      { id: 'w4', fromComp: 'c5', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل مستشعر الضوء LDR على التوالي', descAr: 'حرك منزلق الضوء من الشمس الساطعة إلى الظلام ولاحظ تغير شدة الإضاءة.', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, ldrControl: 'c3', ledGlowDynamic: 'c5' }
  },
  {
    id: 20,
    level: 2,
    titleAr: 'مؤشر عداد السرعة (محرك السيرفو اليدوي)',
    titleEn: 'Analog Speedometer Servo Pointer',
    taglineAr: 'وجه ذراع المحرك بزوايا دقيقة!',
    storyAr: 'صناعة مؤشر عداد سرعة لسيارة سباق كرتونية يشير بدقة إلى الزاوية المطلوبة.',
    conceptAr: 'محرك السيرفو ومطابقة زاوية الدوران مع إشارة التوجيه.',
    difficulty: 'متوسط',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'bench_power', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'potentiometer', x: 300, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'servo_motor', x: 490, y: 160, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c4', toPin: 'vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'neg', toComp: 'c4', toPin: 'gnd', color: '#78350f' },
      { id: 'w3', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'term1', color: '#ef4444' },
      { id: 'w4', fromComp: 'c2', fromPin: 'neg', toComp: 'c3', toPin: 'term2', color: '#1e293b' },
      { id: 'w5', fromComp: 'c3', fromPin: 'wiper', toComp: 'c4', toPin: 'signal', color: '#f97316' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل محرك السيرفو بالـ 5V والإشارة', descAr: 'حرك مقبض المقاومة لتدوير ذراع السيرفو بين 0 و 180 درجة.', highlightComp: 'c4' }
    ],
    simulationBehavior: { isClosedLoop: true, servoAngleControl: 'c3' }
  },

  // ==========================================
  // LEVEL 3: ANALOG & 555 MAGICIAN (CIRCUITS 21 - 30)
  // ==========================================
  {
    id: 21,
    level: 3,
    titleAr: 'مفتاح اللمس السحري (مكبر الترانزستور)',
    titleEn: 'Magic Touch Sensor (Transistor Switch)',
    taglineAr: 'المس السلكين بإصبعك لتضيء المصباح كالسحر!',
    storyAr: 'تحدي الخدع السحرية! يمر تيار خفي عبر جلد إصبعك ليكبره الترانزستور ويشعل المصباح.',
    conceptAr: 'الترانزستور NPN كمكبر للتيار: تيار القاعدة الصغير جداً يتحكم في تيار المجمع الكبير.',
    difficulty: 'متوسط+',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'transistor_npn', x: 360, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'resistor_10k', x: 260, y: 170, rotation: 0 },
      { instanceId: 'c5', type: 'resistor_220', x: 450, y: 130, rotation: 0 },
      { instanceId: 'c6', type: 'led_blue', x: 550, y: 130, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c4', toPin: 'p1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c4', fromPin: 'p2', toComp: 'c3', toPin: 'base', color: '#3b82f6' },
      { id: 'w3', fromComp: 'c2', fromPin: 'pos', toComp: 'c5', toPin: 'p1', color: '#ef4444' },
      { id: 'w4', fromComp: 'c5', fromPin: 'p2', toComp: 'c6', toPin: 'anode', color: '#3b82f6' },
      { id: 'w5', fromComp: 'c6', fromPin: 'cathode', toComp: 'c3', toPin: 'collector', color: '#3b82f6' },
      { id: 'w6', fromComp: 'c3', fromPin: 'emitter', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تثبيت الترانزستور 2N2222', descAr: 'تعرف على أطراف الترانزستور: المجمع (Collector)، القاعدة (Base)، والباعث (Emitter).', highlightComp: 'c3' },
      { stepNumber: 2, titleAr: 'توصيل إشارة اللمس بالقاعدة', descAr: 'عند لمس طرف القاعدة يتدفق تيار صغير يشبع الترانزستور ويضيء المصباح.', highlightWire: 'w2' }
    ],
    simulationBehavior: { isClosedLoop: true, touchTrigger: true, ledGlow: { c6: 1.0 } }
  },
  {
    id: 22,
    level: 3,
    titleAr: 'مصباح الشارع التلقائي الذكي (LDR + ترانزستور)',
    titleEn: 'Automatic Street Lamp Switch',
    taglineAr: 'إنارة الشوارع تلقائياً عند حلول الليل!',
    storyAr: 'بناء نموذج مصغر لعمود إنارة شوارع المدينة الذكية الذي لا يستهلك طاقة بالنهار ويضيء بالليل.',
    conceptAr: 'دائرة مقسم الجهد الحساس ومفتاح الترانزستور عند وصول جهد القاعدة إلى 0.7V.',
    difficulty: 'متوسط+',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'transistor_npn', x: 420, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'photoresistor_ldr', x: 280, y: 140, rotation: 0 },
      { instanceId: 'c5', type: 'potentiometer', x: 280, y: 230, rotation: 0 },
      { instanceId: 'c6', type: 'resistor_220', x: 500, y: 130, rotation: 0 },
      { instanceId: 'c7', type: 'led_yellow', x: 580, y: 130, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c4', toPin: 'pin1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c4', fromPin: 'pin2', toComp: 'c3', toPin: 'base', color: '#f59e0b' },
      { id: 'w3', fromComp: 'c3', fromPin: 'base', toComp: 'c5', toPin: 'wiper', color: '#f59e0b' },
      { id: 'w4', fromComp: 'c5', fromPin: 'term2', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w5', fromComp: 'c2', fromPin: 'pos', toComp: 'c6', toPin: 'p1', color: '#ef4444' },
      { id: 'w6', fromComp: 'c6', fromPin: 'p2', toComp: 'c7', toPin: 'anode', color: '#eab308' },
      { id: 'w7', fromComp: 'c7', fromPin: 'cathode', toComp: 'c3', toPin: 'collector', color: '#eab308' },
      { id: 'w8', fromComp: 'c3', fromPin: 'emitter', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'بناء مقسم الجهد بين LDR والمقاومة المتغيرة', descAr: 'المقاومة المتغيرة تضبط حساسية وقت التشغيل عند الغروب بدقة.', highlightComp: 'c5' }
    ],
    simulationBehavior: { isClosedLoop: true, ldrControl: 'c4', ledGlowThreshold: { comp: 'c7', triggerBelow: 40 } }
  },
  {
    id: 23,
    level: 3,
    titleAr: 'إنذار علبة الكعك في الظلام',
    titleEn: 'Cookie Jar Darkness Intruder Alarm',
    taglineAr: 'امسك بلصوص البسكويت فور فتح الخزانة!',
    storyAr: 'إنذار صوتي فوري ينطلق بصوت صفارة قوية عند فتح باب خزانة المطبخ ودخول الضوء إليها.',
    conceptAr: 'انعكاس منطق المستشعر وتشغيل الجرس بالترانزستور.',
    difficulty: 'متوسط+',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'transistor_npn', x: 380, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'photoresistor_ldr', x: 260, y: 160, rotation: 0 },
      { instanceId: 'c5', type: 'buzzer', x: 500, y: 140, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c4', toPin: 'pin1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c4', fromPin: 'pin2', toComp: 'c3', toPin: 'base', color: '#f59e0b' },
      { id: 'w3', fromComp: 'c2', fromPin: 'pos', toComp: 'c5', toPin: 'pos', color: '#ef4444' },
      { id: 'w4', fromComp: 'c5', fromPin: 'neg', toComp: 'c3', toPin: 'collector', color: '#1e293b' },
      { id: 'w5', fromComp: 'c3', fromPin: 'emitter', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل الترانزستور كمفتاح للجرس', descAr: 'عند تعرض المستشعر للضوء يطلق الترانزستور صافرة الإنذار فوراً.', highlightComp: 'c5' }
    ],
    simulationBehavior: { isClosedLoop: true, ldrControl: 'c4', buzzerTriggerAbove: 50 }
  },
  {
    id: 24,
    level: 3,
    titleAr: 'مشغل المحرك القوي بصمام الحماية (Flyback Diode)',
    titleEn: 'High-Power Transistor Motor Driver',
    taglineAr: 'شغل المحركات القوية بأمان مع دايود الحماية!',
    storyAr: 'تزويد محرك سيارة السباق بالطاقة العالية مع حماية الترانزستور من الشرارات العكسية.',
    conceptAr: 'دايود الحماية (Flyback Diode 1N4001) لمنع الجهد الحثي العكسي الناتج من ملفات المحرك.',
    difficulty: 'متوسط+',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'transistor_npn', x: 380, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'dc_motor', x: 520, y: 130, rotation: 0 },
      { instanceId: 'c5', type: 'diode_1n4001', x: 520, y: 220, rotation: 0 },
      { instanceId: 'c6', type: 'resistor_1k', x: 260, y: 170, rotation: 0 },
      { instanceId: 'c7', type: 'pushbutton', x: 180, y: 230, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c7', toPin: 't1a', color: '#ef4444' },
      { id: 'w2', fromComp: 'c7', fromPin: 't2a', toComp: 'c6', toPin: 'p1', color: '#ef4444' },
      { id: 'w3', fromComp: 'c6', fromPin: 'p2', toComp: 'c3', toPin: 'base', color: '#3b82f6' },
      { id: 'w4', fromComp: 'c2', fromPin: 'pos', toComp: 'c4', toPin: 'term1', color: '#ef4444' },
      { id: 'w5', fromComp: 'c4', fromPin: 'term2', toComp: 'c3', toPin: 'collector', color: '#1e293b' },
      { id: 'w6', fromComp: 'c5', fromPin: 'cathode', toComp: 'c4', toPin: 'term1', color: '#f59e0b' },
      { id: 'w7', fromComp: 'c5', fromPin: 'anode', toComp: 'c4', toPin: 'term2', color: '#f59e0b' },
      { id: 'w8', fromComp: 'c3', fromPin: 'emitter', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل دايود الحماية بالتوازي مع المحرك', descAr: 'الدايود يبتلع الشرارة العكسية ويحمي الترانزستور.', highlightComp: 'c5' }
    ],
    simulationBehavior: { isClosedLoop: true, interactiveKey: 'c7', motorSpin: { c4: 2500 } }
  },
  {
    id: 25,
    level: 3,
    titleAr: 'وميض المؤقت الشهير (555 Astable Blinker)',
    titleEn: 'Classic 555 Blinking LED Circuit',
    taglineAr: 'قلب النبضات الإلكترونية النابض بالحياة!',
    storyAr: 'بناء دائرة وميض تلقائية منتظمة لمجسم برج المراقبة في المطار دون الحاجة لأي برمجة!',
    conceptAr: 'مؤقت 555 في وضع التذبذب الحر (Astable Mode) وتردد الشحن والتفريغ.',
    difficulty: 'متقدم',
    duration: '6 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'timer_555', x: 380, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'resistor_10k', x: 260, y: 130, rotation: 0 },
      { instanceId: 'c5', type: 'resistor_10k', x: 260, y: 200, rotation: 0 },
      { instanceId: 'c6', type: 'capacitor_electrolytic', x: 260, y: 260, rotation: 0 },
      { instanceId: 'c7', type: 'resistor_220', x: 490, y: 170, rotation: 0 },
      { instanceId: 'c8', type: 'led_red', x: 570, y: 170, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'p8_vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'p4_reset', color: '#ef4444' },
      { id: 'w3', fromComp: 'c3', fromPin: 'p1_gnd', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w4', fromComp: 'c3', fromPin: 'p3_out', toComp: 'c7', toPin: 'p1', color: '#10b981' },
      { id: 'w5', fromComp: 'c7', fromPin: 'p2', toComp: 'c8', toPin: 'anode', color: '#ef4444' },
      { id: 'w6', fromComp: 'c8', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تثبيت شريحة المؤقت 555 في منتصف اللوحة', descAr: 'شريحة الـ 555 تحتوي على 8 أطراف تصنع نبضات دورية منتظمة.', highlightComp: 'c3' },
      { stepNumber: 2, titleAr: 'مشاهدة الوميض المستمر', descAr: 'يومض المصباح الأحمر تلقائياً بتردد نبضات ثابت.', highlightComp: 'c8' }
    ],
    simulationBehavior: { isClosedLoop: true, timerPulse: { hz: 2, target: 'c8' } }
  },
  {
    id: 26,
    level: 3,
    titleAr: 'إضاءة الحفلات الوامضة المتغيرة (555 Strobe Light)',
    titleEn: 'Variable Speed 555 Strobe Light',
    taglineAr: 'تحكم في سرعة الوميض بمقبض دوار!',
    storyAr: 'اصنع إضاءة ديسكو وامضة لحفلات ألعابك وتحكم في سرعتها من الوميض الهادئ إلى الخاطف السريع.',
    conceptAr: 'تعديل زمن الشحن (Duty Cycle & Frequency) بواسطة مقاومة متغيرة مع مؤقت 555.',
    difficulty: 'متقدم',
    duration: '6 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'timer_555', x: 380, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'potentiometer', x: 260, y: 150, rotation: 0 },
      { instanceId: 'c5', type: 'resistor_220', x: 500, y: 170, rotation: 0 },
      { instanceId: 'c6', type: 'led_blue', x: 580, y: 170, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'p8_vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c3', fromPin: 'p3_out', toComp: 'c5', toPin: 'p1', color: '#3b82f6' },
      { id: 'w3', fromComp: 'c5', fromPin: 'p2', toComp: 'c6', toPin: 'anode', color: '#3b82f6' },
      { id: 'w4', fromComp: 'c6', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w5', fromComp: 'c3', fromPin: 'p1_gnd', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'ربط المقاومة المتغيرة بمؤقت 555', descAr: 'تدوير المقبض يغير سرعة الوميض من ثانية واحدة إلى 20 ومضة في الثانية!', highlightComp: 'c4' }
    ],
    simulationBehavior: { isClosedLoop: true, potFrequencyControl: true, timerPulse: { hz: 5, target: 'c6' } }
  },
  {
    id: 27,
    level: 3,
    titleAr: 'صفارة سيارة الشرطة والإنقاذ (Dual Tone Siren)',
    titleEn: 'Police Rescue Dual-Tone Siren',
    taglineAr: 'نغمة إنقاذ متصاعدة وهابطة كسيارات الطوارئ!',
    storyAr: 'تجهيز سيارة الإطفاء والشرطة بنغمة صفارة إنذار عالية ومميزة تفتح لها الطريق.',
    conceptAr: 'تضمين التردد الصوتي (Frequency Modulation) باستخدام مذبذبين متصلين.',
    difficulty: 'متقدم',
    duration: '6 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'timer_555', x: 360, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'buzzer', x: 520, y: 150, rotation: 0 },
      { instanceId: 'c5', type: 'led_red', x: 520, y: 240, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'p8_vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c3', fromPin: 'p3_out', toComp: 'c4', toPin: 'pos', color: '#ef4444' },
      { id: 'w3', fromComp: 'c3', fromPin: 'p3_out', toComp: 'c5', toPin: 'anode', color: '#ef4444' },
      { id: 'w4', fromComp: 'c4', fromPin: 'neg', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w5', fromComp: 'c5', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w6', fromComp: 'c3', fromPin: 'p1_gnd', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل مخرج 555 بالجرس والـ LED الأحمر', descAr: 'يصدر صوتاً متناوباً مع وميض أحمر متزامن كسيارات الطوارئ.', highlightComp: 'c4' }
    ],
    simulationBehavior: { isClosedLoop: true, policeSiren: true, timerPulse: { hz: 3, target: 'c5' } }
  },
  {
    id: 28,
    level: 3,
    titleAr: 'مؤقت سلق البيض 10 ثوانٍ (555 Monostable)',
    titleEn: '10-Second Egg Timer (555 One-Shot)',
    taglineAr: 'اضغط الزر، وانتظر انتهاء الثواني بدقة!',
    storyAr: 'مؤقت مطبخ ذكي يعمل لمدة 10 ثوانٍ بعد الضغط على الزر ثم ينطفئ تلقائياً.',
    conceptAr: 'وضع النبضة الأحادية (555 Monostable Mode): نبضة واحدة محددة المدة (T = 1.1 * R * C).',
    difficulty: 'متقدم',
    duration: '6 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'timer_555', x: 380, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'pushbutton', x: 260, y: 170, rotation: 0 },
      { instanceId: 'c5', type: 'led_green', x: 540, y: 170, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'p8_vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c4', fromPin: 't1a', toComp: 'c3', toPin: 'p2_trig', color: '#3b82f6' },
      { id: 'w3', fromComp: 'c3', fromPin: 'p3_out', toComp: 'c5', toPin: 'anode', color: '#22c55e' },
      { id: 'w4', fromComp: 'c5', fromPin: 'cathode', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w5', fromComp: 'c3', fromPin: 'p1_gnd', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'قدح المؤقت بالزر الضاغط', descAr: 'نقرة واحدة تجعل المصباح يضيء لمدة 10 ثوانٍ ثم ينطفئ تلقائياً.', highlightComp: 'c4' }
    ],
    simulationBehavior: { isClosedLoop: true, oneShotTimer: 10, ledGlow: { c5: 1.0 } }
  },
  {
    id: 29,
    level: 3,
    titleAr: 'فخ شعاع الليزر السري (Laser Tripwire)',
    titleEn: 'Laser Tripwire Intruder Trap',
    taglineAr: 'حماية غرفتك بشعاع ضوئي غير مرئي!',
    storyAr: 'نظام حماية أمني لأبواب الغرفة السحرية: إذا قطع أي شخص شعاع الضوء ينطلق الإنذار فوراً.',
    conceptAr: 'انقطاع مسار الضوء على LDR وحفظ حالة الإنذار (Latching).',
    difficulty: 'متقدم',
    duration: '5 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'transistor_npn', x: 380, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'photoresistor_ldr', x: 260, y: 160, rotation: 0 },
      { instanceId: 'c5', type: 'buzzer', x: 520, y: 140, rotation: 0 },
      { instanceId: 'c6', type: 'led_red', x: 520, y: 220, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c4', toPin: 'pin1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c4', fromPin: 'pin2', toComp: 'c3', toPin: 'base', color: '#f59e0b' },
      { id: 'w3', fromComp: 'c2', fromPin: 'pos', toComp: 'c5', toPin: 'pos', color: '#ef4444' },
      { id: 'w4', fromComp: 'c5', fromPin: 'neg', toComp: 'c3', toPin: 'collector', color: '#1e293b' },
      { id: 'w5', fromComp: 'c3', fromPin: 'emitter', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تثبيت فخ الليزر', descAr: 'طالما الضوء مسلط يكون الهدوء، وبمجرد مرور اليد ينطلق الصوت والضوء الأحمر.', highlightComp: 'c4' }
    ],
    simulationBehavior: { isClosedLoop: true, ldrControl: 'c4', buzzerTriggerAbove: 60 }
  },
  {
    id: 30,
    level: 3,
    titleAr: 'ثيرمين الموسيقى الضوئية (Light Theremin)',
    titleEn: 'Interactive Light Theremin Synthesizer',
    taglineAr: 'اعزف الموسيقى بتحريك يدك في الهواء دون لمس!',
    storyAr: 'آلة موسيقية مستقبلية مدهشة تغير نغمة الصوت كلما قربت يدك أو أبعدتها عن مستشعر الضوء.',
    conceptAr: 'تحويل تدرج شدة الضوء إلى تردد نغمات متغيرة (Optical Frequency Shift).',
    difficulty: 'متقدم',
    duration: '6 دقائق',
    components: [
      { instanceId: 'c1', type: 'breadboard_half', x: 380, y: 220, rotation: 0 },
      { instanceId: 'c2', type: 'battery_9v', x: 140, y: 160, rotation: 0 },
      { instanceId: 'c3', type: 'timer_555', x: 380, y: 170, rotation: 0 },
      { instanceId: 'c4', type: 'photoresistor_ldr', x: 260, y: 140, rotation: 0 },
      { instanceId: 'c5', type: 'buzzer', x: 530, y: 160, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c2', fromPin: 'pos', toComp: 'c3', toPin: 'p8_vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c3', fromPin: 'p3_out', toComp: 'c5', toPin: 'pos', color: '#ef4444' },
      { id: 'w3', fromComp: 'c5', fromPin: 'neg', toComp: 'c2', toPin: 'neg', color: '#1e293b' },
      { id: 'w4', fromComp: 'c3', fromPin: 'p1_gnd', toComp: 'c2', toPin: 'neg', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'بناء آلة الثيرمين الضوئية', descAr: 'حرك منزلق الضوء لتسمع درجات السلم الموسيقي تعزف في مكبر الصوت!', highlightComp: 'c4' }
    ],
    simulationBehavior: { isClosedLoop: true, ldrTheremin: true }
  },

  // ==========================================
  // LEVEL 4: ARDUINO & SMART SENSORS (CIRCUITS 31 - 40)
  // ==========================================
  {
    id: 31,
    level: 4,
    titleAr: 'إشارة المرور الذكية الثلاثية (Smart Traffic Light)',
    titleEn: 'Smart Traffic Light Intersection',
    taglineAr: 'برمج إشارات مرور مدينتك الذكية بالأردوينو!',
    storyAr: 'تنظيم حركة السيارات عند تقاطع الطرق: أحمر للتوقف، أصفر للاستعداد، وأخضر للانطلاق.',
    conceptAr: 'البرمجة الزمنية للمخارج الرقمية digitalWrite(HIGH/LOW) ودوال التأخير delay().',
    difficulty: 'متقدم',
    duration: '6 دقائق',
    arduinoCode: `// Smart Traffic Light System
int redPin = 13;
int yellowPin = 12;
int greenPin = 11;

void setup() {
  pinMode(redPin, OUTPUT);
  pinMode(yellowPin, OUTPUT);
  pinMode(greenPin, OUTPUT);
}

void loop() {
  // Red Light (Stop) - 4 seconds
  digitalWrite(redPin, HIGH);
  digitalWrite(yellowPin, LOW);
  digitalWrite(greenPin, LOW);
  delay(4000);

  // Yellow Light (Get Ready) - 1.5 seconds
  digitalWrite(redPin, LOW);
  digitalWrite(yellowPin, HIGH);
  delay(1500);

  // Green Light (Go!) - 4 seconds
  digitalWrite(yellowPin, LOW);
  digitalWrite(greenPin, HIGH);
  delay(4000);
}`,
    blockCode: `[عند بدء التشغيل]
  حدد الدبوس (13) كمخرج أحمر
  حدد الدبوس (12) كمخرج أصفر
  حدد الدبوس (11) كمخرج أخضر
[كرر باستمرار]
  شغل (13) / أطفئ البقية / انتظر 4 ثوانٍ
  شغل (12) / أطفئ البقية / انتظر 1.5 ثانية
  شغل (11) / أطفئ البقية / انتظر 4 ثوانٍ`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 260, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'breadboard_mini', x: 560, y: 190, rotation: 0 },
      { instanceId: 'c3', type: 'led_red', x: 530, y: 140, rotation: 0 },
      { instanceId: 'c4', type: 'led_yellow', x: 570, y: 140, rotation: 0 },
      { instanceId: 'c5', type: 'led_green', x: 610, y: 140, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'd13', toComp: 'c3', toPin: 'anode', color: '#ef4444' },
      { id: 'w2', fromComp: 'c1', fromPin: 'd12', toComp: 'c4', toPin: 'anode', color: '#eab308' },
      { id: 'w3', fromComp: 'c1', fromPin: 'd11', toComp: 'c5', toPin: 'anode', color: '#22c55e' },
      { id: 'w4', fromComp: 'c3', fromPin: 'cathode', toComp: 'c1', toPin: 'gnd1', color: '#1e293b' },
      { id: 'w5', fromComp: 'c4', fromPin: 'cathode', toComp: 'c1', toPin: 'gnd1', color: '#1e293b' },
      { id: 'w6', fromComp: 'c5', fromPin: 'cathode', toComp: 'c1', toPin: 'gnd1', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل مخارج الأردوينو D13, D12, D11', descAr: 'الأردوينو يتحكم في كل مصباح بشكل منفصل وذكي.', highlightComp: 'c1' },
      { stepNumber: 2, titleAr: 'مشاهدة تتابع الإشارات', descAr: 'شاهد تتابع الألوان: أحمر -> أصفر -> أخضر بدقة متناهية.', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, trafficLightSequence: true }
  },
  {
    id: 32,
    level: 4,
    titleAr: 'زر عبور المشاة الصوتي الآمن (Pedestrian Crosswalk)',
    titleEn: 'Pedestrian Crosswalk Button & Audio',
    taglineAr: 'اضغط الزر لإيقاف السيارات والعبور بأمان!',
    storyAr: 'تجهيز معبر المشاة بزر يطلبه المشاة لتتحول الإشارة وتصدر نغمات إرشادية للمكفوفين.',
    conceptAr: 'قراءة المداخل الرقمية digitalRead() والشروط الشرطية if/else في البرمجة.',
    difficulty: 'متقدم',
    duration: '6 دقائق',
    arduinoCode: `int buttonPin = 2;
int carRed = 13;
int carGreen = 11;
int pedLed = 9;
int buzzerPin = 8;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(carRed, OUTPUT);
  pinMode(carGreen, OUTPUT);
  pinMode(pedLed, OUTPUT);
  pinMode(buzzerPin, OUTPUT);
}

void loop() {
  if (digitalRead(buttonPin) == LOW) {
    // Pedestrian requested crossing!
    digitalWrite(carGreen, LOW);
    digitalWrite(carRed, HIGH);
    digitalWrite(pedLed, HIGH);
    tone(buzzerPin, 1000, 200);
    delay(3000);
  } else {
    digitalWrite(carGreen, HIGH);
    digitalWrite(carRed, LOW);
    digitalWrite(pedLed, LOW);
  }
}`,
    blockCode: `[كرر باستمرار]
  إذا كان (الزر مضغوطاً):
    أوقف سيارات (أحمر) / افتح المشاة (أخضر) / أطلق نغمة الأمان 🎵
  وإلا:
    السيارات تعبر بحرية`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 260, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'pushbutton', x: 520, y: 130, rotation: 0 },
      { instanceId: 'c3', type: 'led_red', x: 570, y: 130, rotation: 0 },
      { instanceId: 'c4', type: 'led_green', x: 620, y: 130, rotation: 0 },
      { instanceId: 'c5', type: 'buzzer', x: 570, y: 220, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'd2', toComp: 'c2', toPin: 't1a', color: '#f59e0b' },
      { id: 'w2', fromComp: 'c1', fromPin: 'd13', toComp: 'c3', toPin: 'anode', color: '#ef4444' },
      { id: 'w3', fromComp: 'c1', fromPin: 'd11', toComp: 'c4', toPin: 'anode', color: '#22c55e' },
      { id: 'w4', fromComp: 'c1', fromPin: 'd8', toComp: 'c5', toPin: 'pos', color: '#a855f7' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل زر المشاة بالمنفذ D2', descAr: 'يقرأ الأردوينو ضغطة المشاة فوراً عبر المقاطعة الرقمية.', highlightComp: 'c2' }
    ],
    simulationBehavior: { isClosedLoop: true, pedestrianCrosswalk: true }
  },
  {
    id: 33,
    level: 4,
    titleAr: 'مصباح التنفس الهادئ (Breathing Mood Light PWM)',
    titleEn: 'Breathing Mood Light (PWM Fading)',
    taglineAr: 'توهج وتلاشٍ ناعم كأنفاس مهدئة!',
    storyAr: 'صناعة إضاءة مكتبية مريحة للأعصاب تتوهج وتخفت بنعومة فائقة لتساعدك على التركيز.',
    conceptAr: 'تعديل عرض النبضة (Pulse Width Modulation - PWM) والتحكم التناظري analogWrite().',
    difficulty: 'متقدم',
    duration: '5 دقائق',
    arduinoCode: `int ledPin = 9; // PWM pin ~9

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  // Fade in smoothly (0 to 255)
  for (int b = 0; b <= 255; b += 5) {
    analogWrite(ledPin, b);
    delay(30);
  }
  // Fade out smoothly (255 to 0)
  for (int b = 255; b >= 0; b -= 5) {
    analogWrite(ledPin, b);
    delay(30);
  }
}`,
    blockCode: `[كرر باستمرار]
  تدرج السطوع من 0 إلى 255 بزيادة 5 كل 30ms
  تدرج السطوع من 255 إلى 0 بنقصان 5 كل 30ms`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 260, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'resistor_220', x: 500, y: 170, rotation: 0 },
      { instanceId: 'c3', type: 'led_blue', x: 590, y: 170, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'd9', toComp: 'c2', toPin: 'p1', color: '#3b82f6' },
      { id: 'w2', fromComp: 'c2', fromPin: 'p2', toComp: 'c3', toPin: 'anode', color: '#3b82f6' },
      { id: 'w3', fromComp: 'c3', fromPin: 'cathode', toComp: 'c1', toPin: 'gnd1', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل المصباح بمنفذ PWM (~D9)', descAr: 'منافذ الـ PWM ذات علامة التردد (~) تدعم التحكم الدقيق في السطوع من 0 إلى 255.', highlightComp: 'c1' }
    ],
    simulationBehavior: { isClosedLoop: true, breathingEffect: true, targetLed: 'c3' }
  },
  {
    id: 34,
    level: 4,
    titleAr: 'رادار ركن السيارة بالموجات فوق الصوتية (Parking Radar)',
    titleEn: 'Ultrasonic Car Parking Radar',
    taglineAr: 'يقيس المسافة ويطلق صفارات تحذير أسرع كلما اقتربت!',
    storyAr: 'تجهيز مصد السيارة الذكية برادار كشف العوائق ليحذرك بنغمات سريعة قبل الاصطدام.',
    conceptAr: 'مستشعر HC-SR04 وسرعة الصوت في الهواء لحساب المسافة بدقة بالسنتيمتر.',
    difficulty: 'متقدم',
    duration: '7 دقائق',
    arduinoCode: `const int trigPin = 9;
const int echoPin = 10;
const int buzzerPin = 8;

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzerPin, OUTPUT);
}

void loop() {
  digitalWrite(trigPin, LOW); delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  long duration = pulseIn(echoPin, HIGH);
  int distanceCm = duration * 0.034 / 2;

  Serial.print("Distance: ");
  Serial.print(distanceCm);
  Serial.println(" cm");

  if (distanceCm < 15) {
    tone(buzzerPin, 2000, 50); delay(80); // Fast beeps!
  } else if (distanceCm < 40) {
    tone(buzzerPin, 1200, 100); delay(300);
  }
}`,
    blockCode: `[كرر باستمرار]
  قس المسافة بالسنتيمتر عبر حساس الموجات (Trig=9, Echo=10)
  اعرض المسافة على الشاشة التسلسلية
  إذا كانت المسافة < 15cm:
    أطلق صفارات سريعة جداً (خطر اصطدام!)`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 260, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'ultrasonic_hcsr04', x: 540, y: 130, rotation: 0 },
      { instanceId: 'c3', type: 'buzzer', x: 540, y: 240, rotation: 0 },
      { instanceId: 'c4', type: 'led_red', x: 640, y: 180, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: '5v', toComp: 'c2', toPin: 'vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c1', fromPin: 'gnd1', toComp: 'c2', toPin: 'gnd', color: '#1e293b' },
      { id: 'w3', fromComp: 'c1', fromPin: 'd9', toComp: 'c2', toPin: 'trig', color: '#3b82f6' },
      { id: 'w4', fromComp: 'c1', fromPin: 'd10', toComp: 'c2', toPin: 'echo', color: '#10b981' },
      { id: 'w5', fromComp: 'c1', fromPin: 'd8', toComp: 'c3', toPin: 'pos', color: '#a855f7' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل أطراف مستشعر الموجات فوق الصوتية HC-SR04', descAr: 'VCC للطاقة، GND للأرضي، Trig للإطلاق، وEcho للاستقبال.', highlightComp: 'c2' },
      { stepNumber: 2, titleAr: 'حرك العائق التفاعلي', descAr: 'اسحب العائق للأمام والخلف ولاحظ تزايد سرعة الصفارات التحذيرية.', highlightComp: 'c2' }
    ],
    simulationBehavior: { isClosedLoop: true, ultrasonicSensor: true, distanceTargetCm: 25 }
  },
  {
    id: 35,
    level: 4,
    titleAr: 'ميزان حرارة الغرفة الذكي اللوني (TMP36 + RGB)',
    titleEn: 'Smart RGB Room Thermometer',
    taglineAr: 'يتغير لونه: أزرق للبرودة، أخضر للاعتدال، أحمر للحرارة!',
    storyAr: 'جهاز استشعار حرارة الغرفة لمعرفة الطقس بنظرة واحدة من لون الإضاءة المحيطة.',
    conceptAr: 'التحويل التناظري للرقمي (ADC 10-bit) وتحويل الجهد إلى درجات مئوية.',
    difficulty: 'متقدم',
    duration: '6 دقائق',
    arduinoCode: `int tempPin = A0;
int redPin = 6;
int greenPin = 5;
int bluePin = 3;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int sensorVal = analogRead(tempPin);
  float voltage = (sensorVal / 1024.0) * 5.0;
  float temperatureC = (voltage - 0.5) * 100.0;

  Serial.print("Temp: "); Serial.print(temperatureC); Serial.println(" C");

  if (temperatureC < 18) {
    // Cold (Blue)
    analogWrite(redPin, 0); analogWrite(greenPin, 0); analogWrite(bluePin, 255);
  } else if (temperatureC < 28) {
    // Pleasant (Green)
    analogWrite(redPin, 0); analogWrite(greenPin, 255); analogWrite(bluePin, 0);
  } else {
    // Hot (Red)
    analogWrite(redPin, 255); analogWrite(greenPin, 0); analogWrite(bluePin, 0);
  }
  delay(500);
}`,
    blockCode: `[كرر باستمرار]
  اقرأ درجة الحرارة من المنفذ (A0)
  إذا كانت الحرارة < 18°C: أضئ بالأزرق (بارد) ❄️
  إذا كانت بين 18°C و 28°C: أضئ بالأخضر (معتدل) 🌿
  إذا كانت > 28°C: أضئ بالأحمر (حار) 🔥`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 260, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'temperature_tmp36', x: 520, y: 150, rotation: 0 },
      { instanceId: 'c3', type: 'led_rgb', x: 630, y: 150, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: '5v', toComp: 'c2', toPin: 'vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c1', fromPin: 'a0', toComp: 'c2', toPin: 'vout', color: '#0284c7' },
      { id: 'w3', fromComp: 'c1', fromPin: 'gnd1', toComp: 'c2', toPin: 'gnd', color: '#1e293b' },
      { id: 'w4', fromComp: 'c1', fromPin: 'd6', toComp: 'c3', toPin: 'red', color: '#ef4444' },
      { id: 'w5', fromComp: 'c1', fromPin: 'd5', toComp: 'c3', toPin: 'green', color: '#22c55e' },
      { id: 'w6', fromComp: 'c1', fromPin: 'd3', toComp: 'c3', toPin: 'blue', color: '#3b82f6' },
      { id: 'w7', fromComp: 'c3', fromPin: 'cathode', toComp: 'c1', toPin: 'gnd2', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل مستشعر الحرارة TMP36 بالمنفذ التناظري A0', descAr: 'الأردوينو يقرأ الجهد ويحوله إلى درجات حرارة مئوية حقيقية.', highlightComp: 'c2' }
    ],
    simulationBehavior: { isClosedLoop: true, tempSensorControl: true, currentTempC: 22 }
  },
  {
    id: 36,
    level: 4,
    titleAr: 'قفل الطرقات السري (Secret Knock Lock)',
    titleEn: 'Secret Knock Servo Safe Lock',
    taglineAr: 'اطرق على الصندوق بالشفرة الصحيحة ليفتح المحرك القفل!',
    storyAr: 'صندوق كنز سري لا يفتح إلا لمن يطرق 3 طرقات بالإيقاع السري الصحيح.',
    conceptAr: 'استخدام الجرس (Piezo) كمستشعر للاهتزاز والتحكم في زاوية محرك السيرفو.',
    difficulty: 'متقدم',
    duration: '7 دقائق',
    arduinoCode: `int knockPin = A0;
int servoPin = 9;
int knockCount = 0;

void setup() {
  pinMode(knockPin, INPUT);
}

void loop() {
  int sensorReading = analogRead(knockPin);
  if (sensorReading > 100) {
    knockCount++;
    delay(200);
  }
  if (knockCount >= 3) {
    // Unlocked!
    knockCount = 0;
  }
}`,
    blockCode: `[كرر باستمرار]
  إذا استشعر الحساس طرقة:
    أضف 1 إلى عداد الطرقات
  إذا كان عداد الطرقات = 3:
    دور محرك السيرفو إلى 90° (افتح القفل!)`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 260, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'buzzer', x: 500, y: 140, rotation: 0 },
      { instanceId: 'c3', type: 'servo_motor', x: 620, y: 180, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'a0', toComp: 'c2', toPin: 'pos', color: '#0284c7' },
      { id: 'w2', fromComp: 'c2', fromPin: 'neg', toComp: 'c1', toPin: 'gnd1', color: '#1e293b' },
      { id: 'w3', fromComp: 'c1', fromPin: 'd9', toComp: 'c3', toPin: 'signal', color: '#f97316' },
      { id: 'w4', fromComp: 'c1', fromPin: '5v', toComp: 'c3', toPin: 'vcc', color: '#ef4444' },
      { id: 'w5', fromComp: 'c1', fromPin: 'gnd2', toComp: 'c3', toPin: 'gnd', color: '#78350f' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل عنصر Piezo كمدخل تناظري', descAr: 'الضغط والاهتزاز يولدان شحنات كهربائية يلتقطها المنفذ A0.', highlightComp: 'c2' }
    ],
    simulationBehavior: { isClosedLoop: true, knockTrigger: true }
  },
  {
    id: 37,
    level: 4,
    titleAr: 'شريط القياس بالليزر وشاشة LCD (Digital Tape Measure)',
    titleEn: 'Ultrasonic Tape Measure & 16x2 LCD',
    taglineAr: 'قس أبعاد غرفتك واعرضها على الشاشة الذكية!',
    storyAr: 'بناء متر قياس رقمي احترافي يعرض المسافة بدقة بالسنتيمتر والبوصة على شاشة LCD بلورية.',
    conceptAr: 'مكتبة LiquidCrystal وعرض البيانات النصية والعددية في الوقت الفعلي.',
    difficulty: 'متقدم',
    duration: '7 دقائق',
    arduinoCode: `#include <LiquidCrystal.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);
int trig = 9; int echo = 8;

void setup() {
  lcd.begin(16, 2);
  lcd.print("Digital Measure");
}

void loop() {
  int cm = 45; // Simulated reading
  lcd.setCursor(0, 1);
  lcd.print("Dist: "); lcd.print(cm); lcd.print(" cm   ");
  delay(200);
}`,
    blockCode: `[عند البدء]
  شغل شاشة LCD (16x2)
  اكتب في السطر الأول: "مقياس المسافة"
[كرر باستمرار]
  احسب المسافة واكتب: "المسافة: XX سم"`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 230, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'ultrasonic_hcsr04', x: 480, y: 120, rotation: 0 },
      { instanceId: 'c3', type: 'lcd_16x2', x: 540, y: 220, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: '5v', toComp: 'c3', toPin: 'vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c1', fromPin: 'gnd1', toComp: 'c3', toPin: 'gnd', color: '#1e293b' },
      { id: 'w3', fromComp: 'c1', fromPin: 'a4', toComp: 'c3', toPin: 'sda', color: '#0ea5e9' },
      { id: 'w4', fromComp: 'c1', fromPin: 'a5', toComp: 'c3', toPin: 'scl', color: '#f59e0b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل شاشة LCD عبر بروتوكول I2C', descAr: '4 أسلاك فقط كافية لتشغيل الشاشة وعرض النصوص والأرقام.', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, lcdText: { line1: 'Radar Measure', line2: 'Dist: 35.4 cm' } }
  },
  {
    id: 38,
    level: 4,
    titleAr: 'كاميرا المراقبة الحركية الذكية (PIR Security)',
    titleEn: 'PIR Motion Security Camera Trigger',
    taglineAr: 'التقط صوراً واطلق فلاش التنبيه عند مرور أي شخص!',
    storyAr: 'تأمين حديقة المنزل ضد الحيوانات المتسللة ليلاً بتفعيل فلاش الضوء وصافرة الإنذار.',
    conceptAr: 'مستشعر الحركة بالأشعة تحت الحمراء السلبية (PIR) والمقاطعات الرقمية.',
    difficulty: 'متقدم',
    duration: '6 دقائق',
    arduinoCode: `int pirPin = 2;
int ledPin = 13;
int buzzerPin = 8;

void setup() {
  pinMode(pirPin, INPUT);
  pinMode(ledPin, OUTPUT);
  pinMode(buzzerPin, OUTPUT);
}

void loop() {
  if (digitalRead(pirPin) == HIGH) {
    digitalWrite(ledPin, HIGH);
    tone(buzzerPin, 1500, 300);
    delay(1000);
  } else {
    digitalWrite(ledPin, LOW);
  }
}`,
    blockCode: `[كرر باستمرار]
  إذا اكتشف مستشعر PIR حركة:
    أضئ كشاف الفلاش الأبيض 💡
    أطلق نغمة التحذير 🚨
  وإلا:
    أبقِ الأضواء مطفأة`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 260, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'pir_motion', x: 510, y: 140, rotation: 0 },
      { instanceId: 'c3', type: 'led_white', x: 620, y: 140, rotation: 0 },
      { instanceId: 'c4', type: 'buzzer', x: 620, y: 230, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: '5v', toComp: 'c2', toPin: 'vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c1', fromPin: 'gnd1', toComp: 'c2', toPin: 'gnd', color: '#1e293b' },
      { id: 'w3', fromComp: 'c1', fromPin: 'd2', toComp: 'c2', toPin: 'out', color: '#f59e0b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل مستشعر الحركة PIR', descAr: 'اضغط على زر محاكاة الحركة في الحساس لرؤية استجابة الإنذار الفورية.', highlightComp: 'c2' }
    ],
    simulationBehavior: { isClosedLoop: true, pirMotionTrigger: true }
  },
  {
    id: 39,
    level: 4,
    titleAr: 'نرد المايكروبت الرقمي بالاهتزاز (micro:bit Dice)',
    titleEn: 'micro:bit Shake Digital Dice',
    taglineAr: 'هز اللوحة لتحصل على رقم نرد عشوائي من 1 إلى 6!',
    storyAr: 'وداعاً لفقدان أحجار النرد في ألعاب الطاولة! اصنع نردك الرقمي التفاعلي بشاشة الـ 25 LED.',
    conceptAr: 'مستشعر التسارع المدمج (Accelerometer) وتوليد الأرقام العشوائية Random().',
    difficulty: 'مبتدئ+',
    duration: '5 دقائق',
    arduinoCode: `// micro:bit Shake Dice
input.onGesture(Gesture.Shake, function () {
    let dice = randint(1, 6)
    basic.showNumber(dice)
    music.playTone(523, music.beat(BeatFraction.Eighth))
})`,
    blockCode: `[عند اهتزاز المايكروبت 📳]
  اختر رقماً عشوائياً بين (1) و (6)
  اعرض الرقم على شاشة الـ LEDs
  شغل نغمة رمي النرد 🎲`,
    components: [
      { instanceId: 'c1', type: 'microbit', x: 380, y: 190, rotation: 0 }
    ],
    wires: [],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'استكشاف ميزات لوحة micro:bit المدمجة', descAr: 'تحتوي على مصفوفة 25 مصباح LED ومستشعر اهتزاز مدمج.', highlightComp: 'c1' },
      { stepNumber: 2, titleAr: 'هز اللوحة بالماوس', descAr: 'اضغط على زر الهز لتوليد رقم نرد جديد وإطلاقه على الشاشة.', highlightComp: 'c1' }
    ],
    simulationBehavior: { isClosedLoop: true, microbitMatrix: 'dice', diceValue: 5 }
  },
  {
    id: 40,
    level: 4,
    titleAr: 'بوصلة المايكروبت الذكية (micro:bit Compass)',
    titleEn: 'micro:bit Smart Navigation Compass',
    taglineAr: 'تحدد لك اتجاه الشمال والشرق والجنوب والغرب بدقة!',
    storyAr: 'دليلك في رحلات الاستكشاف والمخيمات لمعرفة الاتجاهات الجغرافية كالمستكشفين القدماء.',
    conceptAr: 'مستشعر المجال المغناطيسي (Magnetometer) وحساب زاوية السمت.',
    difficulty: 'مبتدئ+',
    duration: '5 دقائق',
    arduinoCode: `// micro:bit Compass Pathfinder
basic.forever(function () {
    let degrees = input.compassHeading()
    if (degrees < 45 || degrees > 315) {
        basic.showString("N")
    } else if (degrees < 135) {
        basic.showString("E")
    } else if (degrees < 225) {
        basic.showString("S")
    } else {
        basic.showString("W")
    }
})`,
    blockCode: `[كرر باستمرار]
  احسب زاوية البوصلة المغناطيسية
  إذا كانت الزاوية تشير للشمال: اعرض "N" ⬆️
  إذا كانت للشرق: اعرض "E" ➡️
  إذا كانت للجنوب: اعرض "S" ⬇️
  إذا كانت للغرب: اعرض "W" ⬅️`,
    components: [
      { instanceId: 'c1', type: 'microbit', x: 380, y: 190, rotation: 0 }
    ],
    wires: [],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تدوير البوصلة الافتراضية', descAr: 'حرك مقبض اتجاه البوصلة لتشاهد تغير الحرف الدال على الاتجاه.', highlightComp: 'c1' }
    ],
    simulationBehavior: { isClosedLoop: true, microbitMatrix: 'compass', compassDirection: 'N' }
  },

  // ==========================================
  // LEVEL 5: MASTER STEM ROBOTICIST (CIRCUITS 41 - 50)
  // ==========================================
  {
    id: 41,
    level: 5,
    titleAr: 'محرك مركبة المريخ المزدوج (Dual Motor L293D H-Bridge)',
    titleEn: 'Mars Rover Dual Motor Drive (L293D)',
    taglineAr: 'تحكم في حركة محركين للأمام، للخلف، والدوران الحاد!',
    storyAr: 'قيادة عجلات مركبة استكشاف المريخ للتحرك عبر التضاريس الصخرية والدوران الذاتي.',
    conceptAr: 'دائرة جسر H وشريحة L293D للتحكم في اتجاه وسرعة محركين بتيارات عالية.',
    difficulty: 'خبير',
    duration: '8 دقائق',
    arduinoCode: `// Dual Motor L293D Controller
int m1_in1 = 2; int m1_in2 = 3;
int m2_in1 = 4; int m2_in2 = 5;

void setup() {
  pinMode(m1_in1, OUTPUT); pinMode(m1_in2, OUTPUT);
  pinMode(m2_in1, OUTPUT); pinMode(m2_in2, OUTPUT);
}

void forward() {
  digitalWrite(m1_in1, HIGH); digitalWrite(m1_in2, LOW);
  digitalWrite(m2_in1, HIGH); digitalWrite(m2_in2, LOW);
}

void pivotTurn() {
  digitalWrite(m1_in1, HIGH); digitalWrite(m1_in2, LOW);
  digitalWrite(m2_in1, LOW);  digitalWrite(m2_in2, HIGH);
}

void loop() {
  forward(); delay(3000);
  pivotTurn(); delay(1500);
}`,
    blockCode: `[كرر باستمرار]
  تحرك للأمام (المحركان يدوران معاً) لمدة 3 ثوانٍ
  التفاف دوراني في المكان لمدة 1.5 ثانية`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 230, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'breadboard_half', x: 530, y: 190, rotation: 0 },
      { instanceId: 'c3', type: 'dc_motor', x: 440, y: 90, rotation: 0 },
      { instanceId: 'c4', type: 'dc_motor', x: 620, y: 90, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'd2', toComp: 'c3', toPin: 'term1', color: '#ef4444' },
      { id: 'w2', fromComp: 'c1', fromPin: 'd3', toComp: 'c3', toPin: 'term2', color: '#1e293b' },
      { id: 'w3', fromComp: 'c1', fromPin: 'd4', toComp: 'c4', toPin: 'term1', color: '#22c55e' },
      { id: 'w4', fromComp: 'c1', fromPin: 'd5', toComp: 'c4', toPin: 'term2', color: '#1e293b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل محركي اليمين واليسار', descAr: 'الأردوينو يرسل إشارات الاتجاه لعجلات المركبة الفضائية.', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, dualMotorRover: true }
  },
  {
    id: 42,
    level: 5,
    titleAr: 'روبوت تفادي العوائق الذاتي (Autonomous Obstacle Avoider)',
    titleEn: 'Autonomous Ultrasonic Obstacle Avoider Robot',
    taglineAr: 'روبوت ذكي يستكشف الغرفة بدون أن يصطدم بأي جدار!',
    storyAr: 'مثل المكنسة الكهربائية الذكية: يقيس المسافة باستمرار وإذا وجد عائقاً يلتف ويبحث عن مسار خالٍ.',
    conceptAr: 'خوارزمية الملاحة المستقلة: مسح الحساس، تقييم الأمان، وتعديل مسار المحركات.',
    difficulty: 'خبير',
    duration: '8 دقائق',
    arduinoCode: `// Obstacle Avoider Logic
int trig = 9; int echo = 8;

void loop() {
  int dist = readUltrasonic();
  if (dist < 20) {
    // Obstacle detected! Stop and Turn Right
    stopMotors();
    turnRight();
    delay(600);
  } else {
    driveForward();
  }
}`,
    blockCode: `[كرر باستمرار]
  قس المسافة أمام الروبوت
  إذا كانت المسافة < 20 سم:
    توقف فوراً! التفت لليمين للبحث عن مسار آمن
  وإلا:
    واصل التقدم للأمام بسرعة ثابتة`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 230, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'ultrasonic_hcsr04', x: 490, y: 110, rotation: 0 },
      { instanceId: 'c3', type: 'dc_motor', x: 440, y: 240, rotation: 0 },
      { instanceId: 'c4', type: 'dc_motor', x: 600, y: 240, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'd9', toComp: 'c2', toPin: 'trig', color: '#3b82f6' },
      { id: 'w2', fromComp: 'c1', fromPin: 'd8', toComp: 'c2', toPin: 'echo', color: '#10b981' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تركيب عيون الروبوت (حساس الموجات)', descAr: 'يقوم الحساس بمسح المحيط أمام الروبوت لاتخاذ قرارات التوجيه.', highlightComp: 'c2' }
    ],
    simulationBehavior: { isClosedLoop: true, obstacleAvoiderActive: true }
  },
  {
    id: 43,
    level: 5,
    titleAr: 'شريط الإضاءة الماسي المتتابع (8-LED Shift Register 74HC595)',
    titleEn: 'Knight Rider 8-LED Scanner (74HC595)',
    taglineAr: 'تحكم في 8 مصابيح بـ 3 أسلاك فقط من الأردوينو!',
    storyAr: 'تأثير إضاءة السيارة الخارقة المستقبلية التي تتنقل الأضواء فيها ذهاباً وإياباً بانسيابية مذهلة.',
    conceptAr: 'مسجل الإزاحة المتسلسل (Serial-to-Parallel Shift Register) وتوفير منافذ المتحكم.',
    difficulty: 'خبير',
    duration: '8 دقائق',
    arduinoCode: `int dataPin = 4;
int latchPin = 5;
int clockPin = 6;

void setup() {
  pinMode(dataPin, OUTPUT);
  pinMode(latchPin, OUTPUT);
  pinMode(clockPin, OUTPUT);
}

void loop() {
  for (int i = 0; i < 8; i++) {
    digitalWrite(latchPin, LOW);
    shiftOut(dataPin, clockPin, MSBFIRST, (1 << i));
    digitalWrite(latchPin, HIGH);
    delay(100);
  }
}`,
    blockCode: `[كرر باستمرار]
  مرر إشارة الضوء من المصباح 1 إلى 8 بتتابع سريع
  اعكس المسار من 8 إلى 1 لتوليد حركة الماسح الضوئي ✨`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 230, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'breadboard_half', x: 530, y: 190, rotation: 0 },
      { instanceId: 'c3', type: 'led_red', x: 440, y: 120, rotation: 0 },
      { instanceId: 'c4', type: 'led_red', x: 480, y: 120, rotation: 0 },
      { instanceId: 'c5', type: 'led_red', x: 520, y: 120, rotation: 0 },
      { instanceId: 'c6', type: 'led_red', x: 560, y: 120, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'd4', toComp: 'c2', toPin: 'term1', color: '#3b82f6' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'ربط مسجل الإزاحة ومصفوفة الـ LEDs', descAr: 'إرسال بايت بيانات ثنائي يضيء المصابيح الثمانية بتأثيرات ساحرة.', highlightComp: 'c1' }
    ],
    simulationBehavior: { isClosedLoop: true, knightRiderChaser: true }
  },
  {
    id: 44,
    level: 5,
    titleAr: 'قوس قزح نيو بكسل الذكي (Rainbow NeoPixel Strip)',
    titleEn: 'Addressable RGB NeoPixel Rainbow Animator',
    taglineAr: 'اصنع مفاعل الرجل الحديدي المضيء في صدرك!',
    storyAr: 'برمجة شريط أضواء نيو بكسل السحرية لتعرض ألوان الطيف السبعة ومؤثرات دوامة الألوان.',
    conceptAr: 'بروتوكول WS2812B الرقمي بسلك بيانات واحد ومعادلات تدرج الألوان HSL.',
    difficulty: 'خبير',
    duration: '7 دقائق',
    arduinoCode: `#include <Adafruit_NeoPixel.h>
#define PIN 6
#define NUMPIXELS 8
Adafruit_NeoPixel strip(NUMPIXELS, PIN, NEO_GRB + NEO_KHZ800);

void setup() {
  strip.begin();
  strip.show();
}

void loop() {
  for (int i = 0; i < NUMPIXELS; i++) {
    strip.setPixelColor(i, strip.Color(255, 0, 150)); // Pink Magic
    strip.show();
    delay(100);
  }
}`,
    blockCode: `[عند البدء]
  شغل شريط NeoPixel المكون من 8 لمبات
[كرر باستمرار]
  اعرض دوامة ألوان قوس قزح المتحركة بانسيابية 🌈`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 230, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'neopixel_strip', x: 520, y: 180, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: '5v', toComp: 'c2', toPin: 'vcc', color: '#ef4444' },
      { id: 'w2', fromComp: 'c1', fromPin: 'gnd1', toComp: 'c2', toPin: 'gnd', color: '#1e293b' },
      { id: 'w3', fromComp: 'c1', fromPin: 'd6', toComp: 'c2', toPin: 'din', color: '#a855f7' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل سلك البيانات DIN بالمنفذ D6', descAr: 'سلك واحد فقط يتحكم في لون وإضاءة كل مصباح في الشريط بشكل مستقل.', highlightComp: 'c2' }
    ],
    simulationBehavior: { isClosedLoop: true, neoPixelRainbow: true }
  },
  {
    id: 45,
    level: 5,
    titleAr: 'سقاية النباتات التلقائية الذكية (Smart Plant Watering)',
    titleEn: 'Automated Greenhouse Plant Irrigation',
    taglineAr: 'نباتاتك لن تعطش أبداً حتى أثناء سفرك!',
    storyAr: 'نظام ري ذكي يستشعر جفاف التربة ويفتح صمام الماء عبر محرك السيرفو مع رسالة تنبيه على الشاشة.',
    conceptAr: 'أنظمة التحكم ذات التغذية الراجعة المغلقة (Closed-Loop Feedback System).',
    difficulty: 'خبير',
    duration: '8 دقائق',
    arduinoCode: `int sensorPin = A0;
int servoPin = 9;

void loop() {
  int moisture = analogRead(sensorPin);
  if (moisture < 300) {
    // Soil is Dry! Open Valve
    setServoAngle(90);
    delay(2000);
    setServoAngle(0);
  }
  delay(1000);
}`,
    blockCode: `[كرر باستمرار]
  اقرأ رطوبة التربة من الحساس
  إذا كانت التربة جافة:
    افتح صمام مياه الري بالسيرفو (90°) لمدة ثانيتين
    اعرض على الشاشة: "جاري ري النبتة 💧"`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 230, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'photoresistor_ldr', x: 480, y: 130, rotation: 0 },
      { instanceId: 'c3', type: 'servo_motor', x: 620, y: 130, rotation: 0 },
      { instanceId: 'c4', type: 'lcd_16x2', x: 530, y: 240, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'a0', toComp: 'c2', toPin: 'pin1', color: '#0284c7' },
      { id: 'w2', fromComp: 'c1', fromPin: 'd9', toComp: 'c3', toPin: 'signal', color: '#f97316' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'بناء دائرة السقاية التلقائية', descAr: 'عند انخفاض القراءة يدور محرك السيرفو لفتح صمام الماء تلقائياً.', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, plantWateringActive: true }
  },
  {
    id: 46,
    level: 5,
    titleAr: 'روبوت التحكم عن بعد بالأشعة تحت الحمراء (IR Remote Robot)',
    titleEn: 'IR Remote-Controlled Exploration Rover',
    taglineAr: 'تحكم في مركبتك باستخدام ريموت التلفزيون اللاسلكي!',
    storyAr: 'تحويل أي ريموت كنترول في منزلك إلى جهاز تحكم لاسلكي لقيادة روبوتك في كل الاتجاهات.',
    conceptAr: 'فك تشفير حزم الأشعة تحت الحمراء (Hexadecimal IR Decoding).',
    difficulty: 'خبير',
    duration: '8 دقائق',
    arduinoCode: `// IR Remote Receiver Command Decoder
#include <IRremote.h>
int RECV_PIN = 7;

void setup() {
  IrReceiver.begin(RECV_PIN);
}

void loop() {
  if (IrReceiver.decode()) {
    uint32_t cmd = IrReceiver.decodedIRData.command;
    if (cmd == 0x18) { driveForward(); }
    else if (cmd == 0x52) { driveReverse(); }
    IrReceiver.resume();
  }
}`,
    blockCode: `[كرر باستمرار]
  استقبل إشارة الريموت اللاسلكية
  إذا ضغط زر السهم للأعلى: تحرك للأمام ⬆️
  إذا ضغط زر السهم للأسفل: ارجع للخلف ⬇️`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 230, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'pir_motion', x: 480, y: 130, rotation: 0 },
      { instanceId: 'c3', type: 'dc_motor', x: 620, y: 130, rotation: 0 },
      { instanceId: 'c4', type: 'dc_motor', x: 620, y: 230, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'd7', toComp: 'c2', toPin: 'out', color: '#f59e0b' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'توصيل مستقبل الإشارات اللاسلكية', descAr: 'يلتقط المستقبل الأوامر اللاسلكية المشفرة ويترجمها لحركات دقيقة.', highlightComp: 'c2' }
    ],
    simulationBehavior: { isClosedLoop: true, irRemoteActive: true }
  },
  {
    id: 47,
    level: 5,
    titleAr: 'خزنة الأرقام السرية الرقمية (Digital Keypad Safe Lock)',
    titleEn: 'Digital Keypad 4x4 Safe Security System',
    taglineAr: 'أدخل الرمز السري 1-2-3-4 لتفتح الخزنة!',
    storyAr: 'نظام أمني للخزائن الرقمية: كلمة مرور صحيحة تفتح القفل بضوء أخضر، ورمز خاطئ يطلق الإنذار.',
    conceptAr: 'مصفوفة المفاتيح 2D Multiplexing ومطابقة السلاسل النصية في الذاكرة.',
    difficulty: 'خبير',
    duration: '8 دقائق',
    arduinoCode: `String secretCode = "1234";
String inputCode = "";

void checkPasscode(char key) {
  inputCode += key;
  if (inputCode.length() == 4) {
    if (inputCode == secretCode) {
      // Access Granted!
      digitalWrite(13, HIGH); // Green Light
      unlockServo();
    } else {
      // Wrong Passcode!
      digitalWrite(12, HIGH); // Red Alarm
      tone(8, 500, 500);
    }
    inputCode = "";
  }
}`,
    blockCode: `[كرر باستمرار]
  استقبل الأرقام المدخلة من لوحة المفاتيح
  إذا تطابقت الأرقام مع الرمز "1234":
    افتح الخزنة وأضئ بالأخضر 🔓
  وإلا:
    أطلق إنذار الرمز الخاطئ بالأحمر ❌`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 230, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'dip_switch', x: 480, y: 140, rotation: 0 },
      { instanceId: 'c3', type: 'servo_motor', x: 620, y: 140, rotation: 0 },
      { instanceId: 'c4', type: 'led_green', x: 500, y: 240, rotation: 0 },
      { instanceId: 'c5', type: 'led_red', x: 580, y: 240, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'd9', toComp: 'c3', toPin: 'signal', color: '#f97316' },
      { id: 'w2', fromComp: 'c1', fromPin: 'd13', toComp: 'c4', toPin: 'anode', color: '#22c55e' },
      { id: 'w3', fromComp: 'c1', fromPin: 'd12', toComp: 'c5', toPin: 'anode', color: '#ef4444' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'بناء نظام التحقق من الأرقام السرية', descAr: 'جرب إدخال الرمز الصحيح لمشاهدة دوران محرك فتح الخزنة.', highlightComp: 'c3' }
    ],
    simulationBehavior: { isClosedLoop: true, safeLockActive: true }
  },
  {
    id: 48,
    level: 5,
    titleAr: 'محادثة المايكروبت اللاسلكية المشفرة (micro:bit Radio Chat)',
    titleEn: 'micro:bit Encrypted 2.4GHz Radio Chat',
    taglineAr: 'تحدث مع صديقك وأرسل رسائل سرية لاسلكية عبر الهواء!',
    storyAr: 'جهازان يتحدثان لاسلكياً عبر موجات الراديو لإرسال وجوه تعبيرية ورسائل نصية سريعة.',
    conceptAr: 'إرسال واستقبال حزم الراديو 2.4 GHz (Radio Packet Broadcasting).',
    difficulty: 'متوسط+',
    duration: '6 دقائق',
    arduinoCode: `// micro:bit Radio Transmitter / Receiver
radio.setGroup(1)

input.onButtonPressed(Button.A, function () {
    radio.sendString("HELLO!")
    basic.showIcon(IconNames.Happy)
})

radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})`,
    blockCode: `[عند البدء]
  اضبط قناة الراديو على المجموعة (1)
[عند الضغط على الزر A]
  أرسل الرسالة اللاسلكية: "مرحباً!" عبر الهواء 📡
[عند استلام رسالة لاسلكية]
  اعرض الرسالة الواردة على شاشة الـ LEDs مع ابتسامة 😊`,
    components: [
      { instanceId: 'c1', type: 'microbit', x: 260, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'microbit', x: 530, y: 190, rotation: 0 }
    ],
    wires: [],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'إنشاء اتصال الراديو بين اللوحتين', descAr: 'اضغط على زر الإرسال في اللوحة الأولى لتظهر الرسالة فوراً على شاشة اللوحة الثانية.', highlightComp: 'c1' }
    ],
    simulationBehavior: { isClosedLoop: true, microbitRadioChat: true }
  },
  {
    id: 49,
    level: 5,
    titleAr: 'برج تتبع الشمس للطاقة الشمسية (Smart Solar Tracker)',
    titleEn: 'Dual-Axis Smart Solar Panel Sun Tracker',
    taglineAr: 'لوح طاقة شمسية يدور تلقائياً مع حركة الشمس في السماء!',
    storyAr: 'توليد أقصى طاقة كهربائية نظيفة بجعل اللوح الشمسي يتبع مصدر الضوء كزهرة دوار الشمس.',
    conceptAr: 'خوارزمية التتبع التناضحي ومقارنة قراءات مستشعري LDR لتوجيه السيرفو.',
    difficulty: 'خبير',
    duration: '8 دقائق',
    arduinoCode: `int ldrLeft = A0;
int ldrRight = A1;
int servoPin = 9;
int currentAngle = 90;

void loop() {
  int leftVal = analogRead(ldrLeft);
  int rightVal = analogRead(ldrRight);

  if (leftVal > rightVal + 20) {
    currentAngle = min(180, currentAngle + 2);
  } else if (rightVal > leftVal + 20) {
    currentAngle = max(0, currentAngle - 2);
  }
  setServoAngle(currentAngle);
  delay(50);
}`,
    blockCode: `[كرر باستمرار]
  قارن شدة الضوء بين الحساس الأيمن والحساس الأيسر
  إذا كان الضوء أقوى جهة اليمين: وجه اللوح لليمين
  إذا كان الضوء أقوى جهة اليسار: وجه اللوح لليسار
  حافظ على مواجهة اللوح للشمس دائماً ☀️`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 230, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'photoresistor_ldr', x: 460, y: 110, rotation: 0 },
      { instanceId: 'c3', type: 'photoresistor_ldr', x: 560, y: 110, rotation: 0 },
      { instanceId: 'c4', type: 'servo_motor', x: 510, y: 220, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'a0', toComp: 'c2', toPin: 'pin1', color: '#0284c7' },
      { id: 'w2', fromComp: 'c1', fromPin: 'a1', toComp: 'c3', toPin: 'pin1', color: '#0284c7' },
      { id: 'w3', fromComp: 'c1', fromPin: 'd9', toComp: 'c4', toPin: 'signal', color: '#f97316' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'بناء متتبع الطاقة الشمسية الذكي', descAr: 'حرك مصدر الضوء يميناً ويساراً وراقب محرك السيرفو وهو يوجه اللوح نحو الضوء فوراً.', highlightComp: 'c4' }
    ],
    simulationBehavior: { isClosedLoop: true, solarTrackerActive: true }
  },
  {
    id: 50,
    level: 5,
    titleAr: 'المنظومة المركزية للمنزل الذكي الشامل (Master IoT Smart Home)',
    titleEn: 'Master Integrated IoT Smart Home Automation Hub',
    taglineAr: 'مشروع التخرج الأسطوري: منزل المستقبل الذكي المتكامل!',
    storyAr: 'أنت الآن المخترع العبقري! تحكم شامل في أضواء المنزل، مراوح التهوية، أمان الأبواب، ومراقبة الحرارة.',
    conceptAr: 'دمج كافة الحساسات والمشغلات في نظام تحكم مركزي متعدد المهام (Finite State Machine).',
    difficulty: 'خبير+',
    duration: '10 دقائق',
    arduinoCode: `// Master Smart Home Dashboard
#include <LiquidCrystal.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  lcd.begin(16, 2);
  lcd.print("SMART HOME V1.0");
  pinMode(13, OUTPUT); // Smart Light
  pinMode(10, OUTPUT); // Fan Relay
  pinMode(8, OUTPUT);  // Alarm Buzzer
}

void loop() {
  // Read All Sensors in Real Time
  int lightLevel = analogRead(A0);
  int tempLevel = analogRead(A1);
  int motionDetected = digitalRead(7);

  // Automated Smart Decisions
  if (lightLevel < 200) digitalWrite(13, HIGH); else digitalWrite(13, LOW);
  if (tempLevel > 500)  digitalWrite(10, HIGH); else digitalWrite(10, LOW);
  if (motionDetected)   tone(8, 1800, 100);

  lcd.setCursor(0, 1);
  lcd.print("T:24C L:OK SEC:ON");
  delay(300);
}`,
    blockCode: `[كرر باستمرار في لوحة تحكم المنزل الذكي]
  1. راقب مستوى الضوء -> أشعل الأضواء إذا حل الظلام 💡
  2. راقب حرارة الجو -> شغل مروحة التكييف إذا اشتدت الحرارة 🌀
  3. راقب مستشعر الحركة -> فعل إنذار الحماية إذا اقترب متسلل 🚨
  4. اعرض حالة المنزل بالكامل على شاشة LCD المركزية 📊`,
    components: [
      { instanceId: 'c1', type: 'arduino_uno', x: 200, y: 190, rotation: 0 },
      { instanceId: 'c2', type: 'photoresistor_ldr', x: 450, y: 100, rotation: 0 },
      { instanceId: 'c3', type: 'temperature_tmp36', x: 550, y: 100, rotation: 0 },
      { instanceId: 'c4', type: 'pir_motion', x: 650, y: 100, rotation: 0 },
      { instanceId: 'c5', type: 'led_white', x: 450, y: 220, rotation: 0 },
      { instanceId: 'c6', type: 'dc_motor', x: 550, y: 220, rotation: 0 },
      { instanceId: 'c7', type: 'lcd_16x2', x: 670, y: 220, rotation: 0 },
      { instanceId: 'c8', type: 'buzzer', x: 450, y: 310, rotation: 0 }
    ],
    wires: [
      { id: 'w1', fromComp: 'c1', fromPin: 'a0', toComp: 'c2', toPin: 'pin1', color: '#0284c7' },
      { id: 'w2', fromComp: 'c1', fromPin: 'a1', toComp: 'c3', toPin: 'vout', color: '#0284c7' },
      { id: 'w3', fromComp: 'c1', fromPin: 'd7', toComp: 'c4', toPin: 'out', color: '#f59e0b' },
      { id: 'w4', fromComp: 'c1', fromPin: 'd13', toComp: 'c5', toPin: 'anode', color: '#ef4444' },
      { id: 'w5', fromComp: 'c1', fromPin: 'd10', toComp: 'c6', toPin: 'term1', color: '#22c55e' },
      { id: 'w6', fromComp: 'c1', fromPin: 'd8', toComp: 'c8', toPin: 'pos', color: '#a855f7' }
    ],
    animatedSteps: [
      { stepNumber: 1, titleAr: 'تثبيت المركز العصبي للمنزل الذكي', descAr: 'دمج كافة الحساسات والمشغلات والشاشة في لوحة تحكم ذكية واحدة.', highlightComp: 'c1' },
      { stepNumber: 2, titleAr: 'اختبار تشغيل النظام المتكامل', descAr: 'مبروك! لقد أكملت مسار الـ 50 دائرة وأصبحت مخترعاً إلكترونياً معتمداً!', highlightComp: 'c7' }
    ],
    simulationBehavior: { isClosedLoop: true, masterSmartHomeActive: true }
  }
];
