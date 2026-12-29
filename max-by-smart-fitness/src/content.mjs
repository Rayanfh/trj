// Everything a club manager would edit lives here: prices, clubs, classes, copy.
// Facts come from smartfitness.com.sa (memberships, contact, programs, FAQ pages).
// Run `npm run check-prices` to compare the prices below with the official site.

export const PRICES_CHECKED = '2026-12-29'
export const PHONE = '8001210016'
export const SITE = 'https://smartfitness.com.sa'

// Set to false when an offer ends: the site falls back to the regular price everywhere.
export const OFFERS = {
  yearEnd: { active: true, name: { ar: 'عرض نهاية السنة 2026', en: '2026 year-end offer' } },
  opening: { active: true, name: { ar: 'عرض الافتتاح', en: 'Opening offer' } },
}

// price = regular price in SAR. offer.price / offer.free (free days) apply while that offer is active.
export const CLUBS = [
  {
    id: 'men', branch: 21, side: 'male', site: 'obhur',
    name: { ar: 'ماكس رجال، أبحر', en: 'MAX men, Obhur' },
    who: { ar: 'للرجال', en: 'Men' },
    access: { ar: 'دخول جميع فروع الرجال', en: 'Entry to all men’s branches' },
    offer: 'yearEnd',
    any: [
      { m: 1, price: 690 },
      { m: 3, price: 2012, offer: { price: 1200, free: 30 } },
      { m: 6, price: 3047, offer: { price: 1800, free: 60 } },
      { m: 12, price: 4312, offer: { price: 2800, free: 90 } },
    ],
    morning: [{ m: 3, price: 1006 }, { m: 6, price: 1523 }, { m: 12, price: 2156 }],
  },
  {
    id: 'ladies', branch: 22, side: 'female', site: 'obhur',
    name: { ar: 'ماكس سيدات، أبحر', en: 'MAX Ladies, Obhur' },
    who: { ar: 'للسيدات', en: 'Ladies' },
    access: { ar: 'دخول جميع فروع السيدات', en: 'Entry to all ladies’ branches' },
    offer: 'yearEnd',
    any: [
      { m: 1, price: 862 },
      { m: 3, price: 2242, offer: { price: 1300, free: 30 } },
      { m: 6, price: 3277, offer: { price: 2100, free: 60 } },
      { m: 12, price: 5462, offer: { price: 3300, free: 90 } },
    ],
    morning: [{ m: 3, price: 1121 }, { m: 6, price: 1638 }, { m: 12, price: 2731 }],
  },
  {
    id: 'village', branch: 23, side: 'female', site: 'village',
    name: { ar: 'ماكس سيدات، ذا فيلج مول', en: 'MAX Ladies, The Village Mall' },
    who: { ar: 'للسيدات', en: 'Ladies' },
    access: { ar: 'دخول نادي ذا فيلج مول فقط', en: 'Entry to The Village Mall club only' },
    offer: 'opening',
    any: [
      { m: 3, price: 1850, offer: { price: 925 } },
      { m: 6, price: 2850, offer: { price: 1425 } },
      { m: 12, price: 4500, offer: { price: 2250 } },
    ],
    morning: null,
  },
]

export const ADDRESSES = {
  obhur: {
    name: { ar: 'أبحر الشمالية', en: 'North Obhur' },
    lines: { ar: '8575 عبدالله بن الخطاب، حي الشراع، جدة 23814', en: '8575 Abdullah Bin Al-Khattab St, Al Shiraa, Jeddah 23814' },
    code: 'JHYB8575',
    map: 'https://maps.app.goo.gl/8YB9LLAYcJETuZYC7',
    note: { ar: 'عنوان واحد فيه نادٍ للرجال ونادٍ للسيدات. اشتراك أبحر يدخلك أيضًا بقية فروع الرجال أو السيدات في جدة.', en: 'One address with a men’s club and a ladies’ club. An Obhur membership also gets you into the other men’s or ladies’ branches in Jeddah.' },
    street: '8575 Abdullah Bin Al-Khattab St, Al Shiraa', zip: '23814',
  },
  village: {
    name: { ar: 'ذا فيلج مول', en: 'The Village Mall' },
    lines: { ar: '5342 الأصالة 1، حي الأصالة، جدة 23738', en: '5342 Al-Asalah 1, Al-Asalah, Jeddah 23738' },
    code: 'JGRA5342',
    map: 'https://maps.app.goo.gl/TSQiEttwicJb5n2x5',
    note: { ar: 'نادٍ للسيدات داخل المول. اشتراك الافتتاح خاص بهذا النادي.', en: 'A ladies’ club at the mall. The opening membership is for this club only.' },
    street: '5342 Al-Asalah 1, Al-Asalah', zip: '23738',
  },
}

const c = (ar, en, dAr, dEn) => ({ name: { ar, en }, text: { ar: dAr, en: dEn } })

export const AQUA = [
  c('أكوا زومبا', 'Aqua Zumba', 'رقص وموسيقى داخل الماء', 'Dancing to music, in the water'),
  c('أكوا هيت', 'Aqua HIIT', 'فترات سريعة عالية الشدة', 'Fast, high-intensity intervals'),
  c('أكوا تاباتا', 'Aqua Tabata', 'جولات قصيرة مكثفة بينها راحة', 'Short hard rounds with rests between'),
  c('أكوا جسم كامل', 'Aqua Full Body', 'مقاومة الماء لكل الجسم', 'Water resistance for the whole body'),
  c('أكوا للجزء العلوي', 'Aqua Upper Body', 'قوة لكامل عضلات الجزء العلوي', 'Strength for every upper-body muscle'),
  c('أكوا للجزء السفلي', 'Aqua Lower Body', 'الوركان والفخذان والجذع والساق', 'Hips, thighs, core and calves'),
  c('أكوا إطالات', 'Aqua Stretch', 'تمدد واسترخاء وثبات وسط الماء', 'Stretch, relax and hold steady'),
]

export const CLASSES = [
  {
    id: 'strength', label: { ar: 'قوة', en: 'Strength' },
    list: [
      c('الضخ العضلي', 'Body Pump', 'بار وتكرارات كثيرة تمر على كل عضلة', 'Barbell, high reps, every muscle'),
      c('سنيرجي 360', 'Synergy 360', 'قوة وتوازن على جهاز سنيرجي 360', 'Strength and balance on the Synergy 360 rig'),
      c('كرة الوزن', 'Kettlebell', 'أوزان تشغّل الجسم كله وتزيد تحمّله', 'Weights that build whole-body endurance'),
      c('حبال المقاومة', 'TRX', 'وزن جسمك على الحبال، مرونة وتوازن', 'Your bodyweight on straps, for balance'),
      c('كامل الجسم', 'Full Body', 'مقاومة بالأثقال لكل الجسم في حصة', 'Weights for everything in one class'),
      c('الجزء العلوي', 'Upper Body', 'أثقال تقوّي الجزء العلوي', 'Weights for the upper half'),
      c('الجزء السفلي', 'Lower Body', 'أثقال تقوّي الجزء السفلي', 'Weights for the lower half'),
      c('العضلة الخلفية', 'Glutes', 'أثقال وباند مقاومة للشد والرفع', 'Weights and bands to lift and firm'),
      c('الجذع', 'Core', 'البطن وأسفل الظهر والجوانب والأرداف', 'Abs, lower back, sides and hips'),
      c('البطن', 'Abs', 'شد وتقوية لعضلات البطن', 'Tighten and strengthen the abs'),
      c('وزن الجسم', 'Body Weight', 'قوة وعضل من غير أي وزن إضافي', 'Build strength with no added weight'),
    ],
  },
  {
    id: 'cardio', label: { ar: 'حرق ولياقة', en: 'Cardio and burn' },
    list: [
      c('الدراجة الثابتة', 'Spinning', 'إنترفال على الدراجة يرفع تحمّلك', 'Bike intervals that build endurance'),
      c('زومبا', 'Zumba', 'رقص لكامل الجسم مع الموسيقى', 'Full-body dancing to music'),
      c('حرق عالٍ', 'HIIT', 'شدة عالية بينها فترات راحة', 'High intensity with rest between'),
      c('تاباتا', 'Tabata', 'جولات كثيفة سريعة وراحة قصيرة', 'Fast dense rounds, short rests'),
      c('كروس فت', 'CrossFit', 'حركات وظيفية ورفع أثقال بكثافة عالية', 'Functional moves and lifting, hard'),
      c('التمارين الدائرية', 'Circuit Training', 'ستة تمارين أو أكثر متتالية بلا راحة', 'Six or more exercises, no rest'),
      c('التمارين العسكرية', 'Bootcamp', 'تحمّل وقوة بأسلوب عسكري', 'Military-style strength and stamina'),
      c('الستب', 'Body Step', 'كارديو على منصة الستب', 'Cardio on the step platform'),
      c('كارديو مكس', 'Cardio Mix', 'كارديو ومقاومة لحرق الدهون', 'Cardio and resistance to burn fat'),
      c('التون', 'Tone', 'قوة وكارديو وجذع في حصة واحدة', 'Strength, cardio and core in one'),
      c('سترونق', 'Strong', 'كارديو عالي الشدة يرفع لياقتك', 'High-intensity cardio conditioning'),
    ],
  },
  {
    id: 'balance', label: { ar: 'مرونة وتوازن', en: 'Mobility and balance' },
    list: [
      c('بيلاتس', 'Pilates', 'حركة بطيئة تقوّم الجسم وتقوّيه', 'Slow work for posture and strength'),
      c('يوغا', 'Yoga', 'تمدد وتوازن وتنفس أفضل', 'Stretch, balance and better breathing'),
      c('الإطالات', 'Stretching', 'استرخاء يزيد المرونة ويخفف التشنج', 'Relax, loosen up, ease cramps'),
      c('كرة التوازن', 'Bosu', 'كارديو ومقاومة بوزن الجسم للتوازن', 'Cardio and bodyweight for balance'),
      c('الكرة السويسرية', 'Swiss Ball', 'ثبات وتقوية للجذع على الكرة', 'Stability and core work on the ball'),
      c('العصا', 'Stick', 'حركة أوسع للمفاصل باستخدام العصا', 'Joint mobility with a stick'),
    ],
  },
  {
    id: 'combat', label: { ar: 'قتال', en: 'Combat' },
    list: [
      c('كيك بوكسينق', 'Kickboxing', 'ركل ولكم يرفعان لياقة القلب', 'Kicks and punches for cardio fitness'),
      c('الفنون القتالية', 'MMA', 'كونغ فو وجودو وبوكسينق في تمرين واحد', 'Kung fu, judo and boxing in one workout'),
    ],
  },
]

export const FAQ = [
  [
    { ar: 'هل أقدر أوقف اشتراكي مؤقتًا؟', en: 'Can I freeze my membership?' },
    { ar: 'نعم، والإيقاف مجاني من حسابك في الموقع أو من النادي، وأقل مدة 5 أيام. اشتراك 3 أشهر يتوقف حتى 22 يومًا على مرتين، و6 أشهر حتى 45 يومًا على 3 مرات، و12 شهرًا حتى 90 يومًا على 4 مرات. تأكد من المدد الحالية وقت الاشتراك.', en: 'Yes. Freezing is free, from your account on the website or at the club, for at least 5 days at a time. A 3-month membership can pause for up to 22 days in 2 goes, 6 months for 45 days in 3, and 12 months for 90 days in 4. Check the current limits when you join.' },
  ],
  [
    { ar: 'هل يُسترد المبلغ لو غيّرت رأيي؟', en: 'Can I get a refund if I change my mind?' },
    { ar: 'إذا كان هذا أول اشتراك لك في اللياقة الذكية تقدر تسترد المبلغ خلال 48 ساعة. تجديد اشتراك سابق لا يُسترد.', en: 'If this is your first Smart Fitness membership, you can get a refund within 48 hours. Renewals are not refunded.' },
  ],
  [
    { ar: 'كيف أدفع؟', en: 'How can I pay?' },
    { ar: 'بمدى أو فيزا أو ماستركارد، أو بالتقسيط مع تابي أو تمارا. في النادي تقدر تدفع نقدًا كذلك.', en: 'By mada, Visa or Mastercard, or in instalments with Tabby or Tamara. You can also pay cash at the club.' },
  ],
  [
    { ar: 'هل فيه دخول يومي؟', en: 'Is there a day pass?' },
    { ar: 'لا. أقصر اشتراك شهر واحد في ناديي أبحر، و3 أشهر في ذا فيلج مول. وتقدر تحجز تجربة مجانية قبل أن تشترك.', en: 'No. The shortest membership is one month at the Obhur clubs and 3 months at The Village Mall. You can book a free trial before you join.' },
  ],
  [
    { ar: 'هل الحصص الجماعية بمبلغ إضافي؟', en: 'Do group classes cost extra?' },
    { ar: 'لا، الحصص الجماعية ضمن اشتراكك.', en: 'No. Group classes are part of your membership.' },
  ],
  [
    { ar: 'ما العمر المسموح؟', en: 'How old do I have to be?' },
    { ar: '16 سنة فأكثر.', en: '16 or older.' },
  ],
  [
    { ar: 'هل أحتاج فحصًا طبيًا للمسبح؟', en: 'Do I need a medical check to use the pool?' },
    { ar: 'لا.', en: 'No.' },
  ],
  [
    { ar: 'هل فيه غرف تبديل ومواقف سيارات؟', en: 'Are there changing rooms and parking?' },
    { ar: 'نعم، في النادي غرف لتبديل الملابس ودورات مياه ومواقف سيارات.', en: 'Yes. The clubs have changing rooms, toilets and parking.' },
  ],
  [
    { ar: 'هل أقدر أجيب أطفالي معي؟', en: 'Can my children wait at the club?' },
    { ar: 'لا يوجد مكان مخصص لانتظار الأطفال أو المرافقين.', en: 'No. There is no waiting area for children or companions.' },
  ],
  [
    { ar: 'هل أقدر أعطي رمز الدخول لأحد؟', en: 'Can I share my entry code?' },
    { ar: 'لا. الاشتراك والرمز لك وحدك.', en: 'No. The membership and the code are for you only.' },
  ],
  [
    { ar: 'ما ساعات العمل؟', en: 'What are the opening hours?' },
    { ar: 'اتصل على الرقم الموحد 8001210016 ويعطيك الفريق ساعات ناديك اليوم.', en: 'Call 8001210016 and the team will give you today’s hours for your club.' },
  ],
]

export const SOCIAL = [
  { ar: 'إنستغرام الرجال', en: 'Instagram, men', url: 'https://www.instagram.com/smartfitnesssa/' },
  { ar: 'إنستغرام السيدات', en: 'Instagram, ladies', url: 'https://www.instagram.com/smartfitnessladies/' },
  { ar: 'إكس الرجال', en: 'X, men', url: 'https://x.com/smartfitnesssa' },
  { ar: 'إكس السيدات', en: 'X, ladies', url: 'https://x.com/smartfitnesslad' },
  { ar: 'فيسبوك', en: 'Facebook', url: 'https://www.facebook.com/SmartFitnessSA' },
  { ar: 'يوتيوب', en: 'YouTube', url: 'https://www.youtube.com/channel/UCtD2Cll5RUCz9-1Odwthi8g' },
]
export const APPS = [
  { ar: 'التطبيق على آب ستور', en: 'App on the App Store', url: 'https://apps.apple.com/sa/app/smart-fitness-app/id6477891924' },
  { ar: 'التطبيق على جوجل بلاي', en: 'App on Google Play', url: 'https://play.google.com/store/apps/details?id=org.absat.booking.smart_fitness' },
]

export const T = {
  ar: {
    dir: 'rtl', other: 'en', otherName: 'English', file: 'index.html', otherFile: 'en.html',
    title: 'ماكس باي سمارت فتنس، نادٍ رياضي في أبحر الشمالية وذا فيلج مول بجدة',
    desc: 'ثلاثة أندية في جدة: رجال وسيدات في أبحر الشمالية، وسيدات في ذا فيلج مول. مسبح وحصص جماعية ضمن الاشتراك. شف الأسعار واختر ناديك.',
    skip: 'انتقل إلى المحتوى', home: 'ماكس باي سمارت فتنس، الصفحة الرئيسية', menu: 'أقسام الصفحة',
    nav: [['clubs', 'الأندية'], ['membership', 'الاشتراك'], ['classes', 'الحصص'], ['first-visit', 'أول زيارة'], ['questions', 'الأسئلة']],
    h1: 'تمرّن عالماكس',
    lead: 'ثلاثة أندية في جدة: رجال وسيدات في أبحر الشمالية، وسيدات في ذا فيلج مول. في كل نادٍ مسبح، والحصص الجماعية ضمن اشتراكك.',
    choose: 'اختر اشتراكك', trial: 'احجز تجربة مجانية', heroAlt: 'شعار ماكس مبني من قوائم حديد مثقّبة على جدار نحاسي',
    clubsH: 'عنوانان، ثلاثة أبواب', door: (n) => `شف اشتراك ${n}`, map: 'افتح في خرائط Google', copy: 'انسخ العنوان الوطني', copied: 'نُسخ',
    memH: 'حرّك الدبوس وشف السعر', memP: 'مثل جهاز الأوزان بالضبط: كل لوح مدة، والدبوس يحدد اشتراكك.',
    club: 'النادي', when: 'وقت التمرين', any: 'كل الأوقات', morning: 'الصباح فقط', length: 'مدة الاشتراك',
    months: { 1: 'شهر واحد', 3: '3 أشهر', 4: '4 أشهر', 6: '6 أشهر', 8: '8 أشهر', 12: '12 شهرًا', 15: '15 شهرًا' },
    freeDays: (d) => `و${d} يومًا مجانًا`, sar: 'ريال', was: 'السعر الأساسي',
    perMonth: (p, m) => `نحو ${p} ريالًا في الشهر على مدى ${m}`,
    inc: ['الحصص الجماعية ضمن الاشتراك', 'إيقاف مجاني حسب شروط النادي', 'تقسيط مع تابي أو تمارا'],
    incMonth: ['الحصص الجماعية ضمن الاشتراك', 'إيقاف مجاني حسب شروط النادي'],
    morningNote: 'اسأل النادي عن ساعات الفترة الصباحية قبل أن تشترك.',
    join: 'اشترك في الموقع الرسمي', joinShort: 'اشترك', joinNote: 'يفتح صفحة ناديك في smartfitness.com.sa',
    checked: 'راجعنا الأسعار مع الموقع الرسمي في 29 ديسمبر 2026. العروض قد تنتهي في أي وقت، والسعر المعتمد هو الظاهر عند الدفع.',
    allPrices: 'قارن كل الأسعار في جدول', thClub: 'النادي', thWhen: 'الوقت', thReg: 'الأساسي', thNow: 'الآن', thFree: 'أيام مجانية', none: 'لا يوجد',
    aquaH: 'سبع حصص في الماء', aquaP: 'الماء يقاومك في كل حركة ويخفف الضغط على مفاصلك. والدمبلز هنا فوم: الشغل كله إنك تنزّلها تحت الماء.',
    aquaAlt: 'دمبلز فوم مائية تطفو على سطح مسبح',
    classesH: 'وثلاثون حصة على الأرض', classesP: 'كلها من برنامج اللياقة الذكية وضمن اشتراكك. الجدول يختلف من نادٍ لآخر، فاسأل ناديك عن حصص هذا الأسبوع.', classTabs: 'أنواع الحصص',
    imgAlt: { strength: 'كيتل بل وأقراص وزن', cardio: 'حبل قفز في منتصف الدورة', balance: 'سجادة يوغا ملفوفة وكرة سويسرية', combat: 'كيس ملاكمة يتأرجح على سلسلة' },
    firstH: 'أول زيارة، خطوة بخطوة',
    steps: [
      ['شف المكان', 'احجز تجربة مجانية، وفريق النادي ياخذك بجولة على المرافق.'],
      ['اشترك', 'من الموقع الرسمي أو من النادي. اشتراكك يبدأ فور السداد.'],
      ['جهّز شنطتك', 'ملابس وحذاء رياضي، ومنشفتك، وملابس سباحة إذا ناوي على المسبح.'],
      ['ادخل برمزك', 'افتح رمز QR من حسابك ومرّره على البوابة الإلكترونية.'],
    ],
    faqH: 'أسئلة قبل الاشتراك',
    footH: 'عندك سؤال ثاني؟', footP: 'الرقم الموحد لكل الأندية', call: 'اتصل بنا', follow: 'تابعنا', app: 'التطبيق', visit: 'زرنا',
    part: 'ماكس من اللياقة الذكية، سلسلة أندية رياضية في جدة.', art: 'الصور في هذه الصفحة تصاميم توضيحية وليست صورًا من داخل الأندية.',
    barPrice: (p) => `${p} ريال`,
  },
  en: {
    dir: 'ltr', other: 'ar', otherName: 'العربية', file: 'en.html', otherFile: 'index.html',
    title: 'MAX by Smart Fitness, gyms in North Obhur and The Village Mall, Jeddah',
    desc: 'Three clubs in Jeddah: men’s and ladies’ in North Obhur, and ladies’ at The Village Mall. A pool at every club and group classes included. See prices and pick your club.',
    skip: 'Skip to content', home: 'MAX by Smart Fitness, home', menu: 'Page sections',
    nav: [['clubs', 'Clubs'], ['membership', 'Membership'], ['classes', 'Classes'], ['first-visit', 'First visit'], ['questions', 'Questions']],
    h1: 'Train to the MAX',
    lead: 'Three clubs in Jeddah: men’s and ladies’ in North Obhur, and ladies’ at The Village Mall. Every club has a pool, and group classes are part of your membership.',
    choose: 'Choose your membership', trial: 'Book a free trial', heroAlt: 'The MAX logo built from punched steel rack uprights on a copper wall',
    clubsH: 'Two addresses, three doors', door: (n) => `See membership for ${n}`, map: 'Open in Google Maps', copy: 'Copy national address', copied: 'Copied',
    memH: 'Move the pin, see the price', memP: 'It works like a weight stack: each plate is a length of time, and the pin sets your membership.',
    club: 'Club', when: 'When you train', any: 'Any time', morning: 'Mornings only', length: 'Membership length',
    months: { 1: '1 month', 3: '3 months', 4: '4 months', 6: '6 months', 8: '8 months', 12: '12 months', 15: '15 months' },
    freeDays: (d) => `plus ${d} days free`, sar: 'SAR', was: 'Regular price',
    perMonth: (p, m) => `About ${p} SAR a month over ${m}`,
    inc: ['Group classes included', 'Free freeze, on the club’s terms', 'Pay in instalments with Tabby or Tamara'],
    incMonth: ['Group classes included', 'Free freeze, on the club’s terms'],
    morningNote: 'Ask the club for its morning hours before you join.',
    join: 'Join on the official site', joinShort: 'Join', joinNote: 'Opens your club’s page on smartfitness.com.sa',
    checked: 'Prices checked against the official site on 29 December 2026. Offers can end at any time, and the price shown at checkout is the one that counts.',
    allPrices: 'Compare every price in a table', thClub: 'Club', thWhen: 'When', thReg: 'Regular', thNow: 'Now', thFree: 'Free days', none: 'None',
    aquaH: 'Seven classes in the water', aquaP: 'Water pushes back on every move and takes load off your joints. The dumbbells are foam: the work is holding them under.',
    aquaAlt: 'Foam aqua dumbbells floating on a pool',
    classesH: 'And thirty on dry land', classesP: 'All from the Smart Fitness programme and all in your membership. Timetables differ from club to club, so ask yours what’s on this week.', classTabs: 'Class types',
    imgAlt: { strength: 'A kettlebell and weight plates', cardio: 'A skipping rope caught mid-turn', balance: 'A rolled yoga mat and a Swiss ball', combat: 'A punching bag swinging on its chain' },
    firstH: 'Your first visit, step by step',
    steps: [
      ['Look around', 'Book a free trial and a member of staff will show you the club.'],
      ['Join', 'On the official site or at the club. Your membership starts as soon as you pay.'],
      ['Pack your bag', 'Sportswear, trainers and your own towel. Swimwear too if you’re using the pool.'],
      ['Scan in', 'Open the QR code in your account and hold it to the gate.'],
    ],
    faqH: 'Questions before you join',
    footH: 'Something else on your mind?', footP: 'One number for every club', call: 'Call us', follow: 'Follow', app: 'App', visit: 'Visit',
    part: 'MAX is part of Smart Fitness, a chain of gyms in Jeddah.', art: 'The pictures on this page are illustrations, not photos taken inside the clubs.',
    barPrice: (p) => `${p} SAR`,
  },
}
