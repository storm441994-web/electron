// Catalog of electronic components for the interactive kids workbench
export const COMPONENT_CATEGORIES = [
  { id: 'all', nameAr: 'جميع العناصر', nameEn: 'All Components', icon: 'Sparkles' },
  { id: 'power', nameAr: 'مصادر الطاقة', nameEn: 'Power Sources', icon: 'BatteryCharging' },
  { id: 'outputs', nameAr: 'المخرجات والأضواء', nameEn: 'Outputs & Lights', icon: 'Lightbulb' },
  { id: 'inputs', nameAr: 'المفاتيح والتحكم', nameEn: 'Switches & Inputs', icon: 'Sliders' },
  { id: 'sensors', nameAr: 'الحساسات الذكية', nameEn: 'Smart Sensors', icon: 'Radio' },
  { id: 'semiconductors', nameAr: 'الترانزستور والمؤقتات', nameEn: 'ICs & Transistors', icon: 'Cpu' },
  { id: 'controllers', nameAr: 'المتحكمات والأردوينو', nameEn: 'Microcontrollers', icon: 'Gamepad2' },
  { id: 'boards', nameAr: 'لوحات التجارب', nameEn: 'Breadboards', icon: 'Grid' },
];

export const COMPONENTS_DATA = {
  // --- POWER SOURCES ---
  'coin_cell_3v': {
    id: 'coin_cell_3v',
    category: 'power',
    nameAr: 'بطارية قرصية 3V (CR2032)',
    nameEn: 'Coin Cell Battery 3V',
    descAr: 'بطارية دائرية خفيفة ممتازة لإضاءة مصباح LED والمشاريع الصغيرة.',
    voltage: 3.0,
    maxCurrent: 0.05,
    width: 90,
    height: 90,
    pins: [
      { id: 'pos', nameAr: 'موجب (+)', nameEn: 'Positive (+)', x: 45, y: 15, polarity: 'pos', color: '#ef4444' },
      { id: 'neg', nameAr: 'سالب (-)', nameEn: 'Negative (-)', x: 45, y: 75, polarity: 'neg', color: '#1e293b' }
    ]
  },
  'battery_9v': {
    id: 'battery_9v',
    category: 'power',
    nameAr: 'بطارية 9 فولت',
    nameEn: '9V Battery',
    descAr: 'بطارية قوية لتشغيل المحركات والدوائر المعقدة والأجراس الكهربائية.',
    voltage: 9.0,
    maxCurrent: 0.5,
    width: 80,
    height: 120,
    pins: [
      { id: 'pos', nameAr: 'موجب (+) أحمر', nameEn: 'Positive (+)', x: 26, y: 14, polarity: 'pos', color: '#ef4444' },
      { id: 'neg', nameAr: 'سالب (-) أسود', nameEn: 'Negative (-)', x: 54, y: 14, polarity: 'neg', color: '#1e293b' }
    ]
  },
  'battery_aa_pack': {
    id: 'battery_aa_pack',
    category: 'power',
    nameAr: 'حامل بطاريات 4.5V (3x AA)',
    nameEn: '4.5V Battery Pack (3x AA)',
    descAr: 'مصدر طاقة آمن ومثالي لمعظم تجارب الأطفال والدوائر الإلكترونية.',
    voltage: 4.5,
    maxCurrent: 0.8,
    width: 100,
    height: 80,
    pins: [
      { id: 'pos', nameAr: 'موجب (+)', nameEn: 'Positive (+)', x: 85, y: 22, polarity: 'pos', color: '#ef4444' },
      { id: 'neg', nameAr: 'سالب (-)', nameEn: 'Negative (-)', x: 85, y: 58, polarity: 'neg', color: '#1e293b' }
    ]
  },
  'bench_power': {
    id: 'bench_power',
    category: 'power',
    nameAr: 'مزود طاقة معملي رقمي (0-12V)',
    nameEn: 'Bench Power Supply',
    descAr: 'جهاز تحكم احترافي بالجهد يمكنك ضبطه حسب الحاجة لتجاربك المخبرية.',
    voltage: 5.0,
    maxCurrent: 2.0,
    width: 120,
    height: 90,
    pins: [
      { id: 'pos', nameAr: 'موجب (+)', nameEn: 'Positive (+)', x: 35, y: 72, polarity: 'pos', color: '#ef4444' },
      { id: 'neg', nameAr: 'سالب (GND)', nameEn: 'Ground (-)', x: 85, y: 72, polarity: 'neg', color: '#1e293b' }
    ]
  },

  // --- BREADBOARDS ---
  'breadboard_half': {
    id: 'breadboard_half',
    category: 'boards',
    nameAr: 'لوحة تجارب نصفية (400 نقطة)',
    nameEn: 'Half Breadboard (400 tie-points)',
    descAr: 'لوحة التوصيل السحرية التي تمكنك من بناء الدوائر بدون لحام بسهولة تامة.',
    width: 320,
    height: 190,
    isBreadboard: true,
    rows: 30,
    pins: [] // generated dynamically in breadboard helper
  },
  'breadboard_mini': {
    id: 'breadboard_mini',
    category: 'boards',
    nameAr: 'لوحة تجارب مصغرة (170 نقطة)',
    nameEn: 'Mini Breadboard (170 points)',
    descAr: 'لوحة تجارب صغيرة جداً ومرحة للدوائر السريعة والبسيطة.',
    width: 180,
    height: 120,
    isBreadboard: true,
    rows: 17,
    pins: []
  },

  // --- OUTPUTS & LIGHTS ---
  'led_red': {
    id: 'led_red',
    category: 'outputs',
    nameAr: 'مصباح LED أحمر (5mm)',
    nameEn: 'Red 5mm LED',
    descAr: 'دايود ضوئي باللون الأحمر، يضيء عند مرور التيار من المصعد (+) إلى المهبط (-).',
    color: '#ef4444',
    glowColor: 'rgba(239, 68, 68, 0.9)',
    forwardVoltage: 2.0,
    maxCurrent: 0.02, // 20mA
    width: 50,
    height: 80,
    pins: [
      { id: 'anode', nameAr: 'المصعد (+) الطرف الطويل', nameEn: 'Anode (+)', x: 18, y: 72, polarity: 'pos' },
      { id: 'cathode', nameAr: 'المهبط (-) الطرف القصير', nameEn: 'Cathode (-)', x: 32, y: 72, polarity: 'neg' }
    ]
  },
  'led_green': {
    id: 'led_green',
    category: 'outputs',
    nameAr: 'مصباح LED أخضر (5mm)',
    nameEn: 'Green 5mm LED',
    descAr: 'دايود ضوئي بلون أخضر زمردي جميل.',
    color: '#22c55e',
    glowColor: 'rgba(34, 197, 94, 0.9)',
    forwardVoltage: 2.2,
    maxCurrent: 0.02,
    width: 50,
    height: 80,
    pins: [
      { id: 'anode', nameAr: 'المصعد (+)', nameEn: 'Anode (+)', x: 18, y: 72, polarity: 'pos' },
      { id: 'cathode', nameAr: 'المهبط (-)', nameEn: 'Cathode (-)', x: 32, y: 72, polarity: 'neg' }
    ]
  },
  'led_blue': {
    id: 'led_blue',
    category: 'outputs',
    nameAr: 'مصباح LED أزرق (5mm)',
    nameEn: 'Blue 5mm LED',
    descAr: 'دايود ضوئي أزرق ساطع ومميز.',
    color: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.9)',
    forwardVoltage: 3.0,
    maxCurrent: 0.02,
    width: 50,
    height: 80,
    pins: [
      { id: 'anode', nameAr: 'المصعد (+)', nameEn: 'Anode (+)', x: 18, y: 72, polarity: 'pos' },
      { id: 'cathode', nameAr: 'المهبط (-)', nameEn: 'Cathode (-)', x: 32, y: 72, polarity: 'neg' }
    ]
  },
  'led_yellow': {
    id: 'led_yellow',
    category: 'outputs',
    nameAr: 'مصباح LED أصفر (5mm)',
    nameEn: 'Yellow 5mm LED',
    descAr: 'دايود ضوئي أصفر دافئ لإشارات التحذير والسيارات.',
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.9)',
    forwardVoltage: 2.1,
    maxCurrent: 0.02,
    width: 50,
    height: 80,
    pins: [
      { id: 'anode', nameAr: 'المصعد (+)', nameEn: 'Anode (+)', x: 18, y: 72, polarity: 'pos' },
      { id: 'cathode', nameAr: 'المهبط (-)', nameEn: 'Cathode (-)', x: 32, y: 72, polarity: 'neg' }
    ]
  },
  'led_rgb': {
    id: 'led_rgb',
    category: 'outputs',
    nameAr: 'مصباح RGB متعدد الألوان (4 أطراف)',
    nameEn: 'RGB Multi-Color LED',
    descAr: 'مصباح يحتوي على ثلاثة ألوان مدمجة (أحمر، أخضر، أزرق) لتوليد ملايين الألوان.',
    width: 70,
    height: 85,
    forwardVoltage: 2.2,
    pins: [
      { id: 'red', nameAr: 'طرف الأحمر (R)', nameEn: 'Red Pin', x: 14, y: 75, polarity: 'pos', color: '#ef4444' },
      { id: 'cathode', nameAr: 'المهبط المشترك (GND)', nameEn: 'Common Cathode (-)', x: 28, y: 78, polarity: 'neg', color: '#1e293b' },
      { id: 'green', nameAr: 'طرف الأخضر (G)', nameEn: 'Green Pin', x: 42, y: 75, polarity: 'pos', color: '#22c55e' },
      { id: 'blue', nameAr: 'طرف الأزرق (B)', nameEn: 'Blue Pin', x: 56, y: 75, polarity: 'pos', color: '#3b82f6' }
    ]
  },
  'buzzer': {
    id: 'buzzer',
    category: 'outputs',
    nameAr: 'جرس كهربائي (Piezo Buzzer)',
    nameEn: 'Piezo Electric Buzzer',
    descAr: 'عنصر صوتي يصدر نغمات وصفارات إنذار واضحة عند تدفق التيار فيه.',
    width: 70,
    height: 70,
    pins: [
      { id: 'pos', nameAr: 'موجب (+) أحمر', nameEn: 'Positive (+)', x: 24, y: 60, polarity: 'pos', color: '#ef4444' },
      { id: 'neg', nameAr: 'سالب (-) أسود', nameEn: 'Negative (-)', x: 46, y: 60, polarity: 'neg', color: '#1e293b' }
    ]
  },
  'dc_motor': {
    id: 'dc_motor',
    category: 'outputs',
    nameAr: 'محرك تيار مستمر (DC Motor + مروحة)',
    nameEn: 'DC Toy Motor with Fan',
    descAr: 'يحول الطاقة الكهربائية إلى طاقة حركية دورانية لتشغيل المراوح وعجلات السيارات.',
    width: 90,
    height: 90,
    pins: [
      { id: 'term1', nameAr: 'الطرف الأول (1)', nameEn: 'Terminal 1', x: 20, y: 75, color: '#ef4444' },
      { id: 'term2', nameAr: 'الطرف الثاني (2)', nameEn: 'Terminal 2', x: 70, y: 75, color: '#1e293b' }
    ]
  },
  'servo_motor': {
    id: 'servo_motor',
    category: 'outputs',
    nameAr: 'محرك سيرفو دقيق 9g (SG90)',
    nameEn: 'Micro Servo 9g (0-180°)',
    descAr: 'محرك ذكي يمكن تحديد زاوية دورانه بدقة من 0 إلى 180 درجة لحركات الروبوت.',
    width: 90,
    height: 70,
    pins: [
      { id: 'signal', nameAr: 'إشارة التحكم (برتقالي)', nameEn: 'PWM Signal', x: 25, y: 60, color: '#f97316' },
      { id: 'vcc', nameAr: 'طاقة 5V (أحمر)', nameEn: 'Power 5V', x: 45, y: 60, color: '#ef4444' },
      { id: 'gnd', nameAr: 'أرضي GND (بني)', nameEn: 'Ground GND', x: 65, y: 60, color: '#78350f' }
    ]
  },
  'neopixel_strip': {
    id: 'neopixel_strip',
    category: 'outputs',
    nameAr: 'شريط إضاءة نيو بكسل (8x NeoPixels)',
    nameEn: '8-LED NeoPixel RGB Strip',
    descAr: 'شريط رائع من 8 مصابيح ملونة يمكن التحكم في كل لون وسرعة وميض لكل لمبة عبر سلك واحد.',
    width: 220,
    height: 45,
    pins: [
      { id: 'din', nameAr: 'مدخل البيانات DIN', nameEn: 'Data In (DIN)', x: 15, y: 22, color: '#a855f7' },
      { id: 'vcc', nameAr: 'طاقة +5V', nameEn: 'Power 5V', x: 15, y: 35, color: '#ef4444' },
      { id: 'gnd', nameAr: 'أرضي GND', nameEn: 'Ground GND', x: 15, y: 10, color: '#1e293b' }
    ]
  },
  'lcd_16x2': {
    id: 'lcd_16x2',
    category: 'outputs',
    nameAr: 'شاشة نصية ذكية (LCD 16x2)',
    nameEn: '16x2 Character LCD Screen',
    descAr: 'شاشة إلكترونية ممتعة لعرض النصوص والرسائل وقراءات الحساسات بالأرقام.',
    width: 190,
    height: 80,
    pins: [
      { id: 'gnd', nameAr: 'GND', nameEn: 'Ground', x: 20, y: 70, color: '#1e293b' },
      { id: 'vcc', nameAr: 'VCC (+5V)', nameEn: 'Power 5V', x: 40, y: 70, color: '#ef4444' },
      { id: 'sda', nameAr: 'SDA (بيانات)', nameEn: 'SDA Data', x: 60, y: 70, color: '#0ea5e9' },
      { id: 'scl', nameAr: 'SCL (ساعة)', nameEn: 'SCL Clock', x: 80, y: 70, color: '#f59e0b' }
    ]
  },

  // --- INPUTS & SWITCHES ---
  'pushbutton': {
    id: 'pushbutton',
    category: 'inputs',
    nameAr: 'زر ضاغط لحظي (Pushbutton)',
    nameEn: 'Momentary Pushbutton',
    descAr: 'يصل التيار فقط أثناء الضغط عليه بإصبعك ويفصل فور تركه، كأزرار ألعاب الفيديو.',
    width: 60,
    height: 60,
    pins: [
      { id: 't1a', nameAr: 'طرف 1a', nameEn: 'Terminal 1a', x: 12, y: 16 },
      { id: 't1b', nameAr: 'طرف 1b', nameEn: 'Terminal 1b', x: 48, y: 16 },
      { id: 't2a', nameAr: 'طرف 2a', nameEn: 'Terminal 2a', x: 12, y: 44 },
      { id: 't2b', nameAr: 'طرف 2b', nameEn: 'Terminal 2b', x: 48, y: 44 }
    ]
  },
  'slide_switch': {
    id: 'slide_switch',
    category: 'inputs',
    nameAr: 'مفتاح انزلاقي (Slide Switch SPDT)',
    nameEn: 'SPDT Slide Switch',
    descAr: 'مفتاح يبقى في موضعه (تشغيل / إيقاف) مثل مفاتيح مصابيح الغرف.',
    width: 70,
    height: 45,
    pins: [
      { id: 'term1', nameAr: 'طرف 1', nameEn: 'Terminal 1', x: 16, y: 38 },
      { id: 'common', nameAr: 'الطرف المشترك (وسط)', nameEn: 'Common', x: 35, y: 38 },
      { id: 'term2', nameAr: 'طرف 2', nameEn: 'Terminal 2', x: 54, y: 38 }
    ]
  },
  'potentiometer': {
    id: 'potentiometer',
    category: 'inputs',
    nameAr: 'مقاومة متغيرة (Potentiometer 10kΩ)',
    nameEn: 'Rotary Potentiometer 10k',
    descAr: 'مقبض دوار يتيح لك التحكم السلس في شدة الإضاءة أو سرعة المحرك أو درجة الصوت.',
    width: 70,
    height: 75,
    resistance: 10000,
    pins: [
      { id: 'term1', nameAr: 'طرف أول (+5V أو GND)', nameEn: 'Terminal 1', x: 16, y: 65 },
      { id: 'wiper', nameAr: 'المنزلق (الإشارة Vout)', nameEn: 'Wiper Signal', x: 35, y: 65, color: '#3b82f6' },
      { id: 'term2', nameAr: 'طرف ثانٍ (GND أو +5V)', nameEn: 'Terminal 2', x: 54, y: 65 }
    ]
  },
  'dip_switch': {
    id: 'dip_switch',
    category: 'inputs',
    nameAr: 'مفتاح شفرات رقمي (4-DIP Switch)',
    nameEn: '4-Position DIP Switch',
    descAr: 'مجموعة من 4 مفاتيح مدمجة لاختيار أكواد سرية وتجربة المنطق الثنائي (Binary 0 & 1).',
    width: 90,
    height: 50,
    pins: [
      { id: 'in1', nameAr: 'مدخل 1', nameEn: 'In 1', x: 18, y: 10 },
      { id: 'in2', nameAr: 'مدخل 2', nameEn: 'In 2', x: 36, y: 10 },
      { id: 'in3', nameAr: 'مدخل 3', nameEn: 'In 3', x: 54, y: 10 },
      { id: 'in4', nameAr: 'مدخل 4', nameEn: 'In 4', x: 72, y: 10 },
      { id: 'out1', nameAr: 'مخرج 1', nameEn: 'Out 1', x: 18, y: 40 },
      { id: 'out2', nameAr: 'مخرج 2', nameEn: 'Out 2', x: 36, y: 40 },
      { id: 'out3', nameAr: 'مخرج 3', nameEn: 'Out 3', x: 54, y: 40 },
      { id: 'out4', nameAr: 'مخرج 4', nameEn: 'Out 4', x: 72, y: 40 }
    ]
  },

  // --- SMART SENSORS ---
  'photoresistor_ldr': {
    id: 'photoresistor_ldr',
    category: 'sensors',
    nameAr: 'مستشعر الضوء (Photoresistor LDR)',
    nameEn: 'Light Dependent Resistor (LDR)',
    descAr: 'تتغير مقاومته بتغير شدة الضوء الساقط عليه، رائع للمصابيح الليلية التلقائية.',
    width: 55,
    height: 70,
    pins: [
      { id: 'pin1', nameAr: 'طرف 1', nameEn: 'Pin 1', x: 18, y: 62 },
      { id: 'pin2', nameAr: 'طرف 2', nameEn: 'Pin 2', x: 37, y: 62 }
    ]
  },
  'ultrasonic_hcsr04': {
    id: 'ultrasonic_hcsr04',
    category: 'sensors',
    nameAr: 'مستشعر المسافات بالموجات (HC-SR04)',
    nameEn: 'Ultrasonic Distance Sensor',
    descAr: 'عيون الروبوت السحرية! يرسل موجات صوتية لقياس بعد الأجسام وتفادي الاصطدام بدقة.',
    width: 110,
    height: 65,
    pins: [
      { id: 'vcc', nameAr: 'طاقة VCC (+5V)', nameEn: 'VCC (+5V)', x: 30, y: 55, color: '#ef4444' },
      { id: 'trig', nameAr: 'المطلق Trig', nameEn: 'Trigger (Trig)', x: 47, y: 55, color: '#3b82f6' },
      { id: 'echo', nameAr: 'المستقبل Echo', nameEn: 'Echo', x: 63, y: 55, color: '#10b981' },
      { id: 'gnd', nameAr: 'أرضي GND', nameEn: 'Ground GND', x: 80, y: 55, color: '#1e293b' }
    ]
  },
  'pir_motion': {
    id: 'pir_motion',
    category: 'sensors',
    nameAr: 'مستشعر الحركة بالأشعة (PIR Sensor)',
    nameEn: 'PIR Motion Detector',
    descAr: 'يكتشف حركة الأشخاص والحيوانات، مثالي لأجهزة الإنذار والأبواب الذكية.',
    width: 80,
    height: 75,
    pins: [
      { id: 'gnd', nameAr: 'أرضي GND', nameEn: 'Ground', x: 22, y: 65, color: '#1e293b' },
      { id: 'out', nameAr: 'إشارة الخرج (Out)', nameEn: 'Signal Out', x: 40, y: 65, color: '#f59e0b' },
      { id: 'vcc', nameAr: 'طاقة VCC (+5V)', nameEn: 'Power 5V', x: 58, y: 65, color: '#ef4444' }
    ]
  },
  'temperature_tmp36': {
    id: 'temperature_tmp36',
    category: 'sensors',
    nameAr: 'مستشعر الحرارة الخطي (TMP36)',
    nameEn: 'TMP36 Temperature Sensor',
    descAr: 'يقيس درجة حرارة الجو المحيط بدقة ويحولها إلى جهد كهربائي مفهوم للأردوينو.',
    width: 60,
    height: 70,
    pins: [
      { id: 'vcc', nameAr: 'VCC (+5V)', nameEn: 'Power +5V', x: 18, y: 62, color: '#ef4444' },
      { id: 'vout', nameAr: 'Vout (جهد الإشارة)', nameEn: 'Analog Vout', x: 30, y: 62, color: '#3b82f6' },
      { id: 'gnd', nameAr: 'GND (أرضي)', nameEn: 'Ground GND', x: 42, y: 62, color: '#1e293b' }
    ]
  },

  // --- SEMICONDUCTORS & ICs ---
  'resistor_220': {
    id: 'resistor_220',
    category: 'semiconductors',
    nameAr: 'مقاوم حماية 220 أوم (أحمر-أحمر-بني)',
    nameEn: '220Ω Protection Resistor',
    descAr: 'يحمي مصابيح LED من الاحتراق عن طريق تقليل شدة التيار الكهربائي للمعدل الآمن.',
    resistance: 220,
    width: 65,
    height: 25,
    pins: [
      { id: 'p1', nameAr: 'طرف 1', nameEn: 'Pin 1', x: 6, y: 12 },
      { id: 'p2', nameAr: 'طرف 2', nameEn: 'Pin 2', x: 59, y: 12 }
    ]
  },
  'resistor_1k': {
    id: 'resistor_1k',
    category: 'semiconductors',
    nameAr: 'مقاوم 1 كيلو أوم (بني-أسود-أحمر)',
    nameEn: '1kΩ Resistor',
    descAr: 'مقاومة مناسبة لتغذية قاعدة الترانزستور ودوائر خفض الجهد.',
    resistance: 1000,
    width: 65,
    height: 25,
    pins: [
      { id: 'p1', nameAr: 'طرف 1', nameEn: 'Pin 1', x: 6, y: 12 },
      { id: 'p2', nameAr: 'طرف 2', nameEn: 'Pin 2', x: 59, y: 12 }
    ]
  },
  'resistor_10k': {
    id: 'resistor_10k',
    category: 'semiconductors',
    nameAr: 'مقاوم 10 كيلو أوم (بني-أسود-برتقالي)',
    nameEn: '10kΩ Pull-up Resistor',
    descAr: 'مقاوم رفع وتثبيت الإشارات الرقمية ودوائر مقسم الجهد مع الحساسات الضوئية.',
    resistance: 10000,
    width: 65,
    height: 25,
    pins: [
      { id: 'p1', nameAr: 'طرف 1', nameEn: 'Pin 1', x: 6, y: 12 },
      { id: 'p2', nameAr: 'طرف 2', nameEn: 'Pin 2', x: 59, y: 12 }
    ]
  },
  'transistor_npn': {
    id: 'transistor_npn',
    category: 'semiconductors',
    nameAr: 'ترانزستور NPN (2N2222)',
    nameEn: 'NPN Bipolar Transistor',
    descAr: 'المفتاح الإلكتروني السحري ومكبر الإشارات! يتحكم في التيارات الكبيرة بإشارة صغيرة جداً.',
    width: 60,
    height: 70,
    pins: [
      { id: 'collector', nameAr: 'المجمع (Collector)', nameEn: 'Collector (C)', x: 16, y: 62, color: '#ef4444' },
      { id: 'base', nameAr: 'القاعدة (Base)', nameEn: 'Base (B)', x: 30, y: 62, color: '#3b82f6' },
      { id: 'emitter', nameAr: 'الباعث (Emitter)', nameEn: 'Emitter (E)', x: 44, y: 62, color: '#1e293b' }
    ]
  },
  'timer_555': {
    id: 'timer_555',
    category: 'semiconductors',
    nameAr: 'المؤقت الزمني الشهير (NE555 Timer IC)',
    nameEn: 'NE555 Precision Timer IC',
    descAr: 'شريحة إلكترونية أسطورية لتوليد النبضات، الوميض المتكرر، وصفارات الإنذار الصوتية.',
    width: 90,
    height: 90,
    pins: [
      { id: 'p1_gnd', nameAr: '1: أرضي GND', nameEn: '1: GND', x: 15, y: 20 },
      { id: 'p2_trig', nameAr: '2: القدح Trigger', nameEn: '2: TRIG', x: 15, y: 40 },
      { id: 'p3_out', nameAr: '3: الخرج Output', nameEn: '3: OUT', x: 15, y: 60 },
      { id: 'p4_reset', nameAr: '4: التصفير Reset', nameEn: '4: RESET', x: 15, y: 80 },
      { id: 'p8_vcc', nameAr: '8: الطاقة VCC', nameEn: '8: VCC', x: 75, y: 20 },
      { id: 'p7_disch', nameAr: '7: التفريغ Disch', nameEn: '7: DISCH', x: 75, y: 40 },
      { id: 'p6_thres', nameAr: '6: العتبة Thres', nameEn: '6: THRES', x: 75, y: 60 },
      { id: 'p5_ctrl', nameAr: '5: التحكم Control', nameEn: '5: CTRL', x: 75, y: 80 }
    ]
  },
  'capacitor_electrolytic': {
    id: 'capacitor_electrolytic',
    category: 'semiconductors',
    nameAr: 'مكثف كيميائي (1000μF)',
    nameEn: '1000μF Capacitor',
    descAr: 'إسفنجة الطاقة الكهربائية! يخزن الشحنات ثم يفرغها تدريجياً لعمل تأثيرات التلاشي.',
    width: 55,
    height: 75,
    pins: [
      { id: 'pos', nameAr: 'موجب (+) الطرف الطويل', nameEn: 'Positive (+)', x: 20, y: 68, polarity: 'pos' },
      { id: 'neg', nameAr: 'سالب (-) الطرف المحدد', nameEn: 'Negative (-)', x: 35, y: 68, polarity: 'neg' }
    ]
  },
  'diode_1n4001': {
    id: 'diode_1n4001',
    category: 'semiconductors',
    nameAr: 'صمام ثنائي حماية (Diode 1N4001)',
    nameEn: '1N4001 Rectifier Diode',
    descAr: 'صمام أمان باتجاه واحد يسمح بمرور التيار في اتجاه واحد ويمنعه من الرجوع لحماية الدوائر.',
    width: 65,
    height: 25,
    pins: [
      { id: 'anode', nameAr: 'المصعد (Anode +)', nameEn: 'Anode (+)', x: 8, y: 12 },
      { id: 'cathode', nameAr: 'المهبط الفضي (Cathode -)', nameEn: 'Cathode (-)', x: 57, y: 12 }
    ]
  },

  // --- MICROCONTROLLERS ---
  'arduino_uno': {
    id: 'arduino_uno',
    category: 'controllers',
    nameAr: 'لوحة أردوينو أونو (Arduino Uno R3)',
    nameEn: 'Arduino Uno R3 Microcontroller',
    descAr: 'العقل المفكر الذكي للروبوتات والمشاريع! يقرأ الحساسات ويتحكم في الأضواء والمحركات.',
    width: 250,
    height: 180,
    pins: [
      // Power header
      { id: '5v', nameAr: 'مخرج 5V', nameEn: '5V Power', x: 88, y: 155, color: '#ef4444' },
      { id: '3v3', nameAr: 'مخرج 3.3V', nameEn: '3.3V Power', x: 74, y: 155, color: '#f59e0b' },
      { id: 'gnd1', nameAr: 'GND أرضي 1', nameEn: 'GND 1', x: 102, y: 155, color: '#1e293b' },
      { id: 'gnd2', nameAr: 'GND أرضي 2', nameEn: 'GND 2', x: 116, y: 155, color: '#1e293b' },
      { id: 'vin', nameAr: 'مدخل Vin', nameEn: 'Vin', x: 130, y: 155, color: '#9333ea' },
      // Analog pins
      { id: 'a0', nameAr: 'تناظري A0', nameEn: 'Analog A0', x: 160, y: 155, color: '#0284c7' },
      { id: 'a1', nameAr: 'تناظري A1', nameEn: 'Analog A1', x: 174, y: 155, color: '#0284c7' },
      { id: 'a2', nameAr: 'تناظري A2', nameEn: 'Analog A2', x: 188, y: 155, color: '#0284c7' },
      { id: 'a3', nameAr: 'تناظري A3', nameEn: 'Analog A3', x: 202, y: 155, color: '#0284c7' },
      { id: 'a4', nameAr: 'تناظري A4 (SDA)', nameEn: 'Analog A4', x: 216, y: 155, color: '#0284c7' },
      { id: 'a5', nameAr: 'تناظري A5 (SCL)', nameEn: 'Analog A5', x: 230, y: 155, color: '#0284c7' },
      // Digital Header Top
      { id: 'd13', nameAr: 'رقمي D13 (مصباح داخلي)', nameEn: 'Digital D13', x: 75, y: 22, color: '#10b981' },
      { id: 'd12', nameAr: 'رقمي D12', nameEn: 'Digital D12', x: 89, y: 22, color: '#10b981' },
      { id: 'd11', nameAr: 'رقمي ~D11 (PWM)', nameEn: 'Digital ~D11', x: 103, y: 22, color: '#10b981' },
      { id: 'd10', nameAr: 'رقمي ~D10 (PWM)', nameEn: 'Digital ~D10', x: 117, y: 22, color: '#10b981' },
      { id: 'd9', nameAr: 'رقمي ~D9 (PWM)', nameEn: 'Digital ~D9', x: 131, y: 22, color: '#10b981' },
      { id: 'd8', nameAr: 'رقمي D8', nameEn: 'Digital D8', x: 145, y: 22, color: '#10b981' },
      { id: 'd7', nameAr: 'رقمي D7', nameEn: 'Digital D7', x: 165, y: 22, color: '#10b981' },
      { id: 'd6', nameAr: 'رقمي ~D6 (PWM)', nameEn: 'Digital ~D6', x: 179, y: 22, color: '#10b981' },
      { id: 'd5', nameAr: 'رقمي ~D5 (PWM)', nameEn: 'Digital ~D5', x: 193, y: 22, color: '#10b981' },
      { id: 'd4', nameAr: 'رقمي D4', nameEn: 'Digital D4', x: 207, y: 22, color: '#10b981' },
      { id: 'd3', nameAr: 'رقمي ~D3 (PWM)', nameEn: 'Digital ~D3', x: 221, y: 22, color: '#10b981' },
      { id: 'd2', nameAr: 'رقمي D2', nameEn: 'Digital D2', x: 235, y: 22, color: '#10b981' },
      { id: 'gnd_top', nameAr: 'GND أرضي علوي', nameEn: 'GND Top', x: 61, y: 22, color: '#1e293b' }
    ]
  },
  'microbit': {
    id: 'microbit',
    category: 'controllers',
    nameAr: 'بطاقة بي بي سي مايكروبت (BBC micro:bit)',
    nameEn: 'BBC micro:bit Board',
    descAr: 'كمبيوتر جيبي تعليمي رائع مزود بشاشة 25 مصباح LED وحساسات مدمجة.',
    width: 170,
    height: 140,
    pins: [
      { id: 'p0', nameAr: 'منفذ 0 (P0)', nameEn: 'Pin 0 (P0)', x: 28, y: 125, color: '#f59e0b' },
      { id: 'p1', nameAr: 'منفذ 1 (P1)', nameEn: 'Pin 1 (P1)', x: 62, y: 125, color: '#f59e0b' },
      { id: 'p2', nameAr: 'منفذ 2 (P2)', nameEn: 'Pin 2 (P2)', x: 96, y: 125, color: '#f59e0b' },
      { id: '3v', nameAr: 'طاقة 3V', nameEn: 'Power 3V', x: 125, y: 125, color: '#ef4444' },
      { id: 'gnd', nameAr: 'أرضي GND', nameEn: 'Ground GND', x: 152, y: 125, color: '#1e293b' }
    ]
  }
};
