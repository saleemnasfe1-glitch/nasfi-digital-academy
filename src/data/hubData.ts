// Authentic static data for the Educational & Islamic Hub

export interface CountingItem {
  id: number;
  urduDigit: string;
  enName: string;
  urName: string;
}

export interface QuranMessage {
  id: number;
  surah: string;
  verseNo: string;
  arabic: string;
  urdu: string;
  tafseer: string;
}

export interface IslamicEvent {
  day: string;
  event: string;
  virtue: string;
}

export interface HijriMonth {
  name: string;
  engEquivalent: string;
  events: IslamicEvent[];
}

export interface Personality {
  id: string;
  name: string;
  title: string;
  era: string;
  bio: string;
  contribution: string;
}

export interface KidsStory {
  id: string;
  title: string;
  content: string;
  moral: string;
}

export interface KidsDua {
  id: string;
  title: string;
  arabic: string;
  translation: string;
  benefit: string;
}

export interface CardTemplate {
  id: string;
  type: 'verse' | 'hadith';
  text: string;
  translation: string;
  reference: string;
}

// 1. Urdu & English 1 to 100 Counting List
export const countingList: CountingItem[] = [
  { id: 1, urduDigit: "۱", enName: "One", urName: "ایک (Ek)" },
  { id: 2, urduDigit: "۲", enName: "Two", urName: "دو (Do)" },
  { id: 3, urduDigit: "۳", enName: "Three", urName: "تین (Teen)" },
  { id: 4, urduDigit: "۴", enName: "Four", urName: "چار (Char)" },
  { id: 5, urduDigit: "۵", enName: "Five", urName: "پانچ (Paanch)" },
  { id: 6, urduDigit: "۶", enName: "Six", urName: "چھ (Che)" },
  { id: 7, urduDigit: "۷", enName: "Seven", urName: "سات (Saat)" },
  { id: 8, urduDigit: "۸", enName: "Eight", urName: "آٹھ (Aath)" },
  { id: 9, urduDigit: "۹", enName: "Nine", urName: "نو (Nau)" },
  { id: 10, urduDigit: "۱۰", enName: "Ten", urName: "دس (Das)" },
  { id: 11, urduDigit: "۱۱", enName: "Eleven", urName: "گیارہ (Gyarah)" },
  { id: 12, urduDigit: "۱۲", enName: "Twelve", urName: "بارہ (Barah)" },
  { id: 13, urduDigit: "۱۳", enName: "Thirteen", urName: "تیرہ (Teerah)" },
  { id: 14, urduDigit: "۱۴", enName: "Fourteen", urName: "چودہ (Chaudah)" },
  { id: 15, urduDigit: "۱۵", enName: "Fifteen", urName: "پندرہ (Pandrah)" },
  { id: 16, urduDigit: "۱۶", enName: "Sixteen", urName: "सोलہ (Solah)" },
  { id: 17, urduDigit: "۱۷", enName: "Seventeen", urName: "سترہ (Satrah)" },
  { id: 18, urduDigit: "۱۸", enName: "Eighteen", urName: "اٹھارہ (Atharah)" },
  { id: 19, urduDigit: "۱۹", enName: "Nineteen", urName: "انیس (Unnees)" },
  { id: 20, urduDigit: "۲۰", enName: "Twenty", urName: "بیس (Bees)" },
  { id: 21, urduDigit: "۲۱", enName: "Twenty-One", urName: "اکیس (Ikkees)" },
  { id: 22, urduDigit: "۲۲", enName: "Twenty-Two", urName: "بائیس (Baees)" },
  { id: 23, urduDigit: "۲۳", enName: "Twenty-Three", urName: "تیئس (Teis)" },
  { id: 24, urduDigit: "۲۴", enName: "Twenty-Four", urName: "چوبیس (Choubees)" },
  { id: 25, urduDigit: "۲۵", enName: "Twenty-Five", urName: "پچیس (Pachees)" },
  { id: 26, urduDigit: "۲۶", enName: "Twenty-Six", urName: "چھبیس (Chabbees)" },
  { id: 27, urduDigit: "۲۷", enName: "Twenty-Seven", urName: "ستائیس (Sattaees)" },
  { id: 28, urduDigit: "۲۸", enName: "Twenty-Eight", urName: "اٹھائیس (Atthaees)" },
  { id: 29, urduDigit: "۲۹", enName: "Twenty-Nine", urName: "انتیس (Untees)" },
  { id: 30, urduDigit: "۳۰", enName: "Thirty", urName: "تیس (Tees)" },
  { id: 31, urduDigit: "۳۱", enName: "Thirty-One", urName: "اکتیس (Iktees)" },
  { id: 32, urduDigit: "۳۲", enName: "Thirty-Two", urName: "بتیس (Battees)" },
  { id: 33, urduDigit: "۳۳", enName: "Thirty-Three", urName: "تینتیس (Teintees)" },
  { id: 34, urduDigit: "۳۴", enName: "Thirty-Four", urName: "چونتیس (Chountees)" },
  { id: 35, urduDigit: "۳۵", enName: "Thirty-Five", urName: "پینتیس (Paintees)" },
  { id: 36, urduDigit: "۳۶", enName: "Thirty-Six", urName: "چھتیس (Chattees)" },
  { id: 37, urduDigit: "۳۷", enName: "Thirty-Seven", urName: "سینتیس (Saintees)" },
  { id: 38, urduDigit: "۳۸", enName: "Thirty-Eight", urName: "اڑتیس (Adtees)" },
  { id: 39, urduDigit: "۳۹", enName: "Thirty-Nine", urName: "انچالیس (Unchalees)" },
  { id: 40, urduDigit: "۴۰", enName: "Forty", urName: "چالیس (Chalees)" },
  { id: 41, urduDigit: "۴۱", enName: "Forty-One", urName: "اکتالیس (Iktalees)" },
  { id: 42, urduDigit: "۴۲", enName: "Forty-Two", urName: "بیا لیس (Byalees)" },
  { id: 43, urduDigit: "۴۳", enName: "Forty-Three", urName: "تینتالیس (Teintalees)" },
  { id: 44, urduDigit: "۴۴", enName: "Forty-Four", urName: "چوالیس (Chowalees)" },
  { id: 45, urduDigit: "۴۵", enName: "Forty-Five", urName: "پینتالیس (Paintalees)" },
  { id: 46, urduDigit: "۴۶", enName: "Forty-Six", urName: "چھیالیس (Chhyalees)" },
  { id: 47, urduDigit: "۴۷", enName: "Forty-Seven", urName: "سینتالیس (Saintalees)" },
  { id: 48, urduDigit: "۴۸", enName: "Forty-Eight", urName: "اڑتالیس (Adtalees)" },
  { id: 49, urduDigit: "۴۹", enName: "Forty-Nine", urName: "انچاس (Unchas)" },
  { id: 50, urduDigit: "۵۰", enName: "Fifty", urName: "پچاس (Pachas)" },
  { id: 51, urduDigit: "۵۱", enName: "Fifty-One", urName: "اکاون (Ikawan)" },
  { id: 52, urduDigit: "۵۲", enName: "Fifty-Two", urName: "باون (Bawan)" },
  { id: 53, urduDigit: "۵۳", enName: "Fifty-Three", urName: "ترپن (Tirpan)" },
  { id: 54, urduDigit: "۵۴", enName: "Fifty-Four", urName: "چون (Chawan)" },
  { id: 55, urduDigit: "۵۵", enName: "Fifty-Five", urName: "پچپن (Pachpan)" },
  { id: 56, urduDigit: "۵۶", enName: "Fifty-Six", urName: "چھپن (Chappan)" },
  { id: 57, urduDigit: "۵۷", enName: "Fifty-Seven", urName: "ستاون (Satawan)" },
  { id: 58, urduDigit: "۵۸", enName: "Fifty-Eight", urName: "اٹھاون (Athawan)" },
  { id: 59, urduDigit: "۵۹", enName: "Fifty-Nine", urName: "انسٹھ (Unsath)" },
  { id: 60, urduDigit: "۶۰", enName: "Sixty", urName: "ساٹھ (Saath)" },
  { id: 61, urduDigit: "۶۱", enName: "Sixty-One", urName: "اکسٹھ (Iksath)" },
  { id: 62, urduDigit: "۶۲", enName: "Sixty-Two", urName: "بیاسٹھ (Byasath)" },
  { id: 63, urduDigit: "۶۳", enName: "Sixty-Three", urName: "تریسٹھ (Tirsath)" },
  { id: 64, urduDigit: "۶۴", enName: "Sixty-Four", urName: "چونسٹھ (Chounsath)" },
  { id: 65, urduDigit: "۶۵", enName: "Sixty-Five", urName: "پینسٹھ (Painsath)" },
  { id: 66, urduDigit: "۶۶", enName: "Sixty-Six", urName: "چھیاسٹھ (Chhyasath)" },
  { id: 67, urduDigit: "۶۷", enName: "Sixty-Seven", urName: "ستاسٹھ (Satasath)" },
  { id: 68, urduDigit: "۶۸", enName: "Sixty-Eight", urName: "اٹھاسٹھ (Athasath)" },
  { id: 69, urduDigit: "۶۹", enName: "Sixty-Nine", urName: "انتر (Unhattar)" },
  { id: 70, urduDigit: "۷۰", enName: "Seventy", urName: "ستر (Sattar)" },
  { id: 71, urduDigit: "۷۱", enName: "Seventy-One", urName: "اکہتر (Ikhattar)" },
  { id: 72, urduDigit: "۷۲", enName: "Seventy-Two", urName: "بہتر (Bahattar)" },
  { id: 73, urduDigit: "۷۳", enName: "Seventy-Three", urName: "تہتر (Tihattar)" },
  { id: 74, urduDigit: "۷۴", enName: "Seventy-Four", urName: "چوہتر (Chauhattar)" },
  { id: 75, urduDigit: "۷۵", enName: "Seventy-Five", urName: "پچہتر (Pachhattar)" },
  { id: 76, urduDigit: "۷۶", enName: "Seventy-Six", urName: "چھیہتر (Chhihattar)" },
  { id: 77, urduDigit: "۷۷", enName: "Seventy-Seven", urName: "ستتر (Satattar)" },
  { id: 78, urduDigit: "۷۸", enName: "Seventy-Eight", urName: "اٹھہتر (Athhattar)" },
  { id: 79, urduDigit: "۷۹", enName: "Seventy-Nine", urName: "اناسی (Unasi)" },
  { id: 80, urduDigit: "۸۰", enName: "Eighty", urName: "اسی (Assi)" },
  { id: 81, urduDigit: "۸۱", enName: "Eighty-One", urName: "اکیاسی (Ikyasi)" },
  { id: 82, urduDigit: "۸۲", enName: "Eighty-Two", urName: "بیاسی (Byasi)" },
  { id: 83, urduDigit: "۸۳", enName: "Eighty-Three", urName: "تراسی (Tirasi)" },
  { id: 84, urduDigit: "۸۴", enName: "Eighty-Four", urName: "چوراسی (Chaurasi)" },
  { id: 85, urduDigit: "۸۵", enName: "Eighty-Five", urName: "پچاسی (Pachasi)" },
  { id: 86, urduDigit: "۸۶", enName: "Eighty-Six", urName: "چھیاسی (Chhyasi)" },
  { id: 87, urduDigit: "۸۷", enName: "Eighty-Seven", urName: "ستاسی (Satasi)" },
  { id: 88, urduDigit: "۸۸", enName: "Eighty-Eight", urName: "اٹھاسی (Athasi)" },
  { id: 89, urduDigit: "۸۹", enName: "Eighty-Nine", urName: "نواسی (Nawasi)" },
  { id: 90, urduDigit: "۹۰", enName: "Ninety", urName: "نوے (Naway)" },
  { id: 91, urduDigit: "۹۱", enName: "Ninety-One", urName: "اکیانوے (Ikyanway)" },
  { id: 92, urduDigit: "۹۲", enName: "Ninety-Two", urName: "بیانوے (Byanway)" },
  { id: 93, urduDigit: "۹۳", enName: "Ninety-Three", urName: "تریانوے (Tiryanway)" },
  { id: 94, urduDigit: "۹۴", enName: "Ninety-Four", urName: "چورانوے (Chauranway)" },
  { id: 95, urduDigit: "۹۵", enName: "Ninety-Five", urName: "پچانوے (Pachanway)" },
  { id: 96, urduDigit: "۹۶", enName: "Ninety-Six", urName: "چھیانوے (Chhyanway)" },
  { id: 97, urduDigit: "۹۷", enName: "Ninety-Seven", urName: "ستانوے (Satanway)" },
  { id: 98, urduDigit: "۹۸", enName: "Ninety-Eight", urName: "اٹھانوے (Athanway)" },
  { id: 99, urduDigit: "۹۹", enName: "Ninety-Nine", urName: "نناوے (Ninnanway)" },
  { id: 100, urduDigit: "۱۰۰", enName: "One Hundred", urName: "سو (Sau)" }
];

// 2. 20 Preloaded Quranic Verses of the Day (آج کا قرآنی پیغام)
export const quranicMessageList: QuranMessage[] = [
  {
    id: 1,
    surah: "البقرۃ",
    verseNo: "153",
    arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    urdu: "اے ایمان والو! صبر اور نماز کے ذریعے مدد چاہو، بے شک اللہ صبر کرنے والوں کے ساتھ ہے۔",
    tafseer: "اس آیت میں اللہ تعالیٰ مومنین کو مشکلات اور آزمائشوں میں کامیابی کا راستہ سکھا رہے ہیں، جو کہ صبر اور نماز ہے۔"
  },
  {
    id: 2,
    surah: "البقرۃ",
    verseNo: "186",
    arabic: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
    urdu: "اور اے محبوب! جب میرے بندے آپ سے میرے بارے میں پوچھیں تو میں بہت قریب ہوں، میں پکارنے والے کی دعا قبول کرتا ہوں۔",
    tafseer: "اللہ تعالیٰ اپنے بندوں سے بے انتہا محبت کرتا ہے اور ہر وقت ان کی التجائیں اور فریادیں سننے کے لیے تیار رہتا ہے۔"
  },
  {
    id: 3,
    surah: "آل عمران",
    verseNo: "103",
    arabic: "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا",
    urdu: "اور تم سب مل کر اللہ کی رسی (قرآن و اسلام) کو مضبوطی سے تھام لو اور تفرقہ میں نہ پڑو۔",
    tafseer: "امتِ مسلمہ کو باہمی اتحاد، بھائی چارے اور اتفاق کی تاکید کی گئی ہے تاکہ زوال سے بچا جا سکے۔"
  },
  {
    id: 4,
    surah: "آل عمران",
    verseNo: "159",
    arabic: "فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّه- يُحِبُّ الْمُتَوَكِّلِينَ",
    urdu: "پھر جب آپ (کسی کام کا) عزم کر لیں تو اللہ پر بھروسہ کریں، بے شک اللہ توکل کرنے والوں سے محبت کرتا ہے۔",
    tafseer: "عزم اور محنت کے بعد نتیجہ اللہ تعالیٰ پر چھوڑ دینا ہی توکل ہے جو دلی سکون کا باعث بنتا ہے۔"
  },
  {
    id: 5,
    surah: "النساء",
    verseNo: "86",
    arabic: "وَإِذَا حُيِّيتُم بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا",
    urdu: "اور جب تمہیں کوئی سلام پیش کرے تو تم اس سے بہتر سلام پیش کرو یا اسی کو لوٹا دو۔",
    tafseer: "معاشرتی اخلاقیات اور آپس میں پیار و محبت بڑھانے کے لیے سلام کے آداب سکھائے گئے ہیں۔"
  },
  {
    id: 6,
    surah: "النساء",
    verseNo: "135",
    arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ",
    urdu: "اے ایمان والو! تم انصاف پر مضبوطی سے قائم رہنے والے اور اللہ کے لیے گواہی دینے والے بن جاؤ۔",
    tafseer: "انصاف کی اہمیت واضح کی گئی ہے، خواہ گواہی اپنے والدین یا قریبی رشتہ داروں کے خلاف ہی کیوں نہ ہو۔"
  },
  {
    id: 7,
    surah: "المائدہ",
    verseNo: "2",
    arabic: "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ",
    urdu: "اور نیکی اور پرہیزگاری کے کاموں پر ایک دوسرے کی مدد کرو، اور گناہ اور زیادتی کے کاموں میں مدد نہ کرو۔",
    tafseer: "معاشرتی فلاح کا بنیادی اصول پیش کیا گیا ہے جس میں نیکی کے فروغ اور برائی کے خاتمے کی تاکید ہے۔"
  },
  {
    id: 8,
    surah: "الانعام",
    verseNo: "162",
    arabic: "قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ",
    urdu: "آپ فرما دیجیے کہ بے شک میری نماز، میری قربانی، میرا جینا اور میرا مرنا سب اللہ رب العالمین کے لیے ہے۔",
    tafseer: "مومن کی پوری زندگی کا واحد مقصد صرف اور صرف اللہ کی رضا اور بندگی ہونی چاہیے۔"
  },
  {
    id: 9,
    surah: "الاعراف",
    verseNo: "199",
    arabic: "خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ",
    urdu: "آپ درگزر کرنا اختیار کریں، نیکی کا حکم دیں اور جاہلوں سے منہ پھیر لیں۔",
    tafseer: "دعوتِ دین اور معاشرتی اصلاح کے لیے عفو و درگزر، اچھے انداز اور حکمت عملی کی تعلیم دی گئی ہے۔"
  },
  {
    id: 10,
    surah: "الانفال",
    verseNo: "2",
    arabic: "إِنَّمَا الْمُؤْمِنُونَ الَّذِينَ إِذَا ذُكِرَ اللَّهُ وَجِلَتْ قُلُوبُهُمْ",
    urdu: "کامل مومن تو وہی ہیں کہ جب اللہ کا ذکر کیا جائے تو ان کے دل ڈر جاتے ہیں اور جب ان پر آیتیں تلاوت کی جائیں تو ان کا ایمان بڑھ جاتا ہے۔",
    tafseer: "مومنین کی دلی کیفیت اور ذکر الہی کے ان پر پڑنے والے ایمانی اثرات کا ذکر ہے۔"
  },
  {
    id: 11,
    surah: "التوبہ",
    verseNo: "119",
    arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ",
    urdu: "اے ایمان والو! اللہ سے ڈرو اور سچے لوگوں کے ساتھ رہو۔",
    tafseer: "تقویٰ حاصل کرنے کا بہترین ذریعہ سچے اور نیک لوگوں کی صحبت اختیار کرنا ہے۔"
  },
  {
    id: 12,
    surah: "یونس",
    verseNo: "57",
    arabic: "يَا أَيُّهَا النَّاسُ قَدْ جَاءَتْكُم مَّوْعِظَةٌ مِّن رَّبِّكُمْ وَشِفَاءٌ لِّمَا فِي الصُّدُورِ",
    urdu: "اے لوگو! تمہارے پاس تمہارے رب کی طرف سے نصیحت آئی ہے اور وہ دلوں کے امراض کے لیے شفا ہے۔",
    tafseer: "قرآن مجید کو تمام انسانیت کے لیے نصیحت، دلی امراض کے لیے شفا اور باعثِ رحمت قرار دیا گیا ہے۔"
  },
  {
    id: 13,
    surah: "ھود",
    verseNo: "115",
    arabic: "وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ",
    urdu: "اور صبر کیجیے، بے شک اللہ نیکی کرنے والوں کا اجر ضائع نہیں فرماتا۔",
    tafseer: "نیک اعمال اور استقامت پر صبر کرنے والوں کے لیے عظیم بشارت کا تذکرہ ہے۔"
  },
  {
    id: 14,
    surah: "الرعد",
    verseNo: "28",
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    urdu: "خبردار! اللہ کے ذکر ہی سے دلوں کو اطمینان اور سکون حاصل ہوتا ہے۔",
    tafseer: "دنیاوی پریشانیوں اور دلی بے چینی کا واحد پائیدار حل اللہ تعالیٰ کی یاد اور ذکر ہے۔"
  },
  {
    id: 15,
    surah: "الاسراء",
    verseNo: "23",
    arabic: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا",
    urdu: "اور آپ کے رب نے فیصلہ فرما دیا ہے کہ تم اس کے سوا کسی کی عبادت نہ کرو اور ماں باپ کے ساتھ بھلائی کرو۔",
    tafseer: "عبادتِ الٰہی کے فوراً بعد والدین کی اطاعت اور ان کے ساتھ حسنِ سلوک کو لازم قرار دیا گیا ہے۔"
  },
  {
    id: 16,
    surah: "الاسراء",
    verseNo: "82",
    arabic: "وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ",
    urdu: "اور ہم قرآن میں وہ چیز نازل فرماتے ہیں جو ایمان والوں کے لیے سراسر شفا اور رحمت ہے۔",
    tafseer: "قرآن پاک ظاہری اور باطنی دونوں طرح کی بیماریوں سے نجات کا باعث ہے۔"
  },
  {
    id: 17,
    surah: "الکہف",
    verseNo: "110",
    arabic: "فَمَن كَانَ يَرْجُو لِقَاءَ رَبِّهِ فَلْيَعْمَلْ عَمَلًا صَالِحًا",
    urdu: "تو جو کوئی اپنے رب سے ملاقات کی امید رکھتا ہے اسے چاہیے کہ وہ نیک عمل کرے۔",
    tafseer: "اللہ سے ملاقات کا شوق رکھنے والوں کے لیے ہدایت ہے کہ وہ نیک کام کریں اور شرک سے بچیں۔"
  },
  {
    id: 18,
    surah: "مریم",
    verseNo: "96",
    arabic: "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ سَيَجْعَلُ لَهُمُ الرَّحْمَٰنُ وُدًّا",
    urdu: "بے شک جو لوگ ایمان لائے اور انہوں نے نیک کام کیے، عنقریب رحمان ان کے لیے (لوگوں کے دلوں میں) محبت پیدا کر دے گا۔",
    tafseer: "نیک بندوں کی مقبولیت اور ان کی پیار و محبت کو اللہ معاشرے میں پھیلا دیتا ہے۔"
  },
  {
    id: 19,
    surah: "طٰہٰ",
    verseNo: "114",
    arabic: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    urdu: "اور آپ دعا کیجیے کہ اے میرے رب! میرے علم میں اضافہ فرما۔",
    tafseer: "طالب علموں اور اساتذہ کے لیے علم نافع حاصل کرنے کی بہترین قرآنی دعا ہے۔"
  },
  {
    id: 20,
    surah: "الانبیاء",
    verseNo: "107",
    arabic: "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ",
    urdu: "اور ہم نے آپ کو نہیں بھیجا مگر تمام جہانوں کے لیے رحمت بنا کر۔",
    tafseer: "حضور نبی کریم صلی اللہ علیہ وسلم کی ذاتِ اقدس تمام مخلوقات کے لیے باعثِ رحمت و عافیت ہے۔"
  }
];

// 3. Hijri Calendar & Key Blessed Days
export const hijriMonths: HijriMonth[] = [
  {
    name: "محرم الحرام",
    engEquivalent: "Muharram",
    events: [
      { day: "1 محرم", event: "یومِ فاروق اعظم رضی اللہ عنہ / آغاز سالِ ہجری", virtue: "سال کا پہلا مہینہ اور حرمت والے مہینوں میں سے ہے۔" },
      { day: "10 محرم", event: "یومِ عاشورہ / شہادتِ امام حسین رضی اللہ عنہ", virtue: "اس دن کا روزہ گذشتہ سال کے گناہوں کا کفارہ بنتا ہے۔ سخاوت و بھلائی کی تاکید ہے۔" }
    ]
  },
  {
    name: "صفر المظفر",
    engEquivalent: "Safar",
    events: [
      { day: "آخری بدھ", event: "صحتِ رسول صلی اللہ علیہ وسلم کی یاد", virtue: "آخری بدھ کو صدقہ و خیرات اور استغفار کی فضیلت بتائی جاتی ہے۔" }
    ]
  },
  {
    name: "ربیع الاول",
    engEquivalent: "Rabi-ul-Awwal",
    events: [
      { day: "12 ربیع الاول", event: "میلاد النبی صلی اللہ علیہ وسلم (ولادتِ مبارکہ)", virtue: "کثرت سے درود شریف پڑھنا، سیرتِ طیبہ کے جلسے کرنا اور خوشی کا اظہار کرنا مسنون ہے۔" }
    ]
  },
  {
    name: "ربیع الثانی",
    engEquivalent: "Rabi-us-Sani",
    events: [
      { day: "11 ربیع الثانی", event: "گیارہویں شریف / وصالِ غوث اعظم رحمۃ اللہ علیہ", virtue: "اولیاء کرام کے تذکرے سے رحمت کا نزول ہوتا ہے۔ ایصالِ ثواب کرنا مستحسن ہے۔" }
    ]
  },
  {
    name: "جمادی الاول",
    engEquivalent: "Jumada-ul-Awwal",
    events: [
      { day: "عام ایام", event: "تعلیمی و دعوتی سرگرمیاں", virtue: "علمِ دین حاصل کرنا اور علمِ نافع پھیلانا افضل ترین عبادت ہے۔" }
    ]
  },
  {
    name: "جمادی الثانی",
    engEquivalent: "Jumada-us-Sani",
    events: [
      { day: "22 جمادی الثانی", event: "یومِ وصالِ سیدنا صدیق اکبر رضی اللہ عنہ", virtue: "سیدنا صدیق اکبر کے نقشِ قدم پر چلتے ہوئے صدق و صفا اختیار کرنے کی تلقین۔" }
    ]
  },
  {
    name: "رجب المرجب",
    engEquivalent: "Rajab",
    events: [
      { day: "27 رجب", event: "شبِ معراج النبی صلی اللہ علیہ وسلم", virtue: "اس رات عبادات کرنا، تسبیحات اور کثرت سے نوافل پڑھنا باعثِ برکت ہے۔" }
    ]
  },
  {
    name: "شعبان المعظم",
    engEquivalent: "Shaban",
    events: [
      { day: "15 شعبان", event: "شبِ برات (مبارک رات)", virtue: "نزولِ رحمت اور گناہوں کی معافی کی رات۔ دن کا روزہ اور رات کا قیام افضل ہے۔" }
    ]
  },
  {
    name: "رمضان المبارک",
    engEquivalent: "Ramadan",
    events: [
      { day: "پورے 30 دن", event: "نزولِ قرآن / روزے / تراویح", virtue: "ہر نیکی کا اجر 70 گنا بڑھا دیا جاتا ہے۔ جہنم سے آزادی اور جنت کے دروازے کھلتے ہیں۔" },
      { day: "آخری عشرہ", event: "شبِ قدر / اعتکاف", virtue: "ہزار مہینوں سے افضل ترین رات (شبِ قدر) تلاش کرنا اور اعتکاف کرنا سنتِ مؤکدہ ہے۔" }
    ]
  },
  {
    name: "شوال المکرم",
    engEquivalent: "Shawwal",
    events: [
      { day: "1 شوال", event: "عید الفطر (میٹھی عید)", virtue: "رمضان کے روزوں کا انعام۔ فطرانہ ادا کرنا اور عید کی خوشیاں منانا مسنون ہے۔" },
      { day: "6 شوال", event: "شوال کے 6 مستحب روزے", virtue: "پورے سال کے روزوں کا ثواب حاصل کرنے کا موقع ملتا ہے۔" }
    ]
  },
  {
    name: "ذی القعدہ",
    engEquivalent: "Zil-Qadah",
    events: [
      { day: "حرمت کا مہینہ", event: "حج کی تیاریاں", virtue: "حرمت والے چار مہینوں میں سے ایک ہے۔ گناہوں سے بچنا اور توبہ استغفار لازمی ہے۔" }
    ]
  },
  {
    name: "ذی الحجہ",
    engEquivalent: "Zil-Hajj",
    events: [
      { day: "1 تا 10 ذی الحجہ", event: "عشرہ ذی الحجہ / قربانی و ایامِ تشریق", virtue: "پہلے 10 دنوں کی عبادت دنیا کی افضل ترین عبادات ہے۔ عرفہ کا روزہ گناہوں کا کفارہ ہے۔" },
      { day: "10 ذی الحجہ", event: "عید الاضحیٰ (قربانی کا دن)", virtue: "سنتِ ابراہیمی پر عمل کرتے ہوئے حلال جانور کی قربانی کرنا واجب ہے۔" }
    ]
  }
];

// 4. Authenticated Islamic Personalities
export const personalitiesList: Personality[] = [
  {
    id: "p1",
    name: "سیدنا ابوبکر صدیق رضی اللہ عنہ",
    title: "خلیفہ اول، صدیقِ اکبر",
    era: "پیدائش: 573ء، وفات: 634ء",
    bio: "آپ حضور صلی اللہ علیہ وسلم کے سب سے پہلے رفیقِ سفر، یارِ غار اور مردوں میں سب سے پہلے ایمان لانے والے عظیم صحابی ہیں۔ آپ کا ایمان کائنات کے تمام مومنین کے ایمان سے بھاری ہے۔",
    contribution: "آپ نے خلافتِ راشدہ کے پہلے خلیفہ کی حیثیت سے اسلام کی بنیادوں کو مضبوط کیا، فتنہ ارتداد کا خاتمہ کیا، اور قرآن مجید کو ایک جگہ جمع کرنے کا تاریخی حکم دیا۔"
  },
  {
    id: "p2",
    name: "سیدنا عمر فاروق رضی اللہ عنہ",
    title: "خلیفہ دوم، فاروقِ اعظم",
    era: "پیدائش: 586ء، وفات: 644ء",
    bio: "آپ کے قبولِ اسلام سے مکہ مکرمہ میں مسلمانوں کو تقویت ملی۔ آپ اپنے عدل و انصاف، شجاعت اور دور اندیشی کی وجہ سے تاریخِ عالم کے بے مثال حکمران مانے جاتے ہیں۔",
    contribution: "آپ کے دورِ خلافت میں اسلامی سلطنت مصر، شام اور ایران تک پھیلی۔ ہجری کیلنڈر کا آغاز، باقاعدہ بیت المال، پولیس، عدالتیں اور فوجی چھاؤنیاں قائم کیں۔"
  },
  {
    id: "p3",
    name: "امام محمد بن اسماعیل بخاریؒ",
    title: "امیر المؤمنین فی الحدیث",
    era: "پیدائش: 194ھ، وفات: 256ھ",
    bio: "آپ دنیائے اسلام کے سب سے بڑے محدث اور صحیح بخاری کے مؤلف ہیں۔ آپ کا حافظہ بلا کا تھا، لاکھوں احادیث یاد تھیں، اور ہر حدیث لکھنے سے قبل باقاعدہ غسل کر کے دو رکعت نفل ادا فرماتے۔",
    contribution: "آپ کی تصنیف کردہ کتاب 'صحیح البخاری' کو کتاب اللہ کے بعد کائنات کی سب سے مستند ترین کتاب مانا جاتا ہے، جو حدیث کا سب سے معتبر مجموعہ ہے۔"
  },
  {
    id: "p4",
    name: "امام ابو حامد الغزالیؒ",
    title: "حجت الاسلام",
    era: "پیدائش: 450ھ، وفات: 505ھ",
    bio: "آپ عظیم مسلم مفکر، فقیہ، اور صوفی بزرگ تھے۔ آپ نے اس دور کے فکری فتنوں اور فلسفہ یونان کا علمی رد کیا اور تصوف کو شریعت کے مطابق ڈھال کر پیش کیا۔",
    contribution: "آپ کی مشہور کتاب 'احیاء علوم الدین' اخلاقیات، روحانیت اور شریعت کا انسائیکلوپیڈیا مانی جاتی ہے۔ اس کے علاوہ 'کیمیائے سعادت' بھی آپ کی مایہ ناز تصنیف ہے۔"
  },
  {
    id: "p5",
    name: "حضرت غوث اعظم شیخ عبدالقادر جیلانیؒ",
    title: "محی الدین، غوث الثقلین",
    era: "پیدائش: 470ھ، وفات: 561ھ",
    bio: "آپ بغداد مقدس کے عظیم فقیہ، مصلح اور سلسلہ قادریہ کے بانی صوفی بزرگ ہیں۔ آپ کے مواعظ حسنہ سن کر ہزاروں غیر مسلم ایمان لائے اور لاکھوں گناہ گاروں نے سچی توبہ کی۔",
    contribution: "آپ نے فکری جمود کو توڑنے اور مسلمانوں کی اخلاقی اصلاح کے لیے بے پناہ تصنیف و تالیف کیں۔ آپ کی کتاب 'فتوح الغیب' اور 'غنیۃ الطالبین' تصوف کا نچوڑ ہیں۔"
  }
];

// 5. Children's Corner Stories (بچوں کا کونہ)
export const kidsStories: KidsStory[] = [
  {
    id: "s1",
    title: "سچ کی برکت (The Blessing of Truth)",
    content: "حضرت عبدالقادر جیلانی بچپن میں علم حاصل کرنے کے لیے بغداد جا رہے تھے۔ روانگی سے پہلے ان کی والدہ نے ان کے کرتے کے نیچے چالیس اشرفیاں سی دیں اور نصیحت کی کہ 'بیٹا! حالات جیسے بھی ہوں، ہمیشہ سچ بولنا'۔ راستے میں ڈاکوؤں نے ان کا قافلہ لوٹ لیا۔ ایک ڈاکو نے آپ سے پوچھا: 'لڑکے! تمہارے پاس کچھ ہے؟' آپ نے جواب دیا: 'ہاں! میرے پاس چالیس اشرفیاں ہیں جو میری امی نے کرتے میں سی رکھی ہیں'۔ ڈاکو حیران رہ گیا اور انہیں اپنے سردار کے پاس لے گیا۔ سردار نے پوچھا: 'تم نے سچ کیوں بولا؟' آپ نے فرمایا: 'میری ماں نے مجھے ہمیشہ سچ بولنے کا وعدہ لیا تھا، میں گناہ کر کے ماں کا وعدہ نہیں توڑ سکتا تھا'۔ یہ سن کر ڈاکوؤں کا سردار رو پڑا اور توبہ کر لی۔",
    moral: "سچ بولنے سے ہر مشکل دور ہوتی ہے اور اللہ سچے لوگوں کی غیبی مدد فرماتا ہے۔"
  },
  {
    id: "s2",
    title: "چیونٹی اور کبوتر (The Ant and the Dove)",
    content: "ایک دفعہ کا ذکر ہے کہ ایک ننھی چیونٹی ندی کے کنارے پانی پیتے ہوئے پاؤں پھسلنے سے ندی میں گر گئی۔ وہ ڈوب رہی تھی اور مدد کے لیے پکار رہی تھی۔ پاس ہی درخت کی ٹہنی پر بیٹھے ایک پیارے کبوتر نے اسے دیکھا۔ کبوتر نے جلدی سے ایک پتہ توڑ کر پانی میں گرا دیا۔ چیونٹی پتے پر چڑھ گئی اور اس کی جان بچ گئی۔ کچھ دنوں بعد ایک شکاری جنگل میں آیا اور اس نے کبوتر پر غلیل تان لی۔ چیونٹی نے یہ دیکھا تو وہ دوڑتی ہوئی گئی اور شکاری کے پاؤں پر زور سے کاٹ لیا۔ شکاری کا نشانہ چوک گیا اور کبوتر اڑ کر دور چلا گیا۔ کبوتر نے چیونٹی کا شکریہ ادا کیا۔",
    moral: "احسان کا بدلہ احسان ہوتا ہے۔ نیکی کبھی ضائع نہیں جاتی۔"
  },
  {
    id: "s3",
    title: "ایمانداری کا انعام (The Reward of Honesty)",
    content: "ایک لکڑہارا جنگل میں لکڑیاں کاٹ رہا تھا کہ اچانک اس کی کلہاڑی پاس بہتی ہوئی گہری ندی میں گر گئی۔ وہ غریب لکڑہارا ندی کے کنارے بیٹھ کر رونے لگا۔ اتنے میں ایک فرشتہ نمودار ہوا اور اس نے رونے کی وجہ پوچھی۔ پھر فرشتے نے ندی میں غوطہ لگایا اور ایک سونے کی چمکتی ہوئی کلہاڑی لایا۔ لکڑہارے نے کہا: 'نہیں! یہ میری کلہاڑی نہیں ہے'۔ فرشتے نے دوبارہ غوطہ لگایا اور چاندی کی کلہاڑی لایا۔ لکڑہارے نے پھر انکار کر دیا۔ تیسری بار فرشتے نے لوہے کی پرانی کلہاڑی نکالی تو لکڑہارا خوشی سے اچھل پڑا اور کہا: 'ہاں! یہی میری سچی کلہاڑی ہے'۔ فرشتے نے اس کی ایمانداری سے خوش ہو کر سونے اور چاندی کی کلہاڑی بھی اسے تحفے میں دے دی۔",
    moral: "ایمانداری بہترین حکمت عملی ہے، اور اللہ ایمانداروں کو زیادہ عطا کرتا ہے۔"
  }
];

// 6. Kids Supplications (بچوں کی پیاری دعائیں)
export const kidsDuas: KidsDua[] = [
  {
    id: "d1",
    title: "سونے سے پہلے کی دعا (Dua Before Sleeping)",
    arabic: "اَللّٰهُمَّ بِاسْمِکَ اَمُوْتُ وَ اَحْیٰی",
    translation: "اے اللہ! میں تیرے ہی نام کے ساتھ مرتا ہوں (سوتا ہوں) اور جیتا ہوں (جاگتا ہوں)۔",
    benefit: "اس دعا کو پڑھ کر سونے سے رات بھر اللہ کی حفاظت رہتی ہے اور برے خوابوں سے بچاؤ ہوتا ہے۔"
  },
  {
    id: "d2",
    title: "صبح جاگنے کی دعا (Dua After Waking Up)",
    arabic: "اَلْحَمْدُ لِلّٰہِ الَّذِیْ اَحْیَانَا بَعْدَ مَا اَمَاتَنَا وَ اِلَیْہِ النُّشُوْرُ",
    translation: "تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں مارنے (سلانے) کے بعد زندہ کیا (جگایا) اور اسی کی طرف لوٹنا ہے۔",
    benefit: "صبح اٹھ کر اللہ کا شکر ادا کرنے سے پورا دن مبارک گزرتا ہے اور رزق میں برکت ہوتی ہے۔"
  },
  {
    id: "d3",
    title: "کھانا شروع کرنے کی دعا (Dua Before Eating)",
    arabic: "بِسْمِ اللّٰہِ وَعَلٰی بَرَکَۃِ اللّٰہِ",
    translation: "اللہ کے نام کے ساتھ اور اللہ کی برکت پر (میں کھانا شروع کرتا ہوں)۔",
    benefit: "کھانے پر برکت نازل ہوتی ہے اور شیطان اس کھانے میں شریک نہیں ہو سکتا۔"
  },
  {
    id: "d4",
    title: "علم میں اضافے کی دعا (Dua for Knowledge)",
    arabic: "رَّبِّ زِدْنِي عِلْمًا",
    translation: "اے میرے پروردگار! میرے علم میں اضافہ فرما۔",
    benefit: "پڑھائی شروع کرنے سے پہلے پڑھنے سے سبق جلدی یاد ہوتا ہے اور امتحان میں کامیابی ملتی ہے۔"
  }
];

// 7. Beautiful Preloaded Verse/Hadith Cards
export const preloadedCards: CardTemplate[] = [
  {
    id: "v1",
    type: "verse",
    text: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    translation: "بے شک تنگی کے ساتھ آسانی ہے۔",
    reference: "سورة الشرح - آيت 6"
  },
  {
    id: "v2",
    type: "verse",
    text: "وَقُولُوا لِلنَّاسِ حُسْنًا",
    translation: "اور لوگوں سے اچھی بات کہو۔",
    reference: "سورة البقرة - آيت 83"
  },
  {
    id: "h1",
    type: "hadith",
    text: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
    translation: "اعمال کا دارومدار نیتوں پر ہے۔",
    reference: "صحيح البخاري - حدیث 1"
  },
  {
    id: "h2",
    type: "hadith",
    text: "مَنْ لَا يَرْحَمْ لَا يُرْحَمْ",
    translation: "جو رحم نہیں کرتا، اس پر رحم نہیں کیا جاتا۔",
    reference: "صحيح مسلم - حدیث 6022"
  },
  {
    id: "h3",
    type: "hadith",
    text: "الدِّينُ النَّصِيحَةُ",
    translation: "دین تو سراسر خیرخواہی کا نام ہے۔",
    reference: "صحيح مسلم - حدیث 55"
  }
];
