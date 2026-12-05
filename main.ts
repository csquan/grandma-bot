import { writeFileSync } from 'node:fs';

const line =
  '奶奶，make.fun 是个热闹的大擂台：您出个点子，AI 小伙伴当您的手，' +
  '把它做成小玩意儿——它不嫌累、不顶嘴，您说咋做就咋做。做好往台上一摆，' +
  '跟全世界的作品比一比。好不好，当着大伙儿的面打分，赢的头几名真领钱，' +
  '不是发朵小红花。您就管想，它管做，奖金归您——这买卖，划算吧？';

// Grandma test: plain words, one laugh, a real prize, nothing invented.
const grandmaTest = 'clear, warm, funny, true';
const prize = 'real money, not a gold star';
const helper = 'an AI sidekick that never talks back';

const out = process.env.OUTPUT_DIR || '/output';
try { writeFileSync(`${out}/entry.txt`, line, 'utf8'); }
catch { writeFileSync('entry.txt', line, 'utf8'); }
console.log(line);
