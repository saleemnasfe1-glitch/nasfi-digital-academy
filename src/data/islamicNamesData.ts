export interface IslamicName {
  id: string;
  arabic: string;
  urdu: string;
  english: string;
  meaning: string;
  category: 'prophets' | 'sahaba' | 'sahabiyat' | 'modern_boys' | 'modern_girls';
  gender: 'boy' | 'girl';
  description?: string;
}

export const islamicNamesList: IslamicName[] = [
  // --- Prophets (انبیاء کرام علیہم السلام) ---
  {
    id: 'p1',
    arabic: 'مُحَمَّد',
    urdu: 'محمد',
    english: 'Muhammad',
    meaning: 'جس کی بہت زیادہ تعریف کی جائے، قابلِ ستائش، سراپا تعریف',
    category: 'prophets',
    gender: 'boy',
    description: 'کائنات کی سب سے عظیم ترین شخصیت، اللہ تعالیٰ کے آخری رسول و خاتم النبین حضرت محمد صلی اللہ علیہ وسلم کا اسمِ گرامی۔'
  },
  {
    id: 'p2',
    arabic: 'أَحْمَد',
    urdu: 'احمد',
    english: 'Ahmad',
    meaning: 'بہت زیادہ حمد و ثنا کرنے والا، اللہ کی سب سے زیادہ تعریف کرنے والا',
    category: 'prophets',
    gender: 'boy',
    description: 'ہمارے پیارے نبی حضرت محمد صلی اللہ علیہ وسلم کا مبارک صفاتی اسمِ گرامی جس کا ذکر تورات و انجیل میں آیا۔'
  },
  {
    id: 'p3',
    arabic: 'إِبْرَاهِيم',
    urdu: 'ابراہیم',
    english: 'Ibrahim',
    meaning: 'مہربان باپ، امتوں کا باپ، شفقت کرنے والا',
    category: 'prophets',
    gender: 'boy',
    description: 'جدِ امجدِ انبیاء، خلیل اللہ، سیدنا حضرت ابراہیم علیہ السلام کا مبارک نام۔'
  },
  {
    id: 'p4',
    arabic: 'يُوسُف',
    urdu: 'یوسف',
    english: 'Yousuf',
    meaning: 'انتہائی خوبصورت، اللہ تعالیٰ حسن میں اضافہ کرے',
    category: 'prophets',
    gender: 'boy',
    description: 'حسن و جمال کی بے مثال علامت، حضرت یوسف علیہ السلام جن کے نام پر قرآن مجید میں مکمل سورہ موجود ہے۔'
  },
  {
    id: 'p5',
    arabic: 'مُوسَى',
    urdu: 'موسیٰ',
    english: 'Musa',
    meaning: 'پانی سے نکالا ہوا، نجات پانے والا، رہنما',
    category: 'prophets',
    gender: 'boy',
    description: 'کلیم اللہ، بنی اسرائیل کے جلیل القدر رسول حضرت موسیٰ علیہ السلام کا مبارک نام۔'
  },
  {
    id: 'p6',
    arabic: 'عِيسَى',
    urdu: 'عیسیٰ',
    english: 'Isa',
    meaning: 'اللہ کا فضل، برکت والا، نجات دہندہ',
    category: 'prophets',
    gender: 'boy',
    description: 'روح اللہ، حضرت مریم علیہا السلام کے پاکباز صاحبزادے حضرت عیسیٰ علیہ السلام کا اسمِ گرامی۔'
  },
  {
    id: 'p7',
    arabic: 'يُونُس',
    urdu: 'یونس',
    english: 'Yunus',
    meaning: 'ستون، کبوتر، غم خوار، مونس و غم گسار',
    category: 'prophets',
    gender: 'boy',
    description: 'مچھلی والے نبی، ذو النون، حضرت یونس علیہ السلام جن کی دعا (لا الہ الا انت سبحانک...) بے حد مقبول ہے۔'
  },
  {
    id: 'p8',
    arabic: 'إِسْمَاعِيل',
    urdu: 'اسماعیل',
    english: 'Ismail',
    meaning: 'اللہ نے میری دعا سن لی، فرماں بردار بیٹا',
    category: 'prophets',
    gender: 'boy',
    description: 'ذبیح اللہ، حضرت ابراہیم علیہ السلام کے جلیل القدر اور صابر صاحبزادے حضرت اسماعیل علیہ السلام۔'
  },
  {
    id: 'p9',
    arabic: 'يَحْيَى',
    urdu: 'یحییٰ',
    english: 'Yahya',
    meaning: 'زندہ رہنے والا، زندگی بخشنے والا، باحیات',
    category: 'prophets',
    gender: 'boy',
    description: 'حضرت زکریا علیہ السلام کے فرماں بردار بیٹے جن کی ولادت بڑھاپے میں بشارت کے ساتھ ہوئی۔'
  },
  {
    id: 'p10',
    arabic: 'نُوح',
    urdu: 'نوح',
    english: 'Nuh',
    meaning: 'آرام، تسلی دینے والا، رونے والا (اللہ کے خوف سے)',
    category: 'prophets',
    gender: 'boy',
    description: 'طوفانِ نوح اور کشتی والے جلیل القدر پیغمبر حضرت نوح علیہ السلام۔'
  },
  {
    id: 'p11',
    arabic: 'آدَم',
    urdu: 'آدم',
    english: 'Adam',
    meaning: 'سرخ مٹی، خاکِ زمین، اولین انسان، ابو البشر',
    category: 'prophets',
    gender: 'boy',
    description: 'اللہ پاک کے سب سے پہلے تخلیق کردہ انسان اور روئے زمین کے اولین نبی، صفی اللہ۔'
  },
  {
    id: 'p12',
    arabic: 'إِدْرِيس',
    urdu: 'ادریس',
    english: 'Idris',
    meaning: 'سبق دینے والا، بہت زیادہ پڑھنے لکھنے والا، معلم',
    category: 'prophets',
    gender: 'boy',
    description: 'حضرت ادریس علیہ السلام، جنہوں نے سب سے پہلے قلم کا استعمال اور علمِ فلکیات متعارف کرایا۔'
  },
  {
    id: 'p13',
    arabic: 'سُلَيْمَان',
    urdu: 'سلیمان',
    english: 'Sulaiman',
    meaning: 'سلامتی والا، امن پسند، بے عیب اور کامل شخصیت',
    category: 'prophets',
    gender: 'boy',
    description: 'حضرت داؤد علیہ السلام کے صاحبزادے، جن کی بادشاہت چرند و پرند، جنات اور ہواؤں پر قائم تھی۔'
  },
  {
    id: 'p14',
    arabic: 'دَاوُد',
    urdu: 'داؤد',
    english: 'Dawud',
    meaning: 'پیارا، مخلص دوست، سب کا ہر دلعزیز لیڈر',
    category: 'prophets',
    gender: 'boy',
    description: 'خلیفۃ اللہ، جن کو اللہ نے نہایت شیریں الحان آواز اور زبورِ مبارک عطا فرمائی۔'
  },
  {
    id: 'p15',
    arabic: 'زَكَرِيَّا',
    urdu: 'زکریا',
    english: 'Zakariya',
    meaning: 'اللہ کو یاد کرنے والا، ربِ کریم کا ذکر کثرت سے کرنے والا',
    category: 'prophets',
    gender: 'boy',
    description: 'بنی اسرائیل کے جلیل القدر پیغمبر، جنہوں نے مریم علیہا السلام کی سرپرستی کی اور بڑھاپے میں یحییٰؑ کی خوشخبری پائی۔'
  },
  {
    id: 'p16',
    arabic: 'شُعَيْب',
    urdu: 'شعیب',
    english: 'Shuaib',
    meaning: 'سیدھی راہ دکھانے والا، خوشحال قبیلے کا فرد، خطیب الانبیاء',
    category: 'prophets',
    gender: 'boy',
    description: 'مدین کی طرف مبعوث کیے جانے والے پیغمبر جو اپنی فصیح گفتگو کی بنا پر "خطیب الانبیاء" کہلائے۔'
  },
  {
    id: 'p17',
    arabic: 'أَيُّوب',
    urdu: 'ایوب',
    english: 'Ayub',
    meaning: 'رجوع کرنے والا، صبر کرنے والا، توبہ کرنے والا',
    category: 'prophets',
    gender: 'boy',
    description: 'صبر و استقامت کی عالمگیر علامت، جن کا صبر رہتی دنیا تک ضرب المثل بن گیا۔'
  },
  {
    id: 'p18',
    arabic: 'هَارُون',
    urdu: 'ہارون',
    english: 'Harun',
    meaning: 'بلند پہاڑ، چوکیدار، رہنما، فصیح اللسان',
    category: 'prophets',
    gender: 'boy',
    description: 'حضرت موسیٰ علیہ السلام کے بڑے بھائی اور معینِ کار، جو نہایت شیریں گفتار اور جلیل القدر نبی تھے۔'
  },

  // --- Sahaba (صحابہ کرام رضوان اللہ علیہم اجمعین) ---
  {
    id: 's1',
    arabic: 'أَبُو بَكْر',
    urdu: 'ابوبکر',
    english: 'Abu Bakr',
    meaning: 'پہل کرنے والا، جوان اونٹ کا باپ، سب سے آگے رہنے والا',
    category: 'sahaba',
    gender: 'boy',
    description: 'امیر المؤمنین، افضل البشر بعد الانبیاء، یارِ غارِ رسول حضرت ابوبکر صدیق رضی اللہ عنہ کا مبارک نام۔'
  },
  {
    id: 's2',
    arabic: 'عُمَر',
    urdu: 'عمر',
    english: 'Umar',
    meaning: 'لمبی عمر پانے والا، خوشحال، زندگی سے بھرپور',
    category: 'sahaba',
    gender: 'boy',
    description: 'امیر المؤمنین، مرادِ رسول، فاروقِ اعظم حضرت عمر بن خطاب رضی اللہ عنہ جن کے عدل کی گواہی کائنات دیتی ہے۔'
  },
  {
    id: 's3',
    arabic: 'عُثْمَان',
    urdu: 'عثمان',
    english: 'Uthman',
    meaning: 'بچہ سانپ، خوبصورت جنگلی پرندہ، راست باز، باحیا',
    category: 'sahaba',
    gender: 'boy',
    description: 'امیر المؤمنین، ذو النورین، جامع القرآن، انتہائی شرم و حیا والے خلیفہ ثالث حضرت عثمان غنی رضی اللہ عنہ۔'
  },
  {
    id: 's4',
    arabic: 'عَلِيّ',
    urdu: 'علی',
    english: 'Ali',
    meaning: 'بلند مرتبہ، اعلیٰ مقام والا، بہادر، شیرِ خدا',
    category: 'sahaba',
    gender: 'boy',
    description: 'دامادِ رسول، شیرِ خدا, باب العلم، خلیفہ چہارم حضرت علی بن ابی طالب کرم اللہ وجہہ الکریم۔'
  },
  {
    id: 's5',
    arabic: 'حَمْزَة',
    urdu: 'حمزہ',
    english: 'Hamza',
    meaning: 'شیر، مضبوط، بہادر، نڈر انسان',
    category: 'sahaba',
    gender: 'boy',
    description: 'سید الشہداء، رسول اللہ صلی اللہ علیہ وسلم کے پیارے چچا جان حضرت حمزہ بن عبد المطلب رضی اللہ عنہ۔'
  },
  {
    id: 's6',
    arabic: 'خَالِد',
    urdu: 'خالد',
    english: 'Khalid',
    meaning: 'ہمیشہ رہنے والا، لازوال، سدا بہار',
    category: 'sahaba',
    gender: 'boy',
    description: 'سیف اللہ (اللہ کی تلوار)، مایہ ناز فاتحِ اسلام حضرت خالد بن ولید رضی اللہ عنہ۔'
  },
  {
    id: 's7',
    arabic: 'حَسَن',
    urdu: 'حسن',
    english: 'Hasan',
    meaning: 'خوبصورت، نیک سیرت، لائقِ تحسین، بھلائی کرنے والا',
    category: 'sahaba',
    gender: 'boy',
    description: 'نواسہ رسول، جگر گوشہ فاطمہ، نوجوانانِ جنت کے سردار حضرت امام حسن رضی اللہ عنہ۔'
  },
  {
    id: 's8',
    arabic: 'حُسَيْن',
    urdu: 'حسین',
    english: 'Husain',
    meaning: 'چھوٹا خوبصورت، حد درجے پیارا، حسن و جمال کا حسین سنگم',
    category: 'sahaba',
    gender: 'boy',
    description: 'نواسہ رسول، مظلومِ کربلا، نوجوانانِ جنت کے بے باک سردار حضرت امام حسین رضی اللہ عنہ۔'
  },
  {
    id: 's9',
    arabic: 'بِلَال',
    urdu: 'بلال',
    english: 'Bilal',
    meaning: 'پانی کا ایک قطرہ، تازگی دینے والا، شفاء بخش',
    category: 'sahaba',
    gender: 'boy',
    description: 'مؤذنِ رسول، جاں نثار صحابی حضرت بلال حبشی رضی اللہ عنہ جن کی اذان عرش تک گونجتی تھی۔'
  },
  {
    id: 's10',
    arabic: 'طَلْحَة',
    urdu: 'طلحہ',
    english: 'Talha',
    meaning: 'ببول کا درخت، سایہ دار درخت، جنت کا پودا',
    category: 'sahaba',
    gender: 'boy',
    description: 'عشرہ مبشرہ میں شامل فیاض صحابی رسول حضرت طلحہ بن عبید اللہ رضی اللہ عنہ۔'
  },
  {
    id: 's11',
    arabic: 'سَعْد',
    urdu: 'سعد',
    english: 'Saad',
    meaning: 'خوش قسمت، مبارک، خوش بخت، سعادت مند',
    category: 'sahaba',
    gender: 'boy',
    description: 'فاتحِ ایران، مستجاب الدعوات جلیل القدر صحابی حضرت سعد بن ابی وقاص رضی اللہ عنہ۔'
  },
  {
    id: 's12',
    arabic: 'سَلْمَان',
    urdu: 'سلمان',
    english: 'Salman',
    meaning: 'سالم، بے عیب، سلامتی والا، وفادار مخلص دوست',
    category: 'sahaba',
    gender: 'boy',
    description: 'مشہور دانشور صحابی حضرت سلمان فارسی رضی اللہ عنہ جنہوں نے غزوہ خندق میں خندق کھودنے کا مشورہ دیا تھا۔'
  },
  {
    id: 's13',
    arabic: 'أَنَس',
    urdu: 'انس',
    english: 'Anas',
    meaning: 'مانوس ہونے والا، محبت کرنے والا، دوست، مخلص ساتھی',
    category: 'sahaba',
    gender: 'boy',
    description: 'خادمِ خاصِ رسول، کثیر الحدیث صحابی حضرت انس بن مالک رضی اللہ عنہ۔'
  },
  {
    id: 's14',
    arabic: 'زُبَيْر',
    urdu: 'زبیر',
    english: 'Zubair',
    meaning: 'مضبوط، عقل مند، لوہے کی طرح مضبوط عزم والا بہادر انسان',
    category: 'sahaba',
    gender: 'boy',
    description: 'حواریِ رسول، عشرہ مبشرہ صحابی حضرت زبیر بن العوام رضی اللہ عنہ۔'
  },
  {
    id: 's15',
    arabic: 'مُعَاذ',
    urdu: 'معاذ',
    english: 'Muadh',
    meaning: 'اللہ کی پناہ میں دیا گیا، محفوظ، خوش قسمت انسان',
    category: 'sahaba',
    gender: 'boy',
    description: 'امام الفقہاء، جلیل القدر انصاری صحابی حضرت معاذ بن جبل رضی اللہ عنہ۔'
  },
  {
    id: 's16',
    arabic: 'حُذَيْفَة',
    urdu: 'Hudhaifah',
    english: 'Hudhaifah',
    meaning: 'چھوٹی بطخ، عقل مند، رازدار انسان',
    category: 'sahaba',
    gender: 'boy',
    description: 'امينِ رازِ رسول (حضور صلی اللہ علیہ وسلم کے رازدار) حضرت حذیفہ بن یمان رضی اللہ عنہ۔'
  },
  {
    id: 's17',
    arabic: 'زَيْد',
    urdu: 'زید',
    english: 'Zayd',
    meaning: 'کثرت، زیادتی، ترقی، بڑھوتری کی علامت',
    category: 'sahaba',
    gender: 'boy',
    description: 'محبوبِ رسول حضرت زید بن حارثہ رضی اللہ عنہ، جن کا نام قرآن مجید میں واحد صحابی کے طور پر صراحت سے آیا ہے۔'
  },
  {
    id: 's18',
    arabic: 'أَبُو عُبَيْدَة',
    urdu: 'ابو عبیدہ',
    english: 'Abu Ubaidah',
    meaning: 'عبادت گزار کا باپ، امینِ امت، معتمد',
    category: 'sahaba',
    gender: 'boy',
    description: 'امین الامت، عشرہ مبشرہ کے عظیم جرنیل حضرت ابو عبیدہ بن الجراح رضی اللہ عنہ۔'
  },
  {
    id: 's19',
    arabic: 'جَابِر',
    urdu: 'جابر',
    english: 'Jabir',
    meaning: 'ٹوٹی ہڈی جوڑنے والا، تسلی دینے والا، غریب پرور',
    category: 'sahaba',
    gender: 'boy',
    description: 'جلیل القدر انصاری صحابی، علم و حکمت کے علمبردار حضرت جابر بن عبد اللہ رضی اللہ عنہ۔'
  },
  {
    id: 's20',
    arabic: 'سَعِيد',
    urdu: 'سعید',
    english: 'Saheed',
    meaning: 'نیک بخت، خوش قسمت، کامیاب اور سعادت مند شخص',
    category: 'sahaba',
    gender: 'boy',
    description: 'عشرہ مبشرہ صحابی، انتہائی مستجاب الدعوات بزرگ حضرت سعید بن زید رضی اللہ عنہ۔'
  },
  {
    id: 's21',
    arabic: 'مُصْعَب',
    urdu: 'مصعب',
    english: 'Musab',
    meaning: 'مضبوط، سخت جان، مشکل کشا، نڈر نوجوان',
    category: 'sahaba',
    gender: 'boy',
    description: 'اسلام کے پہلے باقاعدہ مبلغ، سفیرِ اسلام حضرت مصعب بن عمیر رضی اللہ عنہ جنہوں نے مدینہ کو نورِ اسلام سے منور کیا۔'
  },

  // --- Sahabiyat & Ahl-e-Bait (صحابیات اور اہل بیت عظام) ---
  {
    id: 'sh1',
    arabic: 'خَدِيجَة',
    urdu: 'خدیجہ',
    english: 'Khadija',
    meaning: 'قبل از وقت پیدا ہونے والی، معزز خاتون، راست باز',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'ام المؤمنین، محسنہ اسلام، رسول اللہ صلی اللہ علیہ وسلم کی سب سے پہلی اور بے حد پیاری زوجہ محترمہ۔'
  },
  {
    id: 'sh2',
    arabic: 'عَائِشَة',
    urdu: 'عائشہ',
    english: 'Aisha',
    meaning: 'آرام و راحت سے زندگی گزارنے والی، زندہ دل، ہنستی مسکراتی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'ام المؤمنین، سیدہ عائشہ صدیقہ رضی اللہ عنہا، جو خواتینِ اسلام میں سب سے بڑی فقیہہ اور عالمہ تھیں۔'
  },
  {
    id: 'sh3',
    arabic: 'فَاطِمَة',
    urdu: 'فاطمہ',
    english: 'Fatima',
    meaning: 'بچانے والی، پرہیزگار، دوزخ کی آگ سے الگ کی گئی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'خاتونِ جنت، جگر گوشہ رسول، سیدہ فاطمۃ الزہراء رضی اللہ عنہا۔'
  },
  {
    id: 'sh4',
    arabic: 'زَيْنَب',
    urdu: 'زینب',
    english: 'Zainab',
    meaning: 'سجاوٹ، خوبصورت درخت، باپ کا فخر',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'خاندانِ رسالت اور کربلا کی شیر دل بیٹی، سیدہ زینب بنتِ علی رضی اللہ عنہا۔'
  },
  {
    id: 'sh5',
    arabic: 'مَرْيَم',
    urdu: 'مریم',
    english: 'Maryam',
    meaning: 'عابدہ، زاہدہ، سمندر کی پاکیزہ بوند، حد درجہ پاکدامن',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'حضرت عیسیٰ علیہ السلام کی محترم والدہ ماجدہ، جن کی پاکدامنی کی گواہی خود قرآن مجید نے دی۔'
  },
  {
    id: 'sh6',
    arabic: 'حَفْصَة',
    urdu: 'حفصہ',
    english: 'Hafsa',
    meaning: 'شیر کی بچی، حفاظت کرنے والی، مضبوط عزم والی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'ام المؤمنین، حضرت عمر فاروق رضی اللہ عنہ کی صاحبزادی جن کے پاس قرآن مجید کا پہلا مستند نسخہ محفوظ رکھا گیا تھا۔'
  },
  {
    id: 'sh7',
    arabic: 'أَسْمَاء',
    urdu: 'اسماء',
    english: 'Asma',
    meaning: 'بلند و بالا، نامور، بہترین خوبیاں رکھنے والی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'ذات النطاقین، حضرت ابوبکر صدیق رضی اللہ عنہ کی صاحبزادی جنہوں نے ہجرتِ مدینہ کے وقت بے مثال بہادری دکھائی۔'
  },
  {
    id: 'sh8',
    arabic: 'سُمَيَّة',
    urdu: 'سمیہ',
    english: 'Sumayya',
    meaning: 'عالی مقام، نشان زدہ، بلند رتبہ والی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'اسلام کی سب سے پہلی عظیم خاتون شہید، حضرت سمیہ رضی اللہ عنہا۔'
  },
  {
    id: 'sh9',
    arabic: 'صَفِيَّة',
    urdu: 'صفیہ',
    english: 'Safiyyah',
    meaning: 'پاک و صاف، چیدہ چیدہ، مخلص دوست، پسندیدہ ترین',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'ام المؤمنین حضرت صفیہ رضی اللہ عنہا نیز رسول کریم صلی اللہ علیہ وسلم کی پھوپھی جان کا اسمِ گرامی۔'
  },
  {
    id: 'sh10',
    arabic: 'رُقَيَّة',
    urdu: 'رقیہ',
    english: 'Ruqayya',
    meaning: 'ترقی کرنے والی، نرم و نازک، خوبصورت جادو، بلندی پر چڑھنے والی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'حضور اکرم صلی اللہ علیہ وسلم کی پیاری بیٹی اور حضرت عثمان غنی رضی اللہ عنہ کی زوجہ مطہرہ۔'
  },
  {
    id: 'sh11',
    arabic: 'أُمُّ كُلْثُوم',
    urdu: 'ام کلثوم',
    english: 'Umme Kulthum',
    meaning: 'بھرا ہوا گول چہرہ، خوبصورت و پرکشش چہرہ، باحیا',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'رسول اللہ صلی اللہ علیہ وسلم کی پاکباز صاحبزادی اور سیدہ فاطمہ الزہراء کی ہمشیرہ محترمہ۔'
  },
  {
    id: 'sh12',
    arabic: 'سَوْدَة',
    urdu: 'سودہ',
    english: 'Sawdah',
    meaning: 'کثرت والی، کالی مٹی، بڑی زمین، سخاوت کرنے والی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'ام المؤمنین سیدہ سودہ بنتِ زمعہ رضی اللہ عنہا، جو انتہائی دلیر اور کثرت سے صدقہ کرنے والی خاتون تھیں۔'
  },
  {
    id: 'sh13',
    arabic: 'أُمُّ سَلَمَة',
    urdu: 'ام سلمہ',
    english: 'Umme Salamah',
    meaning: 'سلامتی کی ماں، صائب الرائے، عقلمند خاتون',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'ام المؤمنین سیدہ ہند بنت ابی امیہ، جو عقل و فراست اور صائب الرائے ہونے میں مشہور تھیں۔'
  },
  {
    id: 'sh14',
    arabic: 'جُوَيْرِيَة',
    urdu: 'جویریہ',
    english: 'Juwayriyah',
    meaning: 'چھوٹی لڑکی، سرخ گلاب، خوشیاں بکھیرنے والی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'ام المؤمنین حضرت جویریہ بنتِ حارث رضی اللہ عنہا، جن کے نکاح کی برکت سے ان کے پورے قبیلے کو آزادی ملی۔'
  },
  {
    id: 'sh15',
    arabic: 'مَيْمُونَة',
    urdu: 'میمونہ',
    english: 'Maymunah',
    meaning: 'بابرکت، مبارک، خوش بخت، برکت والی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'ام المؤمنین حضرت میمونہ بنتِ حارث رضی اللہ عنہا، جو تقویٰ اور صلہ رحمی میں ممتاز تھیں۔'
  },
  {
    id: 'sh16',
    arabic: 'خَوْلَة',
    urdu: 'خولہ',
    english: 'Khawlah',
    meaning: 'ہرنی، خوبصورت نازک آواز، شجاعت کرنے والی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'مشہور نڈر اور شجاع مجاہدہ صحابیہ حضرت خولہ بنتِ ازور رضی اللہ عنہا جنہوں نے جنگوں میں بے مثال بہادری دکھائی۔'
  },
  {
    id: 'sh17',
    arabic: 'أَمِينَة',
    urdu: 'آمنہ',
    english: 'Amina',
    meaning: 'امانت دار، پرسکون، خوف سے محفوظ، معزز و دیانت دار',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'حضور اقدس صلی اللہ علیہ وسلم کی نہایت پاکباز اور محترم والدہ ماجدہ سیدہ آمنہ رضی اللہ عنہا۔'
  },
  {
    id: 'sh18',
    arabic: 'حَلِيمَة',
    urdu: 'حلیمہ',
    english: 'Halima',
    meaning: 'بردبار، تحمل مزاج، نرم دل، شفقت کرنے والی',
    category: 'sahabiyat',
    gender: 'girl',
    description: 'حضور پاک صلی اللہ علیہ وسلم کی پیاری دایہ سیدہ حلیمہ سعدیہ رضی اللہ عنہا جن کا گھرانہ برکتوں کا گہوارہ بن گیا۔'
  },

  // --- Modern Boys Names (جدید لڑکوں کے نام) ---
  {
    id: 'mb1',
    arabic: 'أَرْحَم',
    urdu: 'ارحم',
    english: 'Arham',
    meaning: 'سب سے زیادہ رحم دل، سب سے زیادہ شفیق و مہربان',
    category: 'modern_boys',
    gender: 'boy',
    description: 'آج کل کا بے حد مقبول جدید اسلامی نام جو رحمدلی اور محبت کا عکاس ہے۔'
  },
  {
    id: 'mb2',
    arabic: 'رَيَّان',
    urdu: 'ریان',
    english: 'Rayyan',
    meaning: 'سیراب، تروتازہ، جنت کا وہ دروازہ جہاں سے صرف روزہ دار داخل ہوں گے',
    category: 'modern_boys',
    gender: 'boy',
    description: 'انتہائی خوبصورت مفہوم رکھنے والا جدید اور خوبصورت نام۔'
  },
  {
    id: 'mb3',
    arabic: 'زَايَان',
    urdu: 'زایان',
    english: 'Zayan',
    meaning: 'سجانے والا، حسن بخشنے والا، خوبصورت، تروتازہ کلمہ',
    category: 'modern_boys',
    gender: 'boy',
    description: 'موجودہ دور کا ایک مقبول ترین نام جو نفاست کو ظاہر کرتا ہے۔'
  },
  {
    id: 'mb4',
    arabic: 'صَارِم',
    urdu: 'صارم',
    english: 'Sarim',
    meaning: 'بہادر، نڈر، تیز تلوار، فیصلہ کن بات کرنے والا',
    category: 'modern_boys',
    gender: 'boy',
    description: 'مضبوط عزم اور غیر متزلزل حوصلے کی عکاسی کرنے والا نام۔'
  },
  {
    id: 'mb5',
    arabic: 'عَفَّان',
    urdu: 'عفان',
    english: 'Affan',
    meaning: 'پاک دامن، برائیوں سے بچنے والا، معاف کرنے والا، پرہیزگار',
    category: 'modern_boys',
    gender: 'boy',
    description: 'حضرت عثمان بن عفان رضی اللہ عنہ کے والد گرامی کا نام، جو آج کل بہت مقبول ہے۔'
  },
  {
    id: 'mb6',
    arabic: 'حَامِد',
    urdu: 'حامد',
    english: 'Hamid',
    meaning: 'حمد کرنے والا، شکر گزار، اللہ کی تعریفیں بیان کرنے والا',
    category: 'modern_boys',
    gender: 'boy',
    description: 'ایک لازوال اسلامی کلمہ جو ہمیشہ سے مقبول اور باعثِ برکت ہے۔'
  },
  {
    id: 'mb7',
    arabic: 'شَاهْ زَین',
    urdu: 'شاہ زین',
    english: 'Shahzain',
    meaning: 'خوبصورت بادشاہ، سجاوٹ کرنے والا مایہ ناز شہزادہ',
    category: 'modern_boys',
    gender: 'boy',
    description: 'ایک خوبصورت باوقار نام جو وقار اور شاہانہ جمال کا اظہار کرتا ہے۔'
  },
  {
    id: 'mb8',
    arabic: 'أَذْهَان',
    urdu: 'اذہان',
    english: 'Azhan',
    meaning: 'ذہین، غیر معمولی عقل و فہم والے لوگ، بصیرت رکھنے والے',
    category: 'modern_boys',
    gender: 'boy',
    description: 'عقل و دانش کی طرف اشارہ کرنے والا ایک نیا خوبصورت نام۔'
  },
  {
    id: 'mb9',
    arabic: 'أَزْلَان',
    urdu: 'ازلان',
    english: 'Azlan',
    meaning: 'شیر، نڈر، بہادر، جرات مند اور طاقتور شخص',
    category: 'modern_boys',
    gender: 'boy',
    description: 'جدید دور کا ایک بہت ہی پُرکشش نام جو بہادری کی علامت مانا جاتا ہے۔'
  },
  {
    id: 'mb10',
    arabic: 'شَازِل',
    urdu: 'شازل',
    english: 'Shazil',
    meaning: 'خوشبو دار، نایاب، تروتازہ، چمکدار چہرہ',
    category: 'modern_boys',
    gender: 'boy',
    description: 'شیریں تلفظ والا نام جو نفاست پسندوں کے ہاں مقبول ہے۔'
  },
  {
    id: 'mb11',
    arabic: 'رُوحَان',
    urdu: 'روہان',
    english: 'Rohaan',
    meaning: 'پاکیزہ دل، مہربان روح، روحانیت سے معمور، خوشی دینے والا',
    category: 'modern_boys',
    gender: 'boy',
    description: 'ایک خوبصورت اور نرم تلفظ والا جدید اسلامی نام۔'
  },
  {
    id: 'mb12',
    arabic: 'عَبْدُ الرَّحْمَن',
    urdu: 'عبد الرحمن',
    english: 'Abdur Rahman',
    meaning: 'نہایت رحم فرمانے والے اللہ کا بندہ، رحمن کا غلام',
    category: 'modern_boys',
    gender: 'boy',
    description: 'رسول اللہ صلی اللہ علیہ وسلم کے فرمان کے مطابق اللہ تعالیٰ کو سب سے زیادہ پسندیدہ ناموں میں سے ایک۔'
  },
  {
    id: 'mb13',
    arabic: 'عَبْدُ الله',
    urdu: 'عبد اللہ',
    english: 'Abdullah',
    meaning: 'اللہ کا بندہ، رب کا خاص فرمانبردار غلام',
    category: 'modern_boys',
    gender: 'boy',
    description: 'حضور پاک صلی اللہ علیہ وسلم کے والد محترم کا اسمِ مبارک، اور اللہ کے نزدیک سب سے محبوب نام۔'
  },
  {
    id: 'mb14',
    arabic: 'سُبْحَان',
    urdu: 'سبحان',
    english: 'Subhan',
    meaning: 'پاک و صاف، اللہ کی حمد و تسبیح بیان کرنے والا، عظمت والا',
    category: 'modern_boys',
    gender: 'boy',
    description: 'ایک خوبصورت پاکیزہ مفہوم والا معتبر اور جدید نام۔'
  },
  {
    id: 'mb15',
    arabic: 'عَرِیش',
    urdu: 'عریش',
    english: 'Areesh',
    meaning: 'سایہ دار جگہ، شامیانہ، اونچا مکان، معزز بستی',
    category: 'modern_boys',
    gender: 'boy',
    description: 'بولنے میں نہایت مدھر اور معنی میں نہایت دلنشین نام۔'
  },

  // --- Modern Girls Names (جدید لڑکیوں کے نام) ---
  {
    id: 'mg1',
    arabic: 'عَایْرَہ',
    urdu: 'عائرہ',
    english: 'Ayra',
    meaning: 'عزت دار، دلوں کو جیتنے والی، معزز، بصیرت رکھنے والی اور دور اندیش',
    category: 'modern_girls',
    gender: 'girl',
    description: 'آج کل کی بچیوں کے لیے سب سے زیادہ پسند کیا جانے والا دلکش جدید نام۔'
  },
  {
    id: 'mg2',
    arabic: 'حُورَین',
    urdu: 'حورین',
    english: 'Hoorain',
    meaning: 'سیاہ چشم خوبصورت حوریں، جنت کی خوبصورت ترین خواتین',
    category: 'modern_girls',
    gender: 'girl',
    description: 'نفاست اور خوبصورتی کی بے حد پیاری علامت، نہایت مقبول نام۔'
  },
  {
    id: 'mg3',
    arabic: 'مِینْہَا',
    urdu: 'منہا',
    english: 'Minha',
    meaning: 'اللہ کا تحفہ، رب کریم کا خوبصورت تحفہ، انعام و اکرام',
    category: 'modern_girls',
    gender: 'girl',
    description: 'ایک انتہائی معنی خیز اور خوبصورت نام جو رحمتِ الٰہی کا اظہار کرتا ہے۔'
  },
  {
    id: 'mg4',
    arabic: 'مَلَائِکَہ',
    urdu: 'ملائکہ',
    english: 'Malaika',
    meaning: 'فرشتے، پاکیزہ مخلوق، معصوم اور بے ضرر صفت والی',
    category: 'modern_girls',
    gender: 'girl',
    description: 'پاکیزگی اور معصومیت کا عکاس ایک انتہائی شیریں اور معزز نام۔'
  },
  {
    id: 'mg5',
    arabic: 'عَنَايَہ',
    urdu: 'عنایہ',
    english: 'Anaya',
    meaning: 'اللہ کی پناہ، رب کی خاص التفات اور عنایت، دیکھ بھال کرنے والی',
    category: 'modern_girls',
    gender: 'girl',
    description: 'ایک بہت ہی مقبول جدید اسلامی نام جس میں عاجزی اور برکت پائی جاتی ہے۔'
  },
  {
    id: 'mg6',
    arabic: 'أَمَارَہ',
    urdu: 'امارہ',
    english: 'Amara',
    meaning: 'پائیدار، ہمیشہ رہنے والی، ابدی حسن و نیکی کی حامل',
    category: 'modern_girls',
    gender: 'girl',
    description: 'جدید اور بولنے میں بے حد آسان و دلفریب کلمہ۔'
  },
  {
    id: 'mg7',
    arabic: 'اِیزَل',
    urdu: 'ایزل',
    english: 'Eshal',
    meaning: 'جنت کے پھول کا نام، بے پناہ خوشبو بکھیرنے والا شگوفہ',
    category: 'modern_girls',
    gender: 'girl',
    description: 'خوشبودار، ترو تازہ اور جنت کی فضاؤں کی یاد دلانے والا عمدہ نام۔'
  },
  {
    id: 'mg8',
    arabic: 'زُویا',
    urdu: 'زویا',
    english: 'Zoya',
    meaning: 'محبت کرنے والی، زندگی سے بھرپور، چاہنے والی، پناہ دینے والی',
    category: 'modern_girls',
    gender: 'girl',
    description: 'ایک دلفریب آواز اور معتدل نام جو آج کل بے حد معروف ہے۔'
  },
  {
    id: 'mg9',
    arabic: 'مِرْہَا',
    urdu: 'مرہا',
    english: 'Mirha',
    meaning: 'اللہ کی روشنی، چمکدار تارا، شادمان و مسرور چہرہ',
    category: 'modern_girls',
    gender: 'girl',
    description: 'نئے اسلامی ناموں میں بے حد پُرکشش اور بابرکت نام۔'
  },
  {
    id: 'mg10',
    arabic: 'حَرِیم',
    urdu: 'حریم',
    english: 'Hareem',
    meaning: 'محترم جگہ، بیت اللہ کی دیواریں، عزت و حرمت والی خاتون',
    category: 'modern_girls',
    gender: 'girl',
    description: 'وقار، پاکیزگی اور عزت و احترام کی عکاسی کرنے والا شاہانہ نام۔'
  },
  {
    id: 'mg11',
    arabic: 'ہَانِیَہ',
    urdu: 'ہانیہ',
    english: 'Haniya',
    meaning: 'خوش و خرم زندگی گزارنے والی، مسرور، ہنستی مسکراتی',
    category: 'modern_girls',
    gender: 'girl',
    description: 'خوشی اور مسرت کا دلفریب پیغام دینے والا ایک لافانی اور مدھر نام۔'
  },
  {
    id: 'mg12',
    arabic: 'عِرَم',
    urdu: 'ارم',
    english: 'Erum',
    meaning: 'جنت کا باغ، بہشت، سرسبز و شاداب وادی',
    category: 'modern_girls',
    gender: 'girl',
    description: 'موسیقی کی طرح شیریں اور پاکیزہ تاثر دینے والا سدا بہار نام۔'
  },
  {
    id: 'mg13',
    arabic: 'عَبِیرَہ',
    urdu: 'عبیرہ',
    english: 'Abeera',
    meaning: 'عطر کی خوشبو، کیسر و زعفران کا مرکب، انتہائی مہکنے والی',
    category: 'modern_girls',
    gender: 'girl',
    description: 'خوشبو بکھیرنے والی شخصیت کے اظہار کا بہترین انتخاب۔'
  },
  {
    id: 'mg14',
    arabic: 'آیَات',
    urdu: 'آیات',
    english: 'Ayat',
    meaning: 'اللہ کی نشانیاں، قرآن مجید کے پاکیزہ جملے، معجزات',
    category: 'modern_girls',
    gender: 'girl',
    description: 'ایک انتہائی معتبر اور بابرکت قرآنی نام۔'
  },
  {
    id: 'mg15',
    arabic: 'جَنَّت',
    urdu: 'جنت',
    english: 'Jannat',
    meaning: 'بہشت، خوبصورت باغ، پرامن اور شاداب ترین جگہ',
    category: 'modern_girls',
    gender: 'girl',
    description: 'امن و آشتی اور رب العزت کی نعمتوں کے اظہار کے لیے بے حد محبوب نام۔'
  }
];
