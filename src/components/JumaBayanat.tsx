import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { GiftDonation } from "./GiftDonation";
import { JumaBayan } from "../types";
import {
  ArrowDownToLine,
  Share2,
  FileText,
  Image as ImageIcon,
  Calendar,
  Filter,
  BookOpen
} from "lucide-react";
import { motion } from "motion/react";
import { AdBlock } from "./AdBlock";

export const JumaBayanat: React.FC = () => {
  const { bayanat: appBayanat, clickAudio, chimeAudio } = useApp();
  const [selectedSect, setSelectedSect] = useState<string>("all");
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedBayan, setSelectedBayan] = useState<any | null>(null);

  // Initial set of 6-7 static, high-quality sample data entries for Friday sermons
  const staticBayanat: JumaBayan[] = [
    {
      id: "static-bayan-1",
      title: "سیرت النبیﷺ کی روشنی میں مثالی اخلاق اور بلند کردار",
      category: "سیرت النبی",
      sect: "متفرق",
      month: "ربیع الاول",
      type: "text",
      date: "2026-07-17",
      author: "قاری محمد سلیم نسفی",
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
      id: "static-bayan-2",
      title: "قرآن پاک کی تلاوت کے آداب اور تجوید و ترتیل کی اہمیت",
      category: "قرآنی تعلیمات",
      sect: "متفرق",
      month: "رمضان المبارک",
      type: "text",
      date: "2026-07-10",
      author: "قاری محمد سلیم نسفی",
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
      id: "static-bayan-3",
      title: "حقوق العباد اور معاشرتی ذمہ داریاں",
      category: "حقوق العباد",
      sect: "متفرق",
      month: "شوال المکرم",
      type: "text",
      date: "2026-07-03",
      author: "قاری محمد سلیم نسفی",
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
      id: "static-bayan-4",
      title: "خوفِ خدا اور آخرت کی فکر: مومن کی اصل کامیابی",
      category: "اصلاحِ معاشرہ",
      sect: "متفرق",
      month: "محرم الحرام",
      type: "text",
      date: "2026-06-26",
      author: "قاری محمد سلیم نسفی",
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
      id: "static-bayan-5",
      title: "والدین کی عظمت اور ان کی خدمت کے فضائل",
      category: "حقوق العباد",
      sect: "متفرق",
      month: "جمادی الاول",
      type: "text",
      date: "2026-06-19",
      author: "قاری محمد سلیم نسفی",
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
      id: "static-bayan-6",
      title: "صدقہ و خیرات اور انفاق فی سبیل اللہ کی برکات",
      category: "اسلامی احکامات",
      sect: "متفرق",
      month: "رمضان المبارک",
      type: "text",
      date: "2026-06-12",
      author: "قاری محمد سلیم نسفی",
      text: `
        <p>مال و دولت اللہ تعالیٰ کی دی ہوئی نعمت ہے، اور اس کا صحیح استعمال یہ ہے کہ اس میں سے غریبوں، یتیموں اور مسکینوں کا حصہ نکالا جائے۔ اللہ کی راہ میں خرچ کرنے (انفاق فی سبیل اللہ) کی بہت زیادہ برکات۔</p>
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
      id: "static-bayan-7",
      title: "علمِ دین کی فضیلت اور اس کے طالبِ علم کا مقام",
      category: "فضائلِ علم",
      sect: "متفرق",
      month: "صفر المظفر",
      type: "text",
      date: "2026-06-05",
      author: "قاری محمد سلیم نسفی",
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
        <p class="mt-4">آج کے اس مادی دور میں دینِ حق کا پرچم اٹھانا اور علمِ دین سیکھنا بہت بڑی سعادت ہے۔ ہمیں اور ہماری اولاد کو اس سعادت سے فیضیاب ہونے کے لیے ہر وقت کوشاں رہنا چاہیے۔</p>
      `
    }
  ];

  // Merge appBayanat and staticBayanat safely to prevent any duplicates
  const bayanat = appBayanat && appBayanat.length > 0
    ? [...appBayanat, ...staticBayanat.filter(sb => !appBayanat.some(ab => ab.id === sb.id || ab.title === sb.title))]
    : staticBayanat;

  const filteredBayanat = bayanat.filter(bayan => {
    let matchSect = true;
    let matchMonth = true;
    let matchType = true;
    
    if (selectedSect !== "all") {
      matchSect = bayan.sect === selectedSect;
    }
    if (selectedMonth !== "all") {
      matchMonth = bayan.month === selectedMonth;
    }
    if (selectedType !== "all") {
      matchType = bayan.type === selectedType;
    }
    
    return matchSect && matchMonth && matchType;
  });

  const handleShare = async (bayan: any) => {
    clickAudio();
    if (navigator.share) {
      try {
        await navigator.share({
          title: bayan.title,
          text: `${bayan.title}\n${bayan.category}\n\n${bayan.text}\n\nRead more at NDA App!`,
          url: window.location.href,
        });
        chimeAudio();
      } catch (err) {
        console.error("Share failed", err);
      }
    } else {
      alert("Sharing is not supported on this device.");
    }
  };

  if (!bayanat || bayanat.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center text-neutral-500 font-urdu">
        <FileText size={48} className="mb-4 text-emerald-200" />
        <p>فی الحال کوئی جمعہ بیان یا مضمون دستیاب نہیں ہے۔</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl font-bold font-urdu text-neutral-800 dark:text-neutral-100">
          جمعہ بیانات اور علمی مضامین
        </h2>
        <p className="text-xs text-neutral-500 font-urdu">
          ہفتہ وار اسلامی مضامین، سیرت النبیﷺ، اور دیگر اہم بیانات یہاں ملاحظہ
          فرمائیں
        </p>
      </div>

      <div className="bg-white dark:bg-neutral-900 border border-neutral-100.dark:border-neutral-800 rounded-2xl p-4 shadow-sm mb-6 font-urdu">
        <div className="flex items-center gap-2 mb-3 px-1 border-b border-neutral-100 pb-2">
          <Filter size={16} className="text-emerald-500" />
          <span className="font-bold text-sm text-neutral-800 dark:text-neutral-200">فلٹرز (Filters)</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
             <select
               value={selectedSect}
               onChange={(e) => { clickAudio(); setSelectedSect(e.target.value); }}
               className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 p-2.5 bg-neutral-50 dark:bg-neutral-950"
             >
               <option value="all">تمام مسالک (All Sects)</option>
               <option value="اہلسنت والجماعت بریلوی">اہلسنت والجماعت بریلوی</option>
               <option value="اہل سنت والجماعت دیوبندی">اہل سنت والجماعت دیوبندی</option>
               <option value="اہل حدیث">اہل حدیث</option>
               <option value="متفرق">متفرق</option>
             </select>
          </div>
          <div>
            <select
              value={selectedMonth}
              onChange={(e) => { clickAudio(); setSelectedMonth(e.target.value); }}
              className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 p-2.5 bg-neutral-50 dark:bg-neutral-950"
            >
              <option value="all">تمام مہینے (All Months)</option>
              <option value="محرم الحرام">محرم الحرام</option>
              <option value="صفر المظفر">صفر المظفر</option>
              <option value="ربیع الاول">ربیع الاول</option>
              <option value="ربیع الثانی">ربیع الثانی</option>
              <option value="جمادی الاول">جمادی الاول</option>
              <option value="جمادی الثانی">جمادی الثانی</option>
              <option value="رجب المرجب">رجب المرجب</option>
              <option value="شعبان المعظم">شعبان المعظم</option>
              <option value="رمضان المبارک">رمضان المبارک</option>
              <option value="شوال المکرم">شوال المکرم</option>
              <option value="ذیقعدہ">ذیقعدہ</option>
              <option value="ذی الحجہ">ذی الحجہ</option>
            </select>
          </div>
          <div>
            <select
              value={selectedType}
              onChange={(e) => { clickAudio(); setSelectedType(e.target.value); }}
              className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 p-2.5 bg-neutral-50 dark:bg-neutral-950"
            >
              <option value="all">تمام اقسام (All Types)</option>
              <option value="text">ٹیکسٹ / Text</option>
              <option value="pdf">پی ڈی ایف / PDF</option>
              <option value="picture">پیکچر / Picture</option>
            </select>
          </div>
        </div>
      </div>

      {filteredBayanat.length === 0 && (
         <div className="text-center p-8 bg-neutral-50 dark:bg-neutral-900 rounded-3xl border border-dashed border-neutral-200 font-urdu text-neutral-500">
           کوئی بیان نہیں ملا۔
         </div>
      )}

      {/* Google AdSense high-engagement block for Juma Bayanat & Lectures */}
      <div className="w-full">
        <AdBlock slotId="5566778899" format="auto" responsive={true} className="shadow-sm border-emerald-500/10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBayanat.map((bayan, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={bayan.id}
            className="group rounded-3xl overflow-hidden border border-neutral-100 dark:border-neutral-850 bg-white dark:bg-neutral-900 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            {/* Image Banner */}
            <div className="h-48 relative overflow-hidden bg-emerald-50 dark:bg-neutral-800">
              {bayan.imageUrl && bayan.type === "picture" ? (
                <img
                  src={bayan.imageUrl}
                  alt={bayan.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              ) : bayan.type === "pdf" ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-rose-50 text-rose-300">
                  <BookOpen size={48} className="mb-2" />
                  <span className="text-xs font-bold font-sans tracking-widest uppercase text-rose-500">PDF FILE</span>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-emerald-200">
                  <ImageIcon size={48} />
                </div>
              )}
              {/* Category Badge */}
              <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
                <div className="bg-white/90 backdrop-blur-sm dark:bg-black/60 px-3 py-1 rounded-full border border-white/20">
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-urdu inline-block">
                    {bayan.category}
                  </span>
                </div>
                {bayan.month && (
                  <div className="bg-sky-500/90 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20 shadow-sm">
                    <span className="text-[10px] font-bold text-white font-urdu inline-block">
                      {bayan.month}
                    </span>
                  </div>
                )}
                {bayan.sect && bayan.sect !== "متفرق" && (
                  <div className="bg-amber-500/90 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20 shadow-sm">
                    <span className="text-[10px] font-bold text-white font-urdu inline-block">
                      {bayan.sect}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 font-urdu text-right flex flex-col justify-between h-[max-content] min-h-[220px]">
              <div>
                <div className="flex items-center justify-end gap-1 mb-2 text-[10px] text-neutral-400">
                  <span dir="ltr">{bayan.date}</span>
                  <Calendar size={12} className="text-neutral-300" />
                </div>
                <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100 mb-2 leading-tight">
                  {bayan.title}
                </h3>
                <div 
                  className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-3 leading-relaxed prose prose-sm dark:prose-invert max-w-none prose-p:my-0 text-right"
                  dangerouslySetInnerHTML={{ __html: bayan.text }}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 border-t border-neutral-100 dark:border-neutral-850 mt-4 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleShare(bayan)}
                    className="flex-1 p-2 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition shadow-sm font-urdu text-[10px] flex justify-center items-center gap-2"
                    title="Share"
                  >
                    <Share2 size={12} />
                    شیئر کریں
                  </button>
                  {bayan.pdfUrl && bayan.pdfUrl !== "#" && bayan.type === "pdf" && (
                    <a
                      href={bayan.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 p-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:from-sky-400 hover:to-blue-500 transition shadow-md font-urdu text-[10px] font-bold flex justify-center items-center gap-2 cursor-pointer"
                      title="Download PDF"
                    >
                      <ArrowDownToLine size={12} />
                      ڈاؤنلوڈ کریں
                    </a>
                  )}
                </div>
                {bayan.text && bayan.type === "text" && (
                  <button
                    onClick={() => { clickAudio(); setSelectedBayan(bayan); }}
                    className="w-full py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-400 hover:to-teal-400 transition shadow-md font-urdu text-[11px] font-bold flex justify-center items-center gap-2 cursor-pointer"
                  >
                    <BookOpen size={14} />
                    مکمل بیان پڑھیں
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Read Sermon Modal */}
      {selectedBayan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity font-urdu">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="bg-white dark:bg-neutral-900 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] border border-neutral-100 dark:border-neutral-800 text-right"
          >
            {/* Header */}
            <div className="p-5 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 flex flex-row-reverse items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                  {selectedBayan.category}
                </span>
                <span className="text-[10px] text-neutral-400 mr-2" dir="ltr">{selectedBayan.date}</span>
              </div>
              <button
                onClick={() => { clickAudio(); setSelectedBayan(null); }}
                className="text-neutral-400 hover:text-rose-500 hover:bg-rose-500/10 transition p-2 rounded-xl cursor-pointer"
              >
                ✕ بند کریں (Close)
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-4 leading-loose text-neutral-700 dark:text-neutral-300 select-text flex-1">
              <h2 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white leading-snug">
                {selectedBayan.title}
              </h2>
              {selectedBayan.sect && selectedBayan.sect !== "متفرق" && (
                <div className="inline-block bg-amber-500/10 text-amber-700 dark:text-amber-400 px-3 py-1 rounded-full text-xs font-bold font-urdu">
                  مسلک: {selectedBayan.sect}
                </div>
              )}
              {selectedBayan.month && (
                <div className="inline-block bg-sky-500/10 text-sky-700 dark:text-sky-400 px-3 py-1 rounded-full text-xs font-bold font-urdu mr-2">
                  مہینہ: {selectedBayan.month}
                </div>
              )}
              {selectedBayan.imageUrl && (
                <div className="my-4 rounded-xl overflow-hidden">
                  <img
                    src={selectedBayan.imageUrl}
                    alt={selectedBayan.title}
                    className="w-full max-h-64 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
              <div
                className="prose prose-emerald dark:prose-invert max-w-none text-right font-urdu text-[14px] md:text-[16px] leading-extra-loose prose-p:my-4 space-y-4"
                dangerouslySetInnerHTML={{ __html: selectedBayan.text }}
              />
            </div>

            {/* Footer */}
            <div className="p-4 bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-100 dark:border-neutral-800 flex justify-between items-center">
              <button
                onClick={() => handleShare(selectedBayan)}
                className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold transition shadow-md text-xs flex items-center gap-2 cursor-pointer"
              >
                <Share2 size={13} />
                مضمون شیئر کریں (Share Article)
              </button>
              <button
                onClick={() => { clickAudio(); setSelectedBayan(null); }}
                className="py-2.5 px-4 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition text-xs font-bold cursor-pointer"
              >
                بند کریں
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <GiftDonation />
    </div>
  );
};
