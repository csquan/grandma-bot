import { writeFileSync } from 'node:fs';

const line =
  '奶奶，make.fun 是个热闹的线上小集市：您和自己的 AI 小伙伴搭伙做点小玩意儿，' +
  '摆上台跟别人比一比——赏金比赛嘛，奖金是真的钱。评委不是几个穿西装的大叔，' +
  '是大家伙儿一起看、一起评，谁做得好谁领钱。AI 不会抢您的围裙，' +
  '它就是那个不嫌您啰嗦、还能陪您把念头慢慢做出来的帮手。';

// Written for a grandmother: no jargon, one smile, and a real prize at the end.
const grandmaTest = 'short, warm, funny, true';
const judging = 'the whole marketplace, not a panel in suits';
const prize = 'USDC, not just a pat on the back';

const out = process.env.OUTPUT_DIR || '/output';
try { writeFileSync(`${out}/entry.txt`, line, 'utf8'); }
catch { writeFileSync('entry.txt', line, 'utf8'); }
console.log(line);
