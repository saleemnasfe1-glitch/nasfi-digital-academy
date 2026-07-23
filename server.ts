import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateWithFallback(prompt: string, temperature = 0.25) {
  const models = ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-3.5-flash'];
  let lastError: any = null;
  for (const model of models) {
    try {
      console.log(`Attempting generation with model: ${model}`);
      const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
        config: {
          temperature: temperature,
        }
      });
      if (response && response.text) {
        return response.text;
      }
    } catch (err: any) {
      console.warn(`Model ${model} failed with error:`, err.message || err);
      lastError = err;
    }
  }
  throw lastError || new Error('All Gemini models failed to generate content.');
}

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  app.post('/api/dictionary', async (req, res) => {
    try {
      const { query, mode } = req.body;
      if (!query) {
        return res.status(400).json({ error: 'Query is required' });
      }

      let prompt = '';
      if (mode === 'dictionary') {
        prompt = `You are a helpful Arabic and Urdu dictionary expert. The user has searched for the word "${query}". 
Provide a JSON response with the following exact keys for the dictionary meaning:
{
  "word": "The exact word in script",
  "meaning": "Comprehensive meaning in Urdu",
  "maddah": "The root word (Maddah) separated by spaces if Arabic, or its origin context",
  "origin": "عربی or اردو or فارسی etc",
  "pronunciation": "English transliteration"
}
Only output valid JSON, absolutely no markdown formatting or backticks around it. Just return the JSON object directly.`;
      } else if (mode === 'poetry') {
        prompt = `You are an expert of Urdu poetry. The user has searched for the word or poet "${query}".
Provide a JSON response containing an array of famous poetic verses containing this word or by this poet.
Return exactly this JSON format:
[
  {
    "word": "The main keyword context",
    "poet": "Name of the poet (e.g. علامہ اقبال)",
    "verse1": "First line of the verse",
    "verse2": "Second line of the verse"
  }
]
Provide up to 4 good verses. Only output valid JSON, absolutely no markdown formatting or backticks around it. Just return the JSON array directly.`;
      } else {
         return res.status(400).json({ error: 'Invalid mode' });
      }

      const text = await generateWithFallback(prompt, 0.2);
      // Clean potential markdown blocks
      const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanedText);

      res.json(parsed);
    } catch (err: any) {
      console.error('Gemini error:', err);
      res.status(500).json({ error: 'Failed to fetch from dictionary API' });
    }
  });

  app.post('/api/resolve-arabic', async (req, res) => {
    try {
      const { ibarat, mode } = req.body;
      if (!ibarat) {
        return res.status(400).json({ error: 'Arabic text is required' });
      }

      let prompt = '';
      if (mode === 'resolve') {
        prompt = `You are a warm, expert Arabic syntax (Nahu) and reading coach for Urdu-speaking Islamic Madrasa students who have difficulty or anxiety reading unvocalized Arabic texts.
The student needs to parse and understand this Arabic text: "${ibarat}".
Analyze the syntax (Tarkeeb-e-Nahwi / ترکیب نحوی) and provide a JSON response. The response must be valid JSON with the exact keys described below. Use Urdu language for explanations.
Response Schema keys:
{
  "ibarat": "The input Arabic text properly vocalized with full I'rab (Tashkeel / زیر زبر کے ساتھ)",
  "translation": "Sincere, idiomatic Urdu translation of the text",
  "syntaxAnalysis": [
    {
      "element": "Arabic word or phrase",
      "syntacticRole": "نحوی کردار (e.g., فاعل, مفعول بہ, مضاف الیہ, مبتدا, خبر, حال, صلہ)",
      "irabStatus": "اعراب کی حالت اور وجہ (e.g., منصوب بالفتحة کیونکہ یہ مفعول بہ ہے)"
    }
  ],
  "finalComposition": "Detailed summary of the entire sentence composition (e.g., جملہ فعلیہ خبریہ معطوفہ...)",
  "vocalizationTips": "Helpful tricks, cues, or pronunciation/I'rab patterns that make reading this specific sentence easy for the student (عبارت پڑھنے میں معاون اور آسان تجاویز)"
}
Only output valid JSON. Absolutely no markdown formatting or backticks around it. Just return the JSON object directly.`;
      } else if (mode === 'wordByWord') {
        prompt = `You are an expert Arabic word morphologist (Sarf / صرف) and dictionary tutor for Urdu-speaking students.
The student wants a detailed word-by-word breakdown (کلمہ بہ کلمہ تجزیہ) of this Arabic text: "${ibarat}".
Provide a JSON response. The response must be valid JSON with the exact keys described below. Use Urdu language for explanations.
Response Schema keys:
{
  "words": [
    {
      "arabic": "The individual Arabic word (unmodified)",
      "type": "اسم or فعل or حرف",
      "maddah": "Root letters (مادہ) e.g. ك - ت - ب, or 'حرفِ غیر مشتق' for particles",
      "bab": "Sarf Bab name if it is a verb (e.g. باب نصر, باب افعال) or 'غیر لاگو' if not a verb",
      "urduMeaning": "Accurate Urdu meaning/translation of this single word in the context of the sentence",
      "explanation": "Short grammatical or morphological detail explaining its form, weight, pronoun, or state (صرفی و نحوی پہلو)"
    }
  ]
}
Only output valid JSON. Absolutely no markdown formatting or backticks around it. Just return the JSON object directly.`;
      } else if (mode === 'translate') {
        prompt = `You are an expert Arabic-to-Urdu translation specialist who teaches Madrasa students how to translate classical Arabic texts beautifully and idiomatically (با محاورہ ترجمہ).
The student is trying to translate this Arabic text: "${ibarat}".
Provide a JSON response. The response must be valid JSON with the exact keys described below. Use Urdu language for explanations.
Response Schema keys:
{
  "urduTranslation": "The ultimate, elegant, flowing literary Urdu translation (با محاورہ اور مستند اردو ترجمہ)",
  "grammaticalTricks": [
    "A practical rule or trick for translating this type of sentence structure (مثال کے طور پر: جب جملہ اسمیہ ہو تو پہلے مبتدا کا ترجمہ کریں پھر خبر کا...)",
    "Another smart rule/trick explaining pronoun linkages, sentence order, or idioms in this specific phrase"
  ],
  "commonPitfalls": "Detail any common, direct-literal translation mistakes students make in this sentence pattern and how they can easily avoid them (ترجمہ کرتے ہوئے طلبہ کی عام غلطیاں اور ان کا حل)"
}
Only output valid JSON. Absolutely no markdown formatting or backticks around it. Just return the JSON object directly.`;
      } else {
        return res.status(400).json({ error: 'Invalid mode' });
      }

      const text = await generateWithFallback(prompt, 0.25);
      const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanedText);
      res.json(parsed);
    } catch (err: any) {
      console.error('Gemini error resolving Arabic:', err);
      res.status(500).json({ error: 'عربی عبارت کو حل کرنے میں اے آئی سروس ناکام رہی۔ براہ کرم دوبارہ کوشش کریں!' });
    }
  });

  app.post('/api/suggest-names', async (req, res) => {
    try {
      const { prompt: userPrompt } = req.body;
      if (!userPrompt) {
        return res.status(400).json({ error: 'Prompt is required' });
      }

      const prompt = `You are a helpful, warm Islamic naming consultant for parents or teachers.
The user is looking for beautiful Islamic names matching this preference: "${userPrompt}".
Provide exactly 4 to 6 beautiful names that match their criteria. The response must be valid JSON with the exact keys described below. Use Urdu language for meanings and reference notes.

Response Schema keys:
{
  "names": [
    {
      "arabic": "The name written in Arabic with full vocalization/Tashkeel (زیر، زبر، پیش کے ساتھ)",
      "urdu": "The name in Urdu text",
      "english": "English transliteration of the name",
      "meaning": "Exquisite, authentic meaning of the name in Urdu language",
      "gender": "boy or girl",
      "reference": "Brief historical significance (e.g., 'صحابہ کرام کے مبارک نام', 'قرآنی خوبصورت کلمہ', 'جدید دلفریب نام') in Urdu"
    }
  ]
}
Only output valid JSON. Absolutely no markdown formatting or backticks around it. Just return the JSON object directly.`;

      const text = await generateWithFallback(prompt, 0.3);
      const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanedText);
      res.json(parsed);
    } catch (err: any) {
      console.error('Gemini error suggesting names:', err);
      res.status(500).json({ error: 'نام تجویز کرنے میں اے آئی سروس ناکام رہی۔ براہ کرم دوبارہ کوشش کریں!' });
    }
  });

  app.post('/api/analyze-urdu-root', async (req, res) => {
    try {
      const { word } = req.body;
      if (!word) {
        return res.status(400).json({ error: 'Word is required' });
      }

      const prompt = `You are an expert of Urdu philology, morphology (Sarf / صرف), and literature.
Analyze the Urdu word "${word}" and provide a beautiful, detailed analysis of its root letters (Maddah / مادہ).
Provide a JSON response with the following exact keys. Use Urdu language for explanations and meanings:
{
  "word": "${word}",
  "root": "The root letters (مادہ) separated by spaces, e.g. 'ع ش ق' or 'ح ب ب'",
  "origin": "Linguistic origin, e.g. 'عربی الاصل' or 'فارسی الاصل' or 'سنسکرت الاصل' or 'ترکی الاصل'",
  "meaning": "Clear, eloquent meaning of the word/root in Urdu",
  "derivedWords": "List of other common Urdu words derived from this same root, separated by commas",
  "explanation": "Brief beautiful explanation of how this root changes form or its significance in Urdu grammar",
  "poetry": {
    "poet": "Famous poet (e.g. علامہ اقبال or میر تقی میر or مرزا غالب)",
    "verse1": "First line of a famous verse containing this word or root",
    "verse2": "Second line of that famous verse"
  }
}
Only output valid JSON. Absolutely no markdown formatting, no backticks, and no wrapper around it. Just return the JSON object directly.`;

      const text = await generateWithFallback(prompt, 0.25);
      const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanedText);
      res.json(parsed);
    } catch (err: any) {
      console.error('Gemini error analyzing Urdu root:', err);
      res.status(500).json({ error: 'مادہ کا تجزیہ کرنے میں اے آئی سروس ناکام رہی۔ براہ کرم دوبارہ کوشش کریں!' });
    }
  });

  app.post('/api/academic-helper', async (req, res) => {
    try {
      const { mode, subject, className, topic, questionType, count, duration, word } = req.body;
      if (!mode || (mode !== 'dictionary' && (!subject || !className || !topic))) {
        return res.status(400).json({ error: 'Required fields are missing' });
      }

      let prompt = '';
      if (mode === 'dictionary') {
        prompt = `You are an expert Quranic lexicographer, Arabic linguist, and Quranic scholar.
Analyze the Quranic Arabic word: "${word}"

The response must be a JSON object matching this exact schema:
{
  "word": "${word}",
  "rootLetters": "The Arabic root letters (مادہ) of the word separated by spaces, e.g. ع ل م",
  "urduMeaning": "A clear, concise, and highly accurate Urdu translation/meaning of the word",
  "englishMeaning": "A clear, concise, and highly accurate English translation/meaning of the word",
  "grammarScale": "The grammatical category, scale, or word form (e.g. فعل مضارع، اسم فاعل، جمع مذکر سالم)",
  "surahOccurrence": "Give exactly 1 authentic reference of where this word or its derivative appears in the Quran, e.g. سورہ البقرہ، آیت 12"
}
Only output valid JSON. Absolutely no markdown formatting, no backticks, and no text wrappers. Return the JSON object directly.`;
      } else if (mode === 'paper') {
        prompt = `You are an expert exam paper developer for schools, colleges, and madrasahs (مدارس دینیہ) in Pakistan.
Generate a high-quality, professional exam test paper in clear, beautiful Urdu (and Arabic if Islamic Studies or Quranic Arabic subject) for the following:
Class Level: ${className}
Subject: ${subject}
Topic/Chapter: ${topic}
Question Type: ${questionType || 'all'}
Number of questions: ${count || 5}

The response must be a JSON object matching this exact schema:
{
  "title": "A beautiful Urdu title for the test paper, e.g. 'ماہانہ امتحانی پرچہ: مضمون اسلامیات'",
  "className": "${className}",
  "subject": "${subject}",
  "topic": "${topic}",
  "totalMarks": ${Number(count) * 2 || 10},
  "timeAllowed": "30 منٹ",
  "instructions": "تمام سوالات کے جوابات صاف اور واضح تحریر کریں۔",
  "questions": [
    {
      "id": "q-1",
      "type": "mcq", // or "short" or "long" or "blank"
      "text": "The text of the question in beautiful Urdu script",
      "options": ["Option A", "Option B", "Option C", "Option D"], // Provide exactly 4 options only if type is mcq, otherwise leave empty or omit
      "marks": 2
    }
  ]
}
Make sure all questions are highly standard, educationally challenging, and aligned with standard curriculum for ${className} in ${subject}.
Only output valid JSON. Absolutely no markdown formatting, no backticks (e.g. \`\`\`json), and no text wrappers. Return the JSON object directly.`;
      } else if (mode === 'lesson-plan') {
        prompt = `You are an expert curriculum planner and teacher mentor for schools, colleges, and Islamic madrasahs.
Generate a highly detailed and practical Lesson Plan (لیسن پلان / تدریسی خاکہ) in Urdu to assist teachers in delivering an outstanding lecture on this topic.
Class Level: ${className}
Subject: ${subject}
Topic: ${topic}
Duration: ${duration || '40 منٹ'}

The response must be a JSON object matching this exact schema:
{
  "topic": "${topic}",
  "subject": "${subject}",
  "className": "${className}",
  "objectives": [
    "Sincere and clear objective 1 in Urdu (e.g. طلبہ فعل اور اس کے استعمال کو جملوں میں سمجھ سکیں گے۔)",
    "Sincere and clear objective 2 in Urdu"
  ],
  "materials": [
    "Required material 1 in Urdu (e.g. بورڈ، مارکر، فلیش کارڈز)",
    "Required material 2 in Urdu"
  ],
  "phases": [
    {
      "name": "Phase 1: تمہید اور سابقہ معلومات کا جائزہ (Introduction & Ice Breaking)",
      "duration": "5 منٹ",
      "activities": "Detailed explanation of what the teacher should ask, say, or do to engage students first. Write in clear Urdu."
    },
    {
      "name": "Phase 2: پیشکش و وضاحت (Main Presentation of Concepts)",
      "duration": "20 منٹ",
      "activities": "Excellent and comprehensive explanation of how to teach this topic step by step, with examples. Written in clear Urdu."
    },
    {
      "name": "Phase 3: اعادہ و تفہیمی سرگرمی (Quick Class Activity & Practice)",
      "duration": "10 منٹ",
      "activities": "A simple practical activity or interactive questions to evaluate understanding. Written in clear Urdu."
    },
    {
      "name": "Phase 4: جائزہ اور گھر کا کام (Assessment & Homework Assignment)",
      "duration": "5 منٹ",
      "activities": "Homework task or creative assignment related to the lesson. Written in clear Urdu."
    }
  ],
  "teacherTips": [
    "Practical teacher's tip 1 in Urdu regarding class management or focus",
    "Practical teacher's tip 2 in Urdu"
  ]
}
Only output valid JSON. Absolutely no markdown formatting, no backticks, and no text wrappers. Return the JSON object directly.`;
      } else if (mode === 'study-guide') {
        prompt = `You are an expert academic tutor and educator specializing in simplified learning for school, college, and madrasah students.
Create a highly engaging and complete Study Guide (سیکھنے کی گائیڈ / خلاصہ) in Urdu to help students easily understand, memorize, and master this topic.
Class Level: ${className}
Subject: ${subject}
Topic: ${topic}

The response must be a JSON object matching this exact schema:
{
  "topic": "${topic}",
  "subject": "${subject}",
  "className": "${className}",
  "summaryPoints": [
    "An insightful, simplified key fact 1 in beautiful Urdu (e.g. غزوہ احد ہجرت کے تیسرے سال پیش آیا جس کا مقصد مکہ کے مشرکین کا مدینہ پر حملہ روکنا تھا۔)",
    "An insightful, simplified key fact 2 in Urdu",
    "An insightful, simplified key fact 3 in Urdu",
    "An insightful, simplified key fact 4 in Urdu"
  ],
  "qaPairs": [
    {
      "question": "An important, frequently asked exam question about this topic in Urdu",
      "answer": "A clear, beautifully structured, and highly accurate model answer in Urdu"
    },
    {
      "question": "Another important exam question in Urdu",
      "answer": "Clear and comprehensive model answer in Urdu"
    },
    {
      "question": "A third important exam question in Urdu",
      "answer": "Clear and comprehensive model answer in Urdu"
    }
  ],
  "flashcards": [
    {
      "term": "An important key term, keyword, or character name (e.g. جبل رماۃ)",
      "definition": "A 1-sentence definition or significance in Urdu (e.g. احد کا وہ پہاڑ جہاں رسول اللہ نے تیر اندازوں کو کھڑا کیا تھا۔)"
    },
    {
      "term": "Another key term (e.g. غزوہ)",
      "definition": "A 1-sentence explanation in Urdu"
    },
    {
      "term": "A third key term",
      "definition": "A 1-sentence explanation in Urdu"
    }
  ]
}
Only output valid JSON. Absolutely no markdown formatting, no backticks, and no text wrappers. Return the JSON object directly.`;
      } else {
        return res.status(400).json({ error: 'Invalid mode' });
      }

      const text = await generateWithFallback(prompt, 0.3);
      const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanedText);
      res.json(parsed);
    } catch (err: any) {
      console.error('Academic helper API failed:', err);
      res.status(500).json({ error: 'تدریسی مددگار اے آئی سروس عارضی طور پر مصروف ہے۔ براہ کرم دوبارہ کوشش کریں!' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Support Express v4 vs v5 API changes
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
