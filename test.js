const assert = require('node:assert');
const { unstyle, isStyled, searchKey } = require('./unstyle-text.js');
const cases = [
  ['𝓡𝓲𝔂𝓪', 'Riya'], ['𝗥𝗶𝘆𝗮 𝟮𝟬𝟮𝟳', 'Riya 2027'], ['𝕽𝖎𝖞𝖆', 'Riya'], ['ℋℯ𝓁𝓁ℴ', 'Hello'],
  ['ʀɪʏᴀ', 'riya'], ['Ⓡⓘⓨⓐ', 'Riya'], ['🅁🄸🅈🄰', 'RIYA'], ['🆁🅸🆈🅰', 'RIYA'], ['🅡🅘🅨🅐', 'RIYA'],
  ['ｗｉｄｅ', 'wide'], ['ᵗⁱⁿʸ', 'tiny'], ['s̶a̶l̶e̶', 'sale'], ['u̲n̲d̲e̲r̲', 'under'],
  ['h\u0301\u0302\u0303\u0310i\u0317\u0318\u0319', 'hi'],
  // Real spelling must survive.
  ['café', 'café'], ['cafe\u0301', 'café'], ['Việt Nam', 'Việt Nam'], ['नमस्ते', 'नमस्ते'], ['বাংলা', 'বাংলা'], ['தமிழ்', 'தமிழ்'], ['한국어', '한국어'], ['Привет', 'Привет'], ['hi 🎉', 'hi 🎉']
];
for (const [a, b] of cases) assert.strictEqual(unstyle(a), b.normalize('NFKC'), a);
assert.strictEqual(isStyled('𝓡𝓲𝔂𝓪'), true);
for (const t of ['Riya', 'café', 'नमस्ते', 'hi 🎉']) assert.strictEqual(isStyled(t), false, t);
assert.strictEqual(searchKey('  𝗥𝗶𝘆𝗮   Sʜᴀʀᴍᴀ '), 'riya sharma');
console.log('ok,', cases.length, 'cases');
