import { Lesson, Book, Video, AppCard, Quiz, AppNotification, QuranicWord, TajweedSample, QuranicSentence, AcademicNote, Supplication, JumaBayan } from './types';

export const initialDuas: Supplication[] = [
  {
    id: 'dua-1',
    titleUr: 'حفاظت اور کفایت کی دعا (Morning & Evening Protection)',
    titleEn: 'Dua for Guidance and Protection',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    urdu: 'اللہ کے نام کے ساتھ جس کے نام کی برکت سے زمین اور آسمان میں کوئی چیز نقصان نہیں پہنچا سکتی اور وہ خوب سننے والا اور جاننے والا ہے۔',
    transliteration: 'Bismillahil-lazi la yadurru ma\'as-mihi shai\'un fil-ardi wa la fis-sama\'i wa Huwas-Sami\'ul-\'Alim',
    benefitUr: 'صبح و شام ۳ مرتبہ پڑھنے سے ہر ناگہانی آفت اور بلا سے حفاظت رہتی ہے۔',
    targetCount: 3,
  },
  {
    id: 'dua-2',
    titleUr: 'علمِ نافع اور رزقِ حلال کی دعا (Seeking Knowledge & Provision)',
    titleEn: 'Dua for Halal Provision & Knowledge',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا',
    urdu: 'اے اللہ! میں تجھ سے نفع بخش علم، پاکیزہ روزی اور قبول ہونے والے عمل کا سوال کرتا ہوں۔',
    transliteration: 'Allahumma inni as\'aluka \'ilman nafi\'an, wa rizqan tayyiban, wa \'amalan mutaqabbalan',
    benefitUr: 'صبح کی نماز کے بعد پڑھنے سے علم اور رزقِ حلال میں برکت ہوتی ہے۔',
    targetCount: 7,
  },
  {
    id: 'dua-3',
    titleUr: 'استغفار اور توبہ کی دعا (Sayyidul Istighfar)',
    titleEn: 'The Ultimate Forgiveness Dua',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ',
    urdu: 'اے اللہ! تو ہی میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں اور اپنی طاقت کے مطابق تیرے عہد اور وعدے پر قائم ہوں۔',
    transliteration: 'Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana \'abduka...',
    benefitUr: 'سید الاستغفار: جو اسے یقین کے ساتھ دن میں پڑھے اور مر جائے تو اہل جنت میں سے ہو گا۔',
    targetCount: 1,
  },
  {
    id: 'dua-4',
    titleUr: 'درودِ ابراہیمی (Salutations on Prophet Muhammad)',
    titleEn: 'Durood-e-Ibrahimi',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    urdu: 'اے اللہ! رحمتیں نازل فرما محمدﷺ پر اور آلِ محمدﷺ پر، جیسے تو نے رحمتیں نازل فرمائیں ابراہیمؑ اور آلِ ابراہیمؑ پر، یقیناً تو تعریف کے لائق بڑائی والا ہے۔',
    transliteration: 'Allahumma salli \'ala Muhammadin wa \'ala ali Muhammadin...',
    benefitUr: 'ایک بار درود شریف پڑھنے سے ۱۰ رحمتیں نازل ہوتی ہیں اور درجات بلند ہوتے ہیں۔',
    targetCount: 10,
  }
];

export const initialBayanat: JumaBayan[] = [
  {
    id: 'bayan-1',
    title: 'سیرت النبیﷺ کی روشنی میں مثالی اخلاق اور بلند کردار',
    category: 'سیرت النبی',
    sect: 'متفرق',
    month: 'ربیع الاول',
    type: 'text',
    date: '2026-07-17',
    author: 'قاری محمد سلیم نسفی',
    text: `
      <p>الحمد للہ رب العالمین، والصلوۃ والسلام علیٰ اشرف الانبیاء والمرسلین، اما بعد!</p>
      <p>اللہ سبحانہ و تعالیٰ نے اپنے پیارے حبیب حضرت محمد مصطفیٰ ﷺ کو تمام جہانوں کے لیے رحمت بنا کر بھیجا۔ آپ ﷺ کی بعثت کا ایک بنیادی مقصد اخلاقِ حسنہ کی تکمیل تھا۔ جیسا کہ آپ ﷺ نے خود ارشاد فرمایا:</p>
      <p class="text-emerald-700 font-bold text-center my-3 bg-emerald-500/5 p-3 rounded-xl">"إِنَّمَا بُعِثْتُ لِأُتَمِّمَ مَكَارِمَ الْأَخْلَاقِ" (بے شک مجھے اخلاق کی بلندیوں کو مکمل کرنے کے لیے بھیجا گیا ہے)</p>
      <p>آپ ﷺ کا اخلاق و کردار قرآن مجید کا عملی نمونہ تھا۔ سیدہ عائشہ صدیقہ رضی اللہ عنہا سے جب آپ ﷺ کے اخلاق کے بارے میں پوچھا گیا تو انہوں نے فرمایا: <strong>"کان خلقہ القرآن"</strong> (آپ ﷺ کا اخلاق قرآن ہی تو تھا)۔</p>
      <h4 class="text-emerald-800 font-bold text-sm mt-4 mb-2">آپ ﷺ کے مثالی اخلاق کے روشن پہلو:</h4>
      <ul class="list-disc list-inside space-y-1.5 mr-4">
        <li><strong>عفو و درگزر:</strong> آپ ﷺ نے کبھی ذاتی معاملے پر کسی سے انتقام نہیں لیا۔ فتح مکہ کے موقع پر اپنے جانی دشمنوں کو بھی معاف فرما دیا۔</li>
        <li><strong>راست گوئی اور امانت داری:</strong> نبوت سے قبل بھی مشرکینِ مکہ آپ ﷺ کو "صادق" اور "امین" کے لقب سے پکارتے تھے۔</li>
        <li><strong>کمزوروں اور یتیموں پر شفقت:</strong> آپ ﷺ ہمیشہ بیواؤں، یتیموں اور مسکینوں کے مددگار رہتے تھے۔</li>
        <li><strong>ہمسایوں کے حقوق:</strong> آپ ﷺ نے ہمسایوں کے ساتھ حسنِ سلوک کی سخت تاکید فرمائی، یہاں تک کہ فرمایا کہ مجھے اندیشہ ہونے لگا کہ کہیں ہمسائے کو وراثت میں حصہ دار نہ بنا دیا جائے۔</li>
      </ul>
      <p class="mt-4">آج اگر ہم دنیا اور آخرت میں کامیابی حاصل کرنا چاہتے ہیں، تو ہمیں اپنے پیارے نبی ﷺ کی سنتوں اور ان کے پاکیزہ اخلاق کو اپنی زندگیوں کا حصہ بنانا ہوگا۔ اللہ تعالیٰ ہم سب کو سیرتِ طیبہ پر چلنے کی توفیق عطا فرمائے۔ آمین۔</p>
    `
  },
  {
    id: 'bayan-2',
    title: 'قرآن پاک کی تلاوت کے آداب اور تجوید و ترتیل کی اہمیت',
    category: 'قرآنی تعلیمات',
    sect: 'متفرق',
    month: 'رمضان المبارک',
    type: 'text',
    date: '2026-07-10',
    author: 'قاری محمد سلیم نسفی',
    text: `
      <p>قرآن مجید اللہ تعالیٰ کا کلام ہے جو دنیا میں ہدایتِ الٰہی کا سب سے بڑا ذریعہ ہے۔ اس کلامِ مقدس کی تلاوت کے کچھ آداب ہیں جن پر عمل کرنا ہر تلاوت کرنے والے کے لیے ضروری ہے۔</p>
      <p>اللہ رب العزت نے قرآن مجید میں واضح حکم فرمایا ہے:</p>
      <p class="text-emerald-700 font-bold text-center my-3 bg-emerald-500/5 p-3 rounded-xl">"وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا" (اور قرآن کو خوب ٹھہر ٹھہر کر ترتیل کے ساتھ پڑھو)</p>
      <p>ترتیل کا مطلب یہ ہے کہ حروف کو ان کے مخارج سے واضح طور پر ادا کیا جائے، حرکات اور مد و قصر کا خیال رکھا جائے اور تلاوت کے دوران تجوید کے قواعد کی پابندی کی جائے۔</p>
      <h4 class="text-emerald-800 font-bold text-sm mt-4 mb-2">تلاوتِ قرآن کے چند اہم آداب:</h4>
      <ol class="list-decimal list-inside space-y-1.5 mr-4">
        <li><strong>طہارت اور وضو:</strong> بغیر طہارت (وضو کے) قرآن مجید کو چھونا جائز نہیں ہے۔ ہمیشہ باوضو ہو کر تلاوت کریں۔</li>
        <li><strong>توجہ اور تدبر:</strong> تلاوتِ قرآن کے دوران دل کو دنیاوی خیالات سے پاک رکھیں اور آیات کے معنی و مفہوم پر غور کریں۔</li>
        <li><strong>خوش الحانی:</strong> تلاوت کو خوبصورت آواز میں پڑھنے کی کوشش کریں۔ جیسا کہ حدیث میں ہے: "زینوا القرآن باصواتکم" (قرآن کو اپنی آوازوں سے مزین کرو)۔</li>
        <li><strong>خاموشی سے سننا:</strong> جب قرآن پڑھا جا رہا ہو تو ادب سے سننا فرضِ کفایہ ہے، جیسا کہ فرمایا: "وَإِذَا قُرِئَ الْقُرْآنُ فَاسْتَمِعُوا لَهُ وَأَنصِتُوا"۔</li>
      </ol>
      <p class="mt-4">تجوید کے ساتھ تلاوتِ کلامِ پاک سے دلوں کو اطمینان نصیب ہوتا ہے اور تلاوت کا حقیقی ثواب حاصل ہوتا ہے۔ اللہ ہمیں تجوید و ترتیل کے ساتھ کلامِ الٰہی پڑھنے کی ہمت عطا فرمائے۔</p>
    `
  },
  {
    id: 'bayan-3',
    title: 'حقوق العباد اور معاشرتی ذمہ داریاں',
    category: 'حقوق العباد',
    sect: 'متفرق',
    month: 'شوال المکرم',
    type: 'text',
    date: '2026-07-03',
    author: 'قاری محمد سلیم نسفی',
    text: `
      <p>اسلام ایک ایسا دینِ کامل ہے جو حقوق اللہ (اللہ کے حقوق) کے ساتھ ساتھ حقوق العباد (بندوں کے حقوق) پر بھی بہت زیادہ زور دیتا ہے۔ حقوق اللہ میں غفلت پر اللہ تعالیٰ توبہ سے معاف فرما سکتا ہے، لیکن بندے کا حق تب تک معاف نہیں ہوگا جب تک خود وہ بندہ معاف نہ کرے۔</p>
      <p>پیارے نبی ﷺ نے سچے مسلمان کی تعریف بیان کرتے ہوئے فرمایا:</p>
      <p class="text-emerald-700 font-bold text-center my-3 bg-emerald-500/5 p-3 rounded-xl">"الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ" (مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ رہیں)</p>
      <p>معاشرے کی بقا اور امن و امان کا دارومدار حقوق العباد کی پاسداری پر ہے۔ اگر ہم اپنے حقوق تو مانگیں لیکن دوسروں کے حقوق ادا نہ کریں تو معاشرہ اخلاقی طور پر تباہ ہو جاتا ہے۔</p>
      <h4 class="text-emerald-800 font-bold text-sm mt-4 mb-2">معاشرے کے چند بنیادی حقوق جن کی ادائیگی لازم ہے:</h4>
      <ul class="list-disc list-inside space-y-1.5 mr-4">
        <li><strong>والدین اور رشتے داروں کے حقوق:</strong> والدین کی اطاعت اور رشتے داروں کے ساتھ صلہ رحمی اسلام کا بنیادی رکن ہے۔</li>
        <li><strong>یتیموں اور کمزوروں کی سرپرستی:</strong> یتیم کے سر پر ہاتھ رکھنا اور بیواؤں کی مالی مدد کرنا عظیم ثواب کا کام ہے۔</li>
        <li><strong>غیر مسلم شہریوں کے حقوق:</strong> اسلامی ریاست میں بسنے والے غیر مسلموں کے جان و مال کی حفاظت مسلمانوں کی ذمہ داری ہے۔</li>
        <li><strong>کاروباری معاملات میں امانت داری:</strong> ناپ تول میں کمی نہ کرنا، ملاوٹ نہ کرنا اور ملازمین کو بروقت اجرت دینا اسلام کا حکم ہے۔</li>
      </ul>
      <p class="mt-4">ہمیں یاد رکھنا چاہیے کہ قیامت کے دن حقوق العباد میں کوتاہی کے باعث نیکیاں ضائع ہو سکتی ہیں۔ ہمیں ایک اچھے معاشرے کی تشکیل کے لیے سب کے حقوق کا خیال رکھنا چاہیے۔</p>
    `
  },
  {
    id: 'bayan-4',
    title: 'خوفِ خدا اور آخرت کی فکر: مومن کی اصل کامیابی',
    category: 'اصلاحِ معاشرہ',
    sect: 'متفرق',
    month: 'محرم الحرام',
    type: 'text',
    date: '2026-06-26',
    author: 'قاری محمد سلیم نسفی',
    text: `
      <p>انسان کی پیدائش کا بنیادی مقصد آخرت کی ابدی زندگی کی تیاری اور اللہ تعالیٰ کی خوشنودی حاصل کرنا ہے۔ دنیا عارضی ٹھکانہ ہے اور آخرت ہمیشہ رہنے والا گھر ہے۔</p>
      <p>قرآن مجید میں ارشادِ باری تعالیٰ ہے:</p>
      <p class="text-emerald-700 font-bold text-center my-3 bg-emerald-500/5 p-3 rounded-xl">"وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ" (اور دنیا کی زندگی تو محض دھوکے کا سامان ہے)</p>
      <p>خوفِ خدا وہ بیش بہا نعمت ہے جو انسان کو گناہوں کی تاریکی سے نکال کر تقویٰ کے نور کی طرف لاتی ہے۔ جب انسان کے دل میں یہ یقین پختہ ہو جائے کہ ایک دن اسے اپنے رب کے حضور کھڑے ہو کر اپنے ہر چھوٹے بڑے عمل کا حساب دینا ہے، تو وہ گناہوں سے توبہ کر لیتا ہے۔</p>
      <h4 class="text-emerald-800 font-bold text-sm mt-4 mb-2">فکرِ آخرت پیدا کرنے کے ذرائع:</h4>
      <ul class="list-disc list-inside space-y-1.5 mr-4">
        <li><strong>موت کی کثرت سے یاد:</strong> نبی کریم ﷺ نے فرمایا کہ لذتوں کو پاش پاش کرنے والی چیز (یعنی موت) کو کثرت سے یاد کیا کرو۔</li>
        <li><strong>قبرستان کی زیارت:</strong> قبرستان جانے سے دل نرم ہوتا ہے اور انسان کو اپنی عارضی حیثیت کا اندازہ ہوتا ہے۔</li>
        <li><strong>صالحین کی صحبت:</strong> نیک اور خدا ترس لوگوں کی مجلس میں بیٹھنے سے دنیا کی محبت دل سے نکلتی ہے۔</li>
        <li><strong>روزانہ محاسبہِ نفس:</strong> رات کو سونے سے پہلے دن بھر کے اچھے اور برے اعمال کا جائزہ لیں اور کوتاہیوں پر استغفار کریں۔</li>
      </ul>
      <p class="mt-4">حقیقی عقل مند وہ ہے جو اپنی ابدی زندگی کے لیے توشہ تیار کرے۔ اللہ تعالیٰ ہمیں آخرت کی فکر اور اپنے عذاب کا خوف نصیب فرمائے۔ آمین۔</p>
    `
  },
  {
    id: 'bayan-5',
    title: 'والدین کی عظمت اور ان کی خدمت کے فضائل',
    category: 'حقوق العباد',
    sect: 'متفرق',
    month: 'جمادی الاول',
    type: 'text',
    date: '2026-06-19',
    author: 'قاری محمد سلیم نسفی',
    text: `
      <p>اللہ رب العزت نے کائنات میں اپنی عبادت اور توحید کے بعد جس رشتے کی سب سے زیادہ تاکید فرمائی ہے، وہ والدین کا رشتہ ہے۔ والدین انسان کے وجود میں آنے کا ظاہری سبب ہیں اور ان کا سایہ رحمت و سکون کا باعث ہے۔</p>
      <p>قرآن حکیم میں ارشاد ہے:</p>
      <p class="text-emerald-700 font-bold text-center my-3 bg-emerald-500/5 p-3 rounded-xl">"وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا" (اور آپ کے رب نے فیصلہ فرما دیا ہے کہ تم اس کے سوا کسی کی عبادت نہ کرو اور والدین کے ساتھ حسنِ سلوک کرو)</p>
      <p>ماں کی ممتا اور قربانیاں اور باپ کی محنت و شفقت کا بدلہ کوئی بھی اولاد چکانے کی طاقت نہیں رکھتی۔ حضور ﷺ کی احادیث میں والدین کی خدمت کو جہاد سے بھی افضل قرار دیا گیا ہے۔</p>
      <h4 class="text-emerald-800 font-bold text-sm mt-4 mb-2">اولاد پر والدین کے چند اہم حقوق:</h4>
      <ol class="list-decimal list-inside space-y-1.5 mr-4">
        <li><strong>نرم گفتگو کرنا:</strong> والدین کے سامنے اونچی آواز میں بات نہ کرنا، یہاں تک کہ انہیں "اُف" بھی نہ کہنا۔</li>
        <li><strong>اطاعت و فرمانبرداری:</strong> شریعت کے دائرے میں رہ کر ان کے تمام احکامات کی دل و جان سے بجا آوری کرنا۔</li>
        <li><strong>مالی خدمت:</strong> بوڑھے ہونے پر ان کے تمام اخراجات اور ضروریات کا ہنس کر بندوبست کرنا۔</li>
        <li><strong>وفات کے بعد دعائے مغفرت:</strong> ان کے جانے کے بعد ان کے لیے دعا کرنا: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا"۔</li>
      </ol>
      <p class="mt-4">جس اولاد کے والدین اس سے راضی ہو جائیں، اس کے لیے جنت کے دروازے کھول دیے جاتے ہیں۔ ہمیں چاہیے کہ ہم اپنے والدین کی زندگی میں ہی ان کی خوب خدمت کر کے دعائیں سمیٹیں۔</p>
    `
  },
  {
    id: 'bayan-6',
    title: 'صدقہ و خیرات اور انفاق فی سبیل اللہ کی برکات',
    category: 'اسلامی احکامات',
    sect: 'متفرق',
    month: 'رمضان المبارک',
    type: 'text',
    date: '2026-06-12',
    author: 'قاری محمد سلیم نسفی',
    text: `
      <p>مال و دولت اللہ تعالیٰ کی دی ہوئی نعمت ہے، اور اس کا صحیح استعمال یہ ہے کہ اس میں سے غریبوں، یتیموں اور مسکینوں کا حصہ نکالا جائے۔ اللہ کی راہ میں خرچ کرنے (انفاق فی سبیل اللہ) کی بہت زیادہ برکات ہیں۔</p>
      <p>جیسا کہ قرآن مجید میں وعدہ فرمایا گیا ہے:</p>
      <p class="text-emerald-700 font-bold text-center my-3 bg-emerald-500/5 p-3 rounded-xl">"مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ" (ان لوگوں کی مثال جو اپنا مال اللہ کی راہ میں خرچ کرتے ہیں اس دانے جیسی ہے جس نے سات بالیاں اگائیں)</p>
      <p>صدقہ کرنے سے مال میں ظاہری طور پر کمی آتی ہوئی محسوس ہوتی ہے لیکن حقیقت میں اللہ تعالیٰ اس مال کو کئی گنا بڑھا دیتا ہے اور اس میں برکت فرماتا ہے۔ رسول اللہ ﷺ نے فرمایا کہ "صدقہ مال کو کم نہیں کرتا بلکہ برائیوں کے ستر دروازے بند کرتا ہے"۔</p>
      <h4 class="text-emerald-800 font-bold text-sm mt-4 mb-2">صدقہ و خیرات کے فوائد و ثمرات:</h4>
      <ul class="list-disc list-inside space-y-1.5 mr-4">
        <li><strong>غضبِ الٰہی سے نجات:</strong> پوشیدہ صدقہ اللہ کے غصے کو ٹھنڈا کرتا ہے اور بری موت سے بچاتا ہے۔</li>
        <li><strong>بیماریوں سے شفا:</strong> حدیث میں ہے کہ اپنے بیماروں کا علاج صدقہ کے ذریعے کرو۔</li>
        <li><strong>قیامت کے دن سایہ:</strong> قیامت کے ہولناک دن مومن اپنے صدقے کے سائے تلے کھڑا ہوگا۔</li>
        <li><strong>صدقہ جاریہ:</strong> ایسا صدقہ جس کا فائدہ موت کے بعد بھی جاری رہے، جیسے کنواں کھدوانا یا دینی کتاب وقف کرنا۔</li>
      </ul>
      <p class="mt-4">ہمیں چاہیے کہ ہم دل کھول کر غریبوں کی مدد کریں اور اپنے پاک مال میں سے ہر ممکنہ حد تک انفاق فی سبیل اللہ کا جذبہ قائم رکھیں۔</p>
    `
  },
  {
    id: 'bayan-7',
    title: 'علمِ دین کی فضیلت اور اس کے طالبِ علم کا مقام',
    category: 'فضائلِ علم',
    sect: 'متفرق',
    month: 'صفر المظفر',
    type: 'text',
    date: '2026-06-05',
    author: 'قاری محمد سلیم نسفی',
    text: `
      <p>علم ایک ایسا نور ہے جو انسان کو جہالت کی تاریکیوں سے نکال کر معرفتِ الٰہی کی روشنی عطا کرتا ہے۔ اسلام نے علم حاصل کرنے کو ہر مسلمان پر فرض قرار دیا ہے۔</p>
      <p>نبی کریم ﷺ کا ارشادِ گرامی ہے:</p>
      <p class="text-emerald-700 font-bold text-center my-3 bg-emerald-500/5 p-3 rounded-xl">"طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ" (علم کا حاصل کرنا ہر مسلمان پر فرض ہے)</p>
      <p>علم سے مراد وہ بنیادی دینی فرائض، حلال و حرام کے مسائل اور قرآنی تعلیمات کا علم ہے جن کے بغیر مسلمان اپنی زندگی شریعت کے مطابق نہیں گزار سکتا۔ علمِ تجوید اور قرآن کو درست پڑھنا بھی اسی زمرے میں آتا ہے۔</p>
      <h4 class="text-emerald-800 font-bold text-sm mt-4 mb-2">علم اور طالبِ علم کے فضائل:</h4>
      <ul class="list-disc list-inside space-y-1.5 mr-4">
        <li><strong>جنت کا راستہ آسان:</strong> جو شخص علمِ دین کی تلاش میں کسی راستے پر چلتا ہے، اللہ اس کے لیے جنت کا راستہ آسان کر دیتا ہے۔</li>
        <li><strong>فرشتوں کا پر بچھانا:</strong> فرشتے طالبِ علم کی رضا کے لیے اپنے پروں کو بچھاتے ہیں۔</li>
        <li><strong>کائنات کا مغفرت طلب کرنا:</strong> علم سکھانے والے اور سیکھنے والے کے لیے سمندر کی مچھلیاں بھی مغفرت کی دعائیں کرتی ہیں۔</li>
        <li><strong>انبیائے کرام کے وارث:</strong> علماء کرام انبیاء کے سچے وارث ہیں کیونکہ انبیاء نے مال و دولت نہیں بلکہ علم کا ورثہ چھوڑا ہے۔</li>
      </ul>
      <p class="mt-4">علمِ دین سیکھنے اور سکھانے کی برکت سے ہی امت کا رشتہ قرآن و سنت سے قائم رہتا ہے۔ نسفی ڈیجیٹل اکیڈمی کا قیام بھی اسی عظیم مقصد کا ایک حصہ ہے۔ اللہ ہمیں علمِ نافع عطا فرمائے۔</p>
    `
  }
];

export const initialLessons: Lesson[] = [
  {
    id: 'lesson-quran-1',
    subject: 'quran',
    category: 'Tajweed',
    title: {
      ur: 'تجوید کا پہلا قاعدہ: مخرج اور صفات الحروف',
      ar: 'قاعدة التجويد الأولى: مخارج الحروف وصفاتها',
      en: 'Tajweed Rule 1: Points of Articulation and Letter Attributes',
    },
    content: {
      ur: 'قرآن مجید کو تجوید کے ساتھ پڑھنا ہر مسلمان کے لیے ضروری ہے۔ مخارج سے مراد وہ جگہیں ہیں جہاں سے حروف ادا ہوتے ہیں، جیسے حلقی حروف (أ، ہ، ع، ح، غ، خ) حلق کے مختلف حصوں سے نکلتے ہیں۔ ان کو صحیح تلفظ کے ساتھ ادا کرنا کلامِ پاک کی حسنِ تلاوت کا بنیادی ستون ہے۔\n\nمشق:\n1. حلقی حروف کو بار بار حلق کی گہرائی سے ادا کریں۔\n2. سورہ الفاتحہ کے پہلے رکوع میں ان کلمات کی نشاندہی کریں جن میں حلقی حروف پائے جاتے ہیں اور ان کا مخرج واضح کریں۔',
      ar: 'قراءة القرآن الكريم بالتجويد واجبة على كل مسلم. مخارج الحروف هي المواضع التي تنشأ منها الأصوات، مثل الحروف الحلقية (أ، هـ، ع، ح، غ، خ) الصادرة من الحلق. نطق هذه الحروف بالشكل الصحيح يمثل الركن الأساسي في جودة تلاوتك لكتاب الله.\n\nتمرين:\n1. انطق الحروف الحلقية بشكل صحيح من مخارجها.\n2. حدد الكلمات الحلقية في سورة الفاتحة.',
      en: 'Reading the Quran with Tajweed is essential for every Muslim. Articulation spots (Makharij) refer to where letters originate, such as Throat Letters (Hamza, Ha, Ain, Haa, Ghain, Khaa) which come from different parts of the throat. Proper pronunciation is the cornerstone of elegant recitation.\n\nPractice:\n1. Pronounce throat letters carefully from their respective positions.\n2. Identify the throat letters in the first section of Surah Al-Fatiha and specify their points of articulation.',
    },
    videoUrl: 'https://www.youtube.com/watch?v=mock-quran-1',
    pdfUrl: 'pdf-tajweed-guide',
    exercises: ['سورۃ الفاتحہ مخرج تلاوت', 'حلقی حروف کی تختی'],
    author: 'قاری محمد سلیم نسفی',
    createdAt: '2026-05-10',
    views: 342,
  },
  {
    id: 'lesson-quran-2',
    subject: 'quran',
    category: 'Tafseer',
    title: {
      ur: 'سورۃ الفاتحہ کی تفسیر اور فضائل',
      ar: 'تفسير سورة الفاتحة وفضلها',
      en: 'Commentary & Virtues of Surah Al-Fatiha',
    },
    content: {
      ur: 'سورۃ الفاتحہ قرآن مجید کی پہلی اور سب سے عظیم سورت ہے، جسے "ام الکتاب" بھی کہا جاتا ہے۔ یہ ایک ایسی دعا ہے جس کی تلاوت ہم ہر نماز کی ہر رکعت میں کرتے ہیں۔ یہ رب کائنات کی حمد و ثنا اور انسانی بندگی کا کمال ترین اقرار نامہ ہے۔ اس میں ہدایت اور شفا دونوں کمال درجے پر موجود ہیں۔',
      ar: 'سورة الفاتحة هي أول وأعظم سورة في القرآن، وتسمى "أم الكتاب". إنها مناجاة مستمرة نكررها في كل ركعة صلاة. تبدأ بالحمد والثناء لله وعقيدة العبودية وإعلان التوحيد. فيها الهداية والشفاء.',
      en: 'Surah Al-Fatiha is the opening and greatest chapter of the Noble Quran, known as "Umm al-Kitab". It is an exquisite du\'a (supplication) recited in every rak\'ah of our prayers. It comprises praises for the Creator and the ultimate declaration of servitude, seeking guidance on the path of the righteous.',
    },
    videoUrl: 'https://www.youtube.com/watch?v=mock-quran-2',
    pdfUrl: 'pdf-tafseer-fatiha',
    author: 'قاری محمد سلیم نسفی',
    createdAt: '2026-05-12',
    views: 521,
  },
  {
    id: 'lesson-arabic-1',
    subject: 'arabic',
    category: 'Nahw',
    title: {
      ur: 'علم النحو: کلمہ اور اس کی اقسام (اسم، فعل، حرف)',
      ar: 'علم النحو: الكلمة وأقسامها (الاسم، الفعل، الحرف)',
      en: 'Arabic Syntax: The Word & Its Categories (Ism, Fi’l, Harf)',
    },
    content: {
      ur: 'عربی زبان سیکھنے کے لیے علم النحو بنیادی علم ہے۔ بامعنی لفظ کو "کلمہ" کہا جاتا ہے۔ کلمہ کی تین اقسام ہیں:\n1. اسم (Noun): جو کسی کا نام ہو اور اس میں کوئی زمانہ نہ پایا جائے جیسے (رَجُلٌ، قَلَمٌ)۔\n2. فعل (Verb): جس میں کام کا کرنا یا ہونا کسی زمانے کے ساتھ پایا جائے جیسے (ذَهَبَ، يَكْتُبُ)۔\n3. حرف (Particle): جو اکیلا اپنا معنی نہ بتائے بلکہ اسم اور فعل کے ساتھ مل کر معنی ظاہر کرے جیسے (فِي، عَلَى، مِن)۔\n\nمشق:\nنیچے دیے گئے جملے میں اسم، فعل اور حرف کو الگ الگ کریں:\n"ذَهَبَ زَيْدٌ إِلَى الْمَسْجِدِ"',
      ar: 'علم النحو هو البداية الصحيحة لفهم كتاب الله. الكلمة المفردة المفيدة تنقسم لثلاثة أقسام:\n1. الاسم: يدل على معنى في نفسه غير مقترن بزمن (رجل، قلم).\n2. الفعل: يدل على معنى في نفسه مقترن بزمن (ذهب، يكتب).\n3. الحرف: لا يدل على معنى إلا مع غيره (في، على، من).\n\nتمرين:\nاستخرج الاسم والفعل والحرف من الجملة: "ذهب زيد إلى المسجد".',
      en: 'Syntax (An-Nahw) is the foundational science for understanding Arabic. A meaningful word is called "Kalimah", which is split into three types:\n1. Ism (Noun): Refers to a person, object, or concept independently of time (e.g., Rajulun, Qalamun).\n2. Fi\'l (Verb): Denotes an action bound to a tense (past, present, or future) (e.g., Dhahaba, Yaktubu).\n3. Harf (Particle): Cannot express its full meaning without being joined to a noun or a verb (e.g., Fee, \'Ala, Min).\n\nPractice:\nIdentify Noun (Ism), Verb (Fi\'l), and Particle (Harf) from: "Dhahaba Zaydun ilal Masjidi".',
    },
    videoUrl: 'https://www.youtube.com/watch?v=mock-arabic-1',
    pdfUrl: 'pdf-nahw-guide',
    exercises: ['جملوں سے کلمہ کی تقسیم الگ کریں', 'اسم کی علامات تلاش کریں'],
    author: 'قاری محمد سلیم نسفی',
    createdAt: '2026-05-15',
    views: 654,
  },
  {
    id: 'lesson-arabic-2',
    subject: 'arabic',
    category: 'Sarf',
    title: {
      ur: 'علم الصرف: ماضی کے اوزان اور صیغے فرسٹ کلاس',
      ar: 'علم الصرف: أوزان الماضي وتصريف الصيغ',
      en: 'Arabic Morphology: Past Tense Scales and Conjugations',
    },
    content: {
      ur: 'مسلمانوں کے لیے علم الصرف کو دوسری بنیادی حیثیت حاصل ہے۔ علم الصرف کے ذریعے ہم ایک کلمہ سے کئی کلمات بنانا سیکھتے ہیں۔ مثلاً مادہ (ف - ع - ل) سے "فَعَلَ" (اس ایک مرد نے کیا) بنتا ہے، اور اس سے چودہ مکمل صیغے تلاوت و گفتگو میں وسعت دیتے ہیں۔',
      ar: 'علم الصرف هو أم العلوم العربية ومفتاح تصريف الأفعال والأسماء. من مادة (فعل) نشتق "فَعَلَ" ونتعلم الـ 14 صيغة للغائب والمخاطب والمتكلم.',
      en: 'Morphology (As-Sarf) is considered the "Mother of Arabic Arabic Sciences". Through Sarf, we learn how to derive multiple words from a single root. For example, from the root (F-A-L) we derive "Fa\'ala" (He did) and build 14 distinct patterns.',
    },
    videoUrl: 'https://www.youtube.com/watch?v=mock-arabic-2',
    pdfUrl: 'pdf-sarf-guide',
    author: 'قاری محمد سلیم نسفی',
    createdAt: '2026-05-18',
    views: 412,
  },
  {
    id: 'lesson-urdu-1',
    subject: 'urdu',
    category: 'Grammar',
    title: {
      ur: 'اردو گرامر: کلمہ اور کلام کا تفصیلی بیان',
      ar: 'قواعد اللغة الأردية: الكلمة والكلام',
      en: 'Urdu Grammar: Sentence Structure and Word Usage',
    },
    content: {
      ur: 'اردو زبان میں بامعنی الفاظ کے مجموعے کو "کلام" کہتے ہیں جبکہ اکیلے بامعنی لفظ کو "کلمہ" کہتے ہیں۔ کلمہ کی اردو گرامر میں حروف، اسم اور فعل کے اعتبار سے الگ تقسیم کی گئی ہے۔ مثال کے طور پر "احمد نے سیب کھایا" ایک کلامِ مفید ہے جس میں احمد اسم، کھایا فعل، اور "نے" حرفِ ربط ہے۔',
      ar: 'في اللغة الأردية، تسمى مجموعة الكلمات المفيدة "كلام" والكلمة المفردة اسمها "كلمة". جملة "أكل أحمد التفاحة" كلام مفيد فيه اسم وفعل وحرف رابط.',
      en: 'In Urdu linguistics, a collection of meaningful words is termed "Kalaam" (Sentence), while a single meaningful word is called "Kalimah". Understanding these categories helps master Urdu composition.',
    },
    pdfUrl: 'pdf-urdu-notes',
    author: 'قاری محمد سلیم نسفی',
    createdAt: '2026-05-20',
    views: 189,
  },
];

export const initialBooks: Book[] = [
  {
    id: 'pdf-tajweed-guide',
    title: {
      ur: 'آسان تجوید الکریم (مکمل کتاب)',
      ar: 'التيسير في علم التجويد لعامة المسلمين',
      en: 'Easy Tajweed Al-Kareem (Comprehensive E-Book)',
    },
    category: {
      ur: 'قرآن تجوید',
      ar: 'علوم القرآن',
      en: 'Quran Studies',
    },
    description: {
      ur: 'قاری محمد سلیم نسفی کی تصنیف کردہ تجوید کی ایک انتہائی جامع اور آسان فہم کتاب، جس میں مخارج، غنہ، اور مد کے قوانین نقشوں کی مدد سے سمجھائے گئے ہیں۔',
      ar: 'كتاب مبسط ومصور للأحكام الأساسية للتجويد برواية حفص عن عاصم، تم تجميعه ورسمه لإفادة النشء الجديد والراغبين في تحسين قراءتهم.',
      en: 'A highly comprehensive and beginner-friendly manual authored by Qari Muhammad Saleem Nasfi, containing diagrams and practice cards to master points of recitation.',
    },
    pdfUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600', // Mock representation or internal asset reader
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400',
    downloadCount: 1420,
    fileSize: '4.8 MB',
    pages: 64,
    author: 'قاری محمد سلیم نسفی',
  },
  {
    id: 'pdf-nahw-guide',
    title: {
      ur: 'مصباح النحو (عربی گرامر خلاصہ)',
      ar: 'مصباح النحو المبسط لطلاب الأكاديمية',
      en: 'Misbah un-Nahw (Arabic Grammar Made Simple)',
    },
    category: {
      ur: 'عربی گرامر',
      ar: 'قواعد النحو',
      en: 'Arabic Syntax',
    },
    description: {
      ur: 'مدرسہ اور اسکول کے طلبہ کے لیے عربی نحو کے مشکل قوانین کو منٹوں میں سیکھنے کے فارمولے۔ اسم، فعل اور حرف کی پہچان کے اصول۔',
      ar: 'توضيح رائع لأبرز النظريات النحوية، مع أمثلة قرآنية وإعرايبية مباشرة تسهل على طالب علم النحو التطبيق.',
      en: 'Essential learning maps, formulas, and Quranic examples designed for school and madrasa students to easily master Arabic syntax.',
    },
    pdfUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400',
    downloadCount: 980,
    fileSize: '3.1 MB',
    pages: 45,
    author: 'قاری محمد سلیم نسفی',
  },
  {
    id: 'pdf-sarf-guide',
    title: {
      ur: 'جامع الصرف (صیغوں کی پہچان)',
      ar: 'جامع الصرف والنصائح لصياغة الأوزان',
      en: 'Jami us-Sarf (Decoding Conjugation Patterns)',
    },
    category: {
      ur: 'عربی گرامر',
      ar: 'الصرف العربي',
      en: 'Arabic Morphology',
    },
    description: {
      ur: 'عربی زبان کے ابواب اور صیغوں کو یاد کرنے کا ایک منفرد طریقہ کار۔ گردانوں کو آسانی سے سمجھنے کے لیے جدید ٹیبلز۔',
      ar: 'جدول تصريف متكامل لجميع الأبواب الثلاثية والرباعية المجردة والمزيدة، مع حل للتمارين بشكل مبسط ورائع.',
      en: 'Unique tables and paradigms designed to simplify memorization of Arabic verb scales, root structures, and morphological shapes.',
    },
    pdfUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600',
    coverImage: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=400',
    downloadCount: 750,
    fileSize: '5.2 MB',
    pages: 80,
    author: 'قاری محمد سلیم نسفی',
  },
];

export const initialVideos: Video[] = [
  {
    id: 'vid-1',
    title: {
      ur: 'تجوید سیکھیں آسان انداز میں - مخرج کی پہچان',
      ar: 'تعلم التجويد بمخارج واضحة ومثيرة',
      en: 'Learn Tajweed Easily - Pronunciation Spots',
    },
    youtubeId: 'W6n_tZfO5uI', // Authentic feel / or mock
    category: 'quran',
    duration: '14:25',
    views: 4512,
    publishedDate: '2026-04-01',
  },
  {
    id: 'vid-2',
    title: {
      ur: 'عربی النحو کورس - کلمہ اور کلام کا فرق',
      ar: 'شرح النحو للمبتدئين - الفرق بين الكلمة والكلام',
      en: 'Arabic Syntax Course - Difference between Word and Sentence',
    },
    youtubeId: 'mock-youtube-arabic-1',
    category: 'arabic',
    duration: '22:10',
    views: 3105,
    publishedDate: '2026-04-12',
  },
  {
    id: 'vid-3',
    title: {
      ur: 'ریاضی فارمولا لیکچر - دو درجی مساوات',
      ar: 'محاضرة الرياضيات: حل المعادلات بأبسط طرق',
      en: 'Math Special Lecture - Solve Quadratic Equations',
    },
    youtubeId: 'mock-youtube-math-1',
    category: 'math',
    duration: '18:50',
    views: 1845,
    publishedDate: '2026-04-20',
  },
];

export const initialApps: AppCard[] = [
  {
    id: 'app-tajweed',
    title: {
      ur: 'آسان تجوید موبائل ایپ',
      ar: 'برنامج التجويد الميسر عبر الهاتف',
      en: 'Easy Tajweed Mobile Application',
    },
    icon: 'BookOpen',
    description: {
      ur: 'قاری محمد سلیم نسفی کی تیار کردہ موبائل ایپ جس میں تلاوتِ قرآن مجید کو سن کر اپنی غلطیوں کی اصلاح کی جا سکتی ہے۔ آواز کے ریکارڈنگ فیچر کے ساتھ۔',
      ar: 'تطبيق رائع يحتوي على واجهة بديهية وصوتيات لمخارج الحروف، ومسجل مدمج لتمكين المستخدم من قياس دقة تلاوته بنفسه.',
      en: 'A interactive Android app designed by Qari Nasfi featuring beautiful audio files of Quran pronunciation and sound recorder utilities to crosscheck mistakes.',
    },
    apkUrl: 'Nasfi_Easy_Tajweed_v1.2.apk',
    version: '1.2.0',
    releaseNotes: [
      {
        ur: 'آڈیو پلے بیک کی آواز مزید واضح کی گئی ہے۔',
        ar: 'تحسين جودة الصوتيات وإضافة ميزة تسجيل الصوت.',
        en: 'Enhanced play back audio clarity and fixed native recorders.',
      },
      {
        ur: 'کچھ پرانے فونز میں کریش ہونے کا مسئلہ حل کیا گیا ہے۔',
        ar: 'إصلاح التوقف المفاجئ في بعض طرز الأندرويد القديمة.',
        en: 'Resolved crash loops in older Android devices.',
      },
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=300',
    ],
    downloads: 5410,
  },
  {
    id: 'app-arabic-grammar',
    title: {
      ur: 'عربی گرامر کوئز و گردان ایپ',
      ar: 'تطبيق مسابقات قواعد العربية ومعجم الصرف',
      en: 'Arabic Grammar MCQ & Scale Application',
    },
    icon: 'Award',
    description: {
      ur: 'صرف و نحو کی مکمل گردانیں اور ہزاروں کثیر الانتخابی سوالات پر مشتمل ایک خوبصورت موبائل ایپ جو طلبہِ عربی کے لیے ایک انمول خزانہ ہے۔',
      ar: 'برنامج مميز يحتوي على مسابقات ومئات الأسئلة في النحو والصرف، مصمم لمساعدة طلاب المعاهد والمدارس.',
      en: 'A powerful mobile toolkit featuring interactive tables of Sarf conjugations, dynamic Nahw exercises and competitive trivia matches.',
    },
    apkUrl: 'Nasfi_Arabic_Grammar_v2.0.apk',
    version: '2.0.0',
    releaseNotes: [
      {
        ur: 'نیا ڈارک تھیم اور خوبصورت اسلامی انٹرفیس شامل کیا گیا ہے۔',
        ar: 'إضافة الميزة الداكنة الداكنة وتصميم إسلامي جديد.',
        en: 'Integrated dark mode theme and new polished interface with Gold accents.',
      },
      {
        ur: 'طلبہ کا لیڈر بورڈ آن لائن اپڈیٹ کیا گیا ہے۔',
        ar: 'تحديث لوحة الصدارة ومشاركة النتائج مباشرة.',
        en: 'Rebuilt real-time ranking boards.',
      },
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=300',
    ],
    downloads: 3205,
  },
  {
    id: 'app-arabic-roots',
    title: {
      ur: 'عربی حروف اصلی پہچان گیم ایپ',
      ar: 'تطبيق لعبة معرفة الحروف الأصلية العربية',
      en: 'Arabic Roots Identification Game App',
    },
    icon: 'BrainCircuit',
    description: {
      ur: 'عربی الفاظ کے مادے (حروف اصلی) اور صیغہ شناسی کو پہچاننے کی ایک خوبصورت اور پریمیم اینڈرائیڈ گیم۔ 5 لیولز اور ٹائمر کے ساتھ۔',
      ar: 'تطبيق لعبة تعليمية مميزة لمعرفة الحروف الأصلية للكلمات العربية والمفردات مع مستويات وتحديات ممتعة.',
      en: 'An engaging Arabic word morphology game for finding root letters (maddah/huroof asli) of Islamic and Quranic verbs across 5 levels.',
    },
    apkUrl: 'Nasfi_Arabic_Roots_Game_v1.0.apk',
    version: '1.0.0',
    releaseNotes: [
      {
        ur: 'پہلی ریلیز: 100 مستند قرآنی اور عربی الفاظ کا ڈیٹابیس شامل کیا گیا۔',
        ar: 'الإصدار الأول: يحتوي على قاعدة بيانات لـ 100 كلمة قرآنية وعربية أصيلة.',
        en: 'First release: Includes 100 authentic Quranic and morphological words.',
      },
      {
        ur: 'خوبصورت ساؤنڈ ایفیکٹس اور پاپ اپ ونڈوز کا اضافہ۔',
        ar: 'إضافة تأثيرات صوتية جميلة ونوافذ منبثقة تفاعلية.',
        en: 'Added beautiful sound effects and responsive celebrate modals.',
      },
    ],
    screenshots: [
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=300',
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=300',
    ],
    downloads: 1250,
  },
];

export const initialQuizzes: Quiz[] = [
  {
    id: 'quiz-quran-tajweed',
    title: {
      ur: 'بنیادی تجوید و مخارج ٹیسٹ',
      ar: 'اختبار مخارج الحروف وأحكام التجويد',
      en: 'Foundational Tajweed & Articulation Quiz',
    },
    subject: 'quran',
    difficulty: 'easy',
    questions: [
      {
        id: 'q-quran-1',
        text: {
          ur: 'حروف حلقی کی کل تعداد کتنی ہے؟',
          ar: 'ما هو عدد الحروف الحلقية الإجمالي؟',
          en: 'How many Throat Letters (Huroof-e-Halqi) are there?',
        },
        options: [
          { ur: 'چار (4)', ar: 'أربعة (4)', en: 'Four (4)' },
          { ur: 'چھ (6)', ar: 'ستة (6)', en: 'Six (6)' },
          { ur: 'آٹھ (8)', ar: 'ثمانية (8)', en: 'Eight (8)' },
          { ur: 'دس (10)', ar: 'عشرة (10)', en: 'Ten (10)' },
        ],
        correctIndex: 1, // 6
      },
      {
        id: 'q-quran-2',
        text: {
          ur: 'نون ساکن یا تنوین کے بعد حروف حلقی آئیں تو کیا ہوگا؟',
          ar: 'ماذا يحدث إذا وقع حرف حلقي بعد النون الساكنة أو التنوين؟',
          en: 'What occurs if a throat letter follows a Noon Sakin or Tanween?',
        },
        options: [
          { ur: 'ادغام (Melting)', ar: 'الإدغام', en: 'Idghaam' },
          { ur: 'اظہار (Clarification)', ar: 'الإظهار', en: 'Izhaar' },
          { ur: 'اقلاب (Conversion)', ar: 'الإقلاب', en: 'Iqlaab' },
          { ur: 'اخفاء (Suppression)', ar: 'الإخفاء', en: 'Ikhfaa' },
        ],
        correctIndex: 1, // Izhaar
      },
      {
        id: 'q-quran-3',
        text: {
          ur: 'حروف قلقلہ کی کل تعداد کتنی ہے جن کو جھٹکے سے پڑھا جاتا ہے؟',
          ar: 'ما هو عدد حروف القلقلة المجموعة في "قطب جد"؟',
          en: 'What is the total number of Qalqalah letters collectively known as Qutb-Jadd?',
        },
        options: [
          { ur: 'تین (3)', ar: 'ثلاثة (3)', en: 'Three (3)' },
          { ur: 'پانچ (5)', ar: 'خمسة (5)', en: 'Five (5)' },
          { ur: 'سات (7)', ar: 'سبعة (7)', en: 'Seven (7)' },
          { ur: 'نو (9)', ar: 'تسعة (9)', en: 'Nine (9)' },
        ],
        correctIndex: 1, // 5
      },
    ],
  },
  {
    id: 'quiz-arabic-syntax',
    title: {
      ur: 'علم النحو: کلمہ اور اسم کی اقسام کا کوئز',
      ar: 'اختبار النحو: أقسام الكلمة وعلامات الاسم',
      en: 'Arabic Syntax: Word Division and Noun Signs',
    },
    subject: 'arabic',
    difficulty: 'medium',
    questions: [
      {
        id: 'q-arab-1',
        text: {
          ur: 'بامعنی اکیلے لفظ کو عربی نحو میں کیا کہتے ہیں؟',
          ar: 'ماذا يسمى اللفظ المفرد المفيد في علم النحو؟',
          en: 'What is a single meaningful word called in Arabic Syntax?',
        },
        options: [
          { ur: 'جملہ', ar: 'الجملة', en: 'Sentence' },
          { ur: 'کلمہ', ar: 'الكلمة', en: 'Kalimah' },
          { ur: 'حرف تکرار', ar: 'الحرف المكرر', en: 'Repetitive Particle' },
          { ur: 'کلامِ ناقص', ar: 'الكلام الناقص', en: 'Incomplete speech' },
        ],
        correctIndex: 1, // Kalimah
      },
      {
        id: 'q-arab-2',
        text: {
          ur: 'کلمہ کی تین مشہور اقسام کون سی ہیں؟',
          ar: 'ما هي الأقسام الثلاثة للكلمة؟',
          en: 'What are the three famous categories of words?',
        },
        options: [
          { ur: 'مبتدا، خبر، فاعل', ar: 'المبتدأ، الخبر، الفاعل', en: 'Mubtada, Khabar, Faail' },
          { ur: 'مذکر، مونث، واحد', ar: 'المذكر، المؤنث، المفرد', en: 'Masculine, Feminine, Singular' },
          { ur: 'اسم، فعل، حرف', ar: 'الاسم، الفعل، الحرف', en: 'Ism, Fi\'l, Harf' },
          { ur: 'مرفوع، منصوب، مجرور', ar: 'المرفوع، المنصوب، المجرور', en: 'Marfoo, Mansoob, Majroor' },
        ],
        correctIndex: 2, // Ism, Fi'l, Harf
      },
      {
        id: 'q-arab-3',
        text: {
          ur: 'لفظ "ذَهَبَ" گرائمر کے اعتبار سے کیا ہے؟',
          ar: 'ما هو التصنيف لمطابقة كلمة "ذَهَبَ"؟',
          en: 'What is the grammatical classification of the word "Dhāhaba"?',
        },
        options: [
          { ur: 'اسم (Noun)', ar: 'اسم', en: 'Ism (Noun)' },
          { ur: 'فعل (Verb)', ar: 'فعل ماضی', en: 'Fi\'l (Verb)' },
          { ur: 'حرف (Particle)', ar: 'حرف جر', en: 'Harf (Particle)' },
          { ur: 'شبہ فعل (Pseudo Verb)', ar: 'شبه الفعل', en: 'Pseudo Verb' },
        ],
        correctIndex: 1, // Verb
      },
    ],
  },
];

export const initialNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    title: {
      ur: 'نئی کتاب کا اضافہ: مصباح النحو',
      ar: 'تمت إضافة كتاب جديد: مصباح النحو',
      en: 'New Book Added: Misbah un-Nahw',
    },
    message: {
      ur: 'عربی گرامر کے طلبہ کے لیے انتہائی مقبول کتاب پی ڈی ایف لائبریری میں شامل کر دی گئی ہے۔',
      ar: 'أصبح كتاب مصباح النحو متاحًا الآن للتحميل المجاني والقراءة المباشرة من مكتبة الأكاديمية.',
      en: 'The highly requested book on Arabic syntax has been added to our PDF Library for free online reading.',
    },
    date: '2026-06-12',
    type: 'success',
  },
  {
    id: 'notif-2',
    title: {
      ur: 'آن لائن کوئز کا نیا مقابلہ',
      ar: 'مسابقة اختبارات تفاعلية جديدة لأحكام التجويد',
      en: 'New Live Tajweed Quiz Session Active',
    },
    message: {
      ur: 'تجوید کے اصول پر اپنا امتحان لیں اور لیڈر بورڈ میں پہلی پوزیشن حاصل کریں!',
      ar: 'شارك في الاختبارات القصيرة وقيم أداء تلاوتك وتنافس مع زملائك على صدارة الترتيب.',
      en: 'Take your Tajweed exam, secure a score, and view your real-time ranking on the Leaderboard.',
    },
    date: '2026-06-13',
    type: 'info',
  },
];

export const mockLeaderboard = [
  { rank: 1, name: 'یاسر بلال سلیمنی', points: 95, avatar: 'YB', completedLevels: 18, tokensUsed: 125 },
  { rank: 2, name: 'عبداللہ ابن قاسم', points: 88, avatar: 'AQ', completedLevels: 15, tokensUsed: 95 },
  { rank: 3, name: 'سیدہ فاطمہ زہرا', points: 85, avatar: 'FZ', completedLevels: 14, tokensUsed: 110 },
  { rank: 4, name: 'سفیان نسفی', points: 82, avatar: 'SN', completedLevels: 12, tokensUsed: 80 },
  { rank: 5, name: 'ابوبکر امین', points: 79, avatar: 'AA', completedLevels: 10, tokensUsed: 75 },
  { rank: 6, name: 'عائشہ صدیقہ', points: 75, avatar: 'AS', completedLevels: 9, tokensUsed: 60 },
  { rank: 7, name: 'محمد عمر رضا', points: 72, avatar: 'UR', completedLevels: 8, tokensUsed: 50 },
  { rank: 8, name: 'زینب علی', points: 70, avatar: 'ZA', completedLevels: 7, tokensUsed: 45 },
  { rank: 9, name: 'حسان محمود', points: 68, avatar: 'HM', completedLevels: 6, tokensUsed: 40 },
  { rank: 10, name: 'طیبہ رحمان', points: 65, avatar: 'TR', completedLevels: 5, tokensUsed: 30 },
];

export const initialQuranicWords: QuranicWord[] = [
  {
    id: 'word-1',
    word: 'كَتَبَ',
    translation: { ur: 'اس ایک مرد نے لکھا', ar: 'كتبَ', en: 'He wrote' },
    wordType: 'fi\'l',
    seegah: 'واحد مذکر غائب',
    rootWord: 'ک - ت - ب',
    scale: 'فَعَلَ',
    numberAndGender: 'واحد مذکر',
    person: 'غائب',
    rules: 'ثلاثی مجرد، صحیح، فعل ماضی معروف',
  },
  {
    id: 'word-2',
    word: 'الْقَلَمُ',
    translation: { ur: 'قلم (خاص)', ar: 'القلم', en: 'The Pen' },
    wordType: 'ism',
    seegah: 'اسم معرفہ باللام',
    rootWord: 'ق - ل - م',
    scale: 'الْفَعَلُ',
    numberAndGender: 'واحد مذکر',
    person: 'اسم ظاہر',
    rules: 'معرفہ باللام (اسم جامد، معرب)',
    extraDetails: {
      isNominalDefinite: 'معرفہ',
      nominalCompound: 'مفرد (غیر مرکب)',
      nominalDeclension: 'معرب (منصرف)'
    }
  }
];

export const initialTajweedSamples: TajweedSample[] = [
  {
    id: 'tajweed-1',
    text: 'مِنْ بَعْدِ',
    pronunciationPoint: 'شفتین (دونوں ہونٹوں کا گیلا حصہ)',
    attributes: 'جہر، توسط، استفال، انفتح، اذلاق',
    ruleType: 'iqlab',
    tajweedRule: 'اقلاب (نون ساکن و تنوین کا قاعدہ)',
    explanation: {
      ur: 'نون ساکن کے بعد حرف باء "ب" آنے کی وجہ سے نون ساکن کو غنہ کے ساتھ باریک میم "م" سے بدل کر پڑھیں گے۔ اسے اقلاب کہتے ہیں۔',
      ar: 'قلب النون الساكنة ميماً مخفاة مع الغنة لوقوع الباء بعدها.',
      en: 'Changing the Noon Sakinah into a hidden Meem with Ghunnah due to the letter Baa following it.'
    }
  }
];

export const initialQuranicSentences: QuranicSentence[] = [
  {
    id: 'sentence-1',
    sentence: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    translation: {
      ur: 'بے شک تنگی کے ساتھ آسانی ہے',
      ar: 'إن مع العسر يسراً',
      en: 'Indeed, with hardship, there is ease.'
    },
    wordByWord: [
      { word: 'إِنَّ', role: 'حرف مشبہ بالفعل (برائے تاکید)' },
      { word: 'مَعَ', role: 'مضاف (ظرف زمان/مکان)' },
      { word: 'الْعُسْرِ', role: 'مضاف الیہ' },
      { word: 'يُسْرًا', role: 'اسمِ اِنَّ مؤخر' }
    ],
    finalCompositionUr: 'إِنَّ حرف مشبہ بالفعل اپنے ظرف مَعَ الْعُسْرِ (شبه جملہ خبرِ مقدم) اور اپنے اسمِ مؤخر يُسْرًا سے مل کر جملہ اسمیہ خبریہ مستانفہ بنا۔',
    explanation: {
      ur: 'اس آیت مبارکہ میں اللّہ تعالیٰ نے تکرار اور تاکید کے ساتھ مایوسی دور فرمائی ہے کہ ہر مشکل کے ساتھ آسانی کا وجود ناگزیر ہے۔ علمِ نحو کے اعتبار سے "العسرِ" مضاف الیہ ہونے کی وجہ سے مجرور ہے اور "یسرًا" اِنَّ کا اسمِ مؤخر ہونے کے سبب منصوب ہے۔',
      ar: 'بشارة عظيمة وتأكيد من الرب سبحانه وتعالى بدفع اليأس عن المؤمنين.',
      en: 'A profound reassurance that ease accompanies every dark moment of difficulty.'
    }
  }
];

export const initialAcademicNotes: AcademicNote[] = [
  {
    id: 'note-detailed-1',
    category: 'detailed',
    classLevel: '9th Class / میٹرک',
    subject: 'islamiyat',
    title: {
      ur: 'عقیدہ توحید کے اثرات (تفصیلی سوال)',
      ar: 'أثر عقيدة التوحيد في حياة الإنسان',
      en: 'Effects of Monotheism (Detailed Essay Question)'
    },
    topic: {
      ur: 'توحید اور انسانی زندگی پر اس کے نقوش و عملی تبدیلیاں',
      ar: 'أثر التوحيد العملي والروحي',
      en: 'Practical and Spiritual impacts of Belief in Uniqueness of Allah'
    },
    content: {
      ur: 'عقیدہ توحید اسلام کا بنیادی ترین ستون ہے۔ اس کے انسانی زندگی پر درج ذیل گہرے اور دور رس اثرات مرتب ہوتے ہیں:\n\n۱۔ **عزتِ نفس اور خودداری**: توحید انسان کو صرف ایک اللہ کے سامنے سر جھکانے کی تعلیم دیتی ہے۔ جس سے وہ اللہ کے علاوہ کسی دوسری مخلوق کے آگے ذلیل و خوار نہیں ہوتا۔\n\n۲۔ **خوف اور مایوسی کا خاتمہ**: جب انسان اس بات پر یقین رکھ لیتا ہے کہ نفع و نقصان کا واحد مالک اللہ ہے، تو اس کے دل سے ہر قسم کا غیر اللہ کا خوف ختم ہو جاتا ہے۔\n\n۳۔ **مساوات و ہمدردی اور اخوت**: عقیدہ توحید تمام انسانوں کو ایک خالقِ حقیقی کے زیرِ سایہ لا کر کھڑا کرتا ہے، جس سے رنگ، نسل، اور ذات پات کے بت ٹوٹ جاتے ہیں اور ایک مثالی معاشرہ جنم لیتا ہے۔\n\n۴۔ **پاکیزہ طرزِ عمل اور عملی جدوجہد**: بندہ خلوصِ دل کے ساتھ صرف اللہ کی رضا کے لیے ہر کام انجام دیتا ہے، جس سے اس کے باطن اور ظاہر میں یکسانیت آ جاتی ہے۔',
      ar: 'عقيدة التوحيد هي الأساس لجميع الأعمال والاعتقادات الإسلامية. تؤثر عقيدة التوحيد في الإنسان بالحرية من عبودية الخلق، الطمأنينة والشجاعة في مواجهة المشاق، وتوحيد الأمة الإسلامية تحت رب واحد غفور رحيم لا إله إلا هو.',
      en: 'Monotheism (Tawheed) is the absolute foundation of Islam. Its main impacts include:\n1. Self-Respect: Liberating human beings from bowing to created entities.\n2. True Peace of Mind: Eliminating baseless fears since benefit and harm lie solely with Allah.\n3. Universal Brotherhood: Breaking barriers of caste, race, and language.'
    },
    author: 'قاری محمد سلیم نسفی',
    createdAt: '2026-06-13'
  },
  {
    id: 'note-short-1',
    category: 'short',
    classLevel: '10th Class / میٹرک',
    subject: 'islamiyat',
    title: {
      ur: 'نماز کے انفرادی فوائد (مختصر سوال)',
      ar: 'فوائد الصلاة الفردية والجماعية',
      en: 'Individual Benefits of Prayer (Short Question)'
    },
    topic: {
      ur: 'نماز کے اہم ترین انفرادی اور اخلاقی ثمرات',
      ar: 'ثمار الصلاة الروحية',
      en: 'Ethical and spiritual returns of daily prayers'
    },
    content: {
      ur: 'سوال: نماز کے کوئی سے تین اہم انفرادی فوائد تحریر کیجیے؟\n\nجواب:\nنماز کے بے شمار فوائد ہیں جن میں سے تین انفرادی فوائد درج ذیل ہیں:\n\n۱۔ **روحانی سکون و اطمینان**: قرآنی فرمان کے مطابق دلوں کا سکون اللہ کے ذکر میں ہے۔ نماز بندے کو اپنے خالق سے جوڑ کر دلوں کو سکون عطا کرتی ہے۔\n\n۲۔ **پاکیزگی اور طہارت**: روزانہ پانچ مرتبہ وضو کرنے سے انسان کا جسمانی ظاہر اور نمازی کا باطن گناہوں اور آلائشوں سے پاک صاف ہو جاتا ہے۔\n\n۳۔ **وقت کی پابندی و ڈسپلن**: نماز اپنے مقررہ اوقات میں ادا ہونے کی وجہ سے انسان کو اپنی روزمرہ کی زندگی میں نظم و ضبط اور وقت کی قدر سکھاتی ہے۔',
      ar: 'س: اذكر ثلاث فوائد فردية للصلاة؟\nج:\n١. الراحة النفسية والروحية.\n٢. الطهارة المستمرة والوقاية الصحية.\n٣. تنظيم الوقت والانضباط الذاتي اليومي.',
      en: 'Q: Mention three individual benefits of Salah?\nAns:\n1. Spiritual Peace: True tranquility of the soul through direct connection with Allah.\n2. Physical Purity: Wudhu (ablution) five times a day keeps the believer clean and active.\n3. Time Management: Helps design a strictly disciplined daily schedule.'
    },
    author: 'قاری محمد سلیم نسفی',
    createdAt: '2026-06-13'
  },
  {
    id: 'note-objective-1',
    category: 'objective',
    classLevel: '11th/12th Class / کالج',
    subject: 'islamiyat',
    title: {
      ur: 'تفسیرِ قرآن کا بنیادی ماخذ (معروضی سوال)',
      ar: 'مصدر تفسير القرآن الكريم الأساسي',
      en: 'Primary Source of Quranic Exegesis (MCQ)'
    },
    topic: {
      ur: 'معروضی کثیر الانتخابی سوال برائے امتحانات',
      ar: 'سؤال اختيار من متعدد في علوم القرآن',
      en: 'Academic MCQ practice for high-school exams'
    },
    content: {
      ur: 'تفسیرِ قرآن مجید کا سب سے پہلا اور اہم ترین ماخذ کیا ہے؟',
      ar: 'ما هو المصدر الأول والأهم لتفسير القرآن الكريم؟',
      en: 'What is the absolute primary and most authoritative source of Quranic interpretation?'
    },
    options: [
      { ur: 'عربی لغت و لغت کی کتابیں', ar: 'اللغة العربية والجاهلية', en: 'Classical Arabic Lexicons' },
      { ur: 'قرآن مجید خود (قرآن کی قرآن سے تفسیر)', ar: 'القرآن الكريم نفسه (تفسير القرآن بالقرآن)', en: 'The Quran itself (Interpreting Quran by Quran)' },
      { ur: 'اسرائیلی کتابیں اور روایتیں', ar: 'الروايات الإسرائيلية', en: 'Biblical/Judeo narratives' },
      { ur: 'عام فلسفی نظریات', ar: 'الآراء الفلسفية المعاصرة', en: 'Contemporary philosophical debates' }
    ],
    correctIndex: 1,
    author: 'قاری محمد سلیم نسفی',
    createdAt: '2026-06-13'
  },
  {
    id: 'note-hadith-1',
    category: 'hadith',
    classLevel: 'درسِ نظامی / عامہ',
    subject: 'quran',
    title: {
      ur: 'طلبِ علم کی فرضیت (حدیثِ مبارکہ)',
      ar: 'حديث شريف: طلب العلم فريضة',
      en: 'Hadith: Seeking Knowledge is Obligatory'
    },
    topic: {
      ur: 'علمِ دین سیکھنے کی فرضیت اور بشارت',
      ar: 'فضل طلب العلم الشرعي',
      en: 'The divine obligation and honor of learning Hadith'
    },
    content: {
      ur: 'الحديث الشريف:\n**"طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَىٰ كُلِّ مُسْلِمٍ"** (سنن ابن ماجہ)\n\n**ترجمہ**: "علم (دین) کا حاصل کرنا ہر مسلمان (مرد و عورت) پر لازم اور فرض ہے"۔\n\n**علمی خلاصہ و تشریح**:\nاس حدیث پاک میں علمِ دین کی اہمیت کو واضح کیا گیا ہے۔ علم سے مراد وہ بنیادی دینی فرائض اور احکامِ مبارکہ کا علم ہے جن کو جاننا ہر مسلمان کے لیے ضروری ہے تاکہ وہ حلال و حرام میں تمیز کر سکے اور اللہ کی بندگی صحیح طریقے سے ادا کر سکے۔ قاری محمد سلیم نسفِی صاحب کے مطابق، اس میں تجوید سیکھنا بھی شاملِ فرض ہے۔',
      ar: 'شرح الحديث النبوي الشريف الذي يبين فرضية طلب علم الشريعة الإسلامية الضرورية لكل مسلم ومسلمة لتقويم عبادته وحياته.',
      en: 'Hadith Commentary of "Seeking knowledge is an obligation upon every Muslim". Explaining both the spiritual and rational call to acquire basic faith instructions.'
    },
    translation: {
      ur: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَىٰ كُلِّ مُسْلِمٍ',
      ar: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَىٰ كُلِّ مُسْلِمٍ',
      en: 'Seeking knowledge is a mandatory duty upon every Muslim.'
    },
    author: 'قاری محمد سلیم نسفی',
    createdAt: '2026-06-13'
  }
];


