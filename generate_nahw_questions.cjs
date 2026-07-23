const fs = require('fs');
const path = require('path');

const rawPath = path.join(__dirname, 'raw_questions.txt');
const raw = fs.readFileSync(rawPath, 'utf8');

// Split into blocks.
const blocks = raw.split(/\n(?=\d+\.)/);

console.log(`Found ${blocks.length} raw blocks.`);

const parsedQuestions = [];

function shuffleArray(opts, correctIndex) {
  const correctValue = opts[correctIndex];
  // Shuffle options
  const shuffled = [...opts];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  // Find new correct index
  const newCorrectIndex = shuffled.indexOf(correctValue);
  return {
    opts: shuffled,
    ans: newCorrectIndex
  };
}

for (let i = 0; i < blocks.length; i++) {
  const block = blocks[i].trim();
  if (!block) continue;
  
  const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
  const qLine = lines[0];
  const qText = qLine.replace(/^\d+\.\s*/, '').trim();
  
  const opts = [];
  let correctIdx = -1;
  
  // Find option lines starting with · or A), B), C), D)
  const optLines = lines.slice(1).filter(l => l.startsWith('·') || l.match(/^[A-D]\)/));
  
  for (let j = 0; j < optLines.length; j++) {
    const oLine = optLines[j];
    const cleanOpt = oLine.replace(/^·\s*[A-D]\)\s*/, '').replace(/^[A-D]\)\s*/, '').trim();
    const isCorrect = cleanOpt.includes('✓');
    const optVal = cleanOpt.replace('✓', '').trim();
    
    opts.push(optVal);
    if (isCorrect) {
      correctIdx = j;
    }
  }
  
  if (correctIdx === -1) {
    console.error(`ERROR: No correct option found for Question #${i+1}: "${qText}"`);
    console.error(`Lines:`, optLines);
    process.exit(1);
  }
  
  if (opts.length !== 4) {
    console.error(`ERROR: Question #${i+1} "${qText}" has ${opts.length} options instead of 4.`);
    console.error(`Lines:`, optLines);
    process.exit(1);
  }
  
  // Shuffle options
  const shuffled = shuffleArray(opts, correctIdx);
  const correctText = shuffled.opts[shuffled.ans];
  const exp = `درست جواب ہے: "${correctText}"۔`;

  parsedQuestions.push({
    q: qText,
    opts: shuffled.opts,
    ans: shuffled.ans,
    exp: exp
  });
}

console.log(`Successfully parsed ${parsedQuestions.length} questions.`);

fs.writeFileSync(path.join(__dirname, 'parsed_nahw.json'), JSON.stringify(parsedQuestions, null, 2), 'utf8');
console.log('Saved parsed_nahw.json');
