const fs = require('fs');
const path = require('path');

const targetFilePath = path.join(__dirname, 'src', 'data', 'gameQuestions.ts');
let code = fs.readFileSync(targetFilePath, 'utf8');

const parsedQuestions = JSON.parse(fs.readFileSync(path.join(__dirname, 'parsed_nahw.json'), 'utf8'));

// Format questions as clean TS code
const formattedQuestions = JSON.stringify(parsedQuestions, null, 2);

// We want to replace the whole BASE_NAHW_QUESTIONS array block.
const startKey = 'const BASE_NAHW_QUESTIONS = [';
const endKey = 'const BASE_SARF_QUESTIONS = [';

const startIdx = code.indexOf(startKey);
const endIdx = code.indexOf(endKey);

if (startIdx === -1 || endIdx === -1) {
  console.error('Could not find BASE_NAHW_QUESTIONS or BASE_SARF_QUESTIONS in code!');
  process.exit(1);
}

const arrayCodeBlock = code.substring(startIdx, endIdx);
const lastClosingBracketIdx = arrayCodeBlock.lastIndexOf('];');

if (lastClosingBracketIdx === -1) {
  console.error('Could not find closing bracket ]; of BASE_NAHW_QUESTIONS');
  process.exit(1);
}

const replacement = `const BASE_NAHW_QUESTIONS = ${formattedQuestions};\n\n`;

const before = code.substring(0, startIdx);
const after = code.substring(startIdx + lastClosingBracketIdx + 2); // 2 is length of ];

fs.writeFileSync(targetFilePath, before + replacement + after, 'utf8');
console.log('Successfully injected 200 Nahw questions into src/data/gameQuestions.ts!');
