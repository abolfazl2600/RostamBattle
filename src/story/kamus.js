// Chapter II — Rostam's campaign against Kamus Kashani.
// The Hulao battlefield layout is retained as a temporary combat arena; story data, factions, objectives and boss identity
// are Persian-first. A dedicated Shahnameh fortress map and a unique Kamus model can replace these assets later.
import { PL_MAP as BASE_MAP } from './hulao.js';

export const CH = {
  id: 'kamus',
  num: { zh: 'فصل دوم', en: 'CHAPTER II' },
  title: { zh: 'نبرد رستم و کاموس کشانی', en: 'Rostam and Kamus Kashani' },
  seal: 'ایران',
  era: { zh: 'روزگار کیخسرو', en: 'The reign of Kay Khosrow' },
  map: 'hulao',
  heroes: ['rostam'],
  ally: {},
  army: { foe: 'turan', ally: 'iran' },
  van: [],
  hq: [0, 150],
  rank: { kos: [420, 850, 1450], time: [540, 720, 900] },
};

export const SPK = {
  kaykhosrow: { name: { zh: 'کیخسرو', en: 'Kay Khosrow' }, seal: 'کی', side: 'shu' },
  giv: { name: { zh: 'گیو', en: 'Giv' }, seal: 'گیو', side: 'shu' },
  gudarz: { name: { zh: 'گودرز', en: 'Gudarz' }, seal: 'گودرز', side: 'shu' },
  turanCaptain: { name: { zh: 'سالار تورانی', en: 'Turanian Captain' }, seal: 'سالار', side: 'wei' },
  turanGuard: { name: { zh: 'نگهبان دژ', en: 'Fortress Guard' }, seal: 'نگهبان', side: 'wei' },
  kamus: { name: { zh: 'کاموس کشانی', en: 'Kamus Kashani' }, seal: 'کاموس', side: 'wei', char: 'xiahouyuan' },
  soldier: { name: { zh: 'سرباز تورانی', en: 'Turanian Soldier' }, seal: 'سرباز', side: 'wei' },
};

export const OFF = {
  vanguard: { name: { zh: 'پهلوان پیشتاز توران', en: 'TURANIAN VANGUARD' }, hp: 900, look: { helm: 'horn', armor: 0x38202a, trim: 0xd0a84c, cape: 0x6b1e32, plume: 0x9a2a40 } },
  captain: { name: { zh: 'سالار کمین توران', en: 'TURANIAN CAPTAIN' }, hp: 1100, look: { helm: 'crest', armor: 0x282638, trim: 0xc69b46, cape: 0x4a1a36, plume: 0xb43a4a } },
  guard: { name: { zh: 'نگهبان دژ', en: 'FORTRESS GUARD' }, hp: 950, look: { helm: 'wing', armor: 0x29252a, trim: 0xb38b48, cape: 0x3d2438, plume: 0x8a3a52 } },
  commander: { name: { zh: 'فرماندهٔ دروازه', en: 'GATE COMMANDER' }, hp: 1150, look: { helm: 'horn', armor: 0x20232c, trim: 0xd8b45a, cape: 0x4a2030, plume: 0xa42c42 } },
};

const KAMUS = {
  kit: 'xiahouyuan', role: 'boss', at: ['hulao', 0, 16], yaw: Math.PI,
  hp: 4800, poise: 500, retreatAt: 0.22,
  name: { zh: 'کاموس کشانی', en: 'KAMUS KASHANI' }, seal: 'کاموس',
};

export const BEATS = [
  {
    when: { wait: 30 },
    obj: { zh: 'سپاه پیشتاز توران را در دشت شکست دهید', en: 'Break the Turanian vanguard on the plain', go: ['plain', 0, 0.1] },
    squads: [
      { at: ['plain', -0.5, -0.4], n: 22 }, { at: ['plain', 0.45, -0.3], n: 22 },
      { at: ['plain', -0.25, 0.15], n: 24 }, { at: ['plain', 0.35, 0.4], n: 22 },
    ],
    limit: { z: ['gorge', 0, -1], nag: { who: 'giv', zh: 'رستم، پیش از شکستن صف نخست توران جلوتر نرو!', en: 'Rostam, break the first Turanian line before advancing!' } },
    morale: 0,
    say: [
      { who: 'kaykhosrow', zh: 'کاموس کشانی سپاه توران را گرد آورده و راه پیشروی ما را بسته است.', en: 'Kamus Kashani has gathered Turan’s army and blocked our advance.' },
      { who: 'giv', zh: 'رستم، پیشتازان دشمن در دشت صف کشیده‌اند. راه را برای سپاه ایران باز کن.', en: 'Rostam, the enemy vanguard holds the plain. Open the way for Iran.' },
      { who: 'hero', zh: 'من رستم دستانم؛ تا کاموس را از میدان نرانم بازنمی‌گردم.', en: 'I am Rostam Dastan. I will not leave until Kamus is driven from this field.' },
    ],
  },
  {
    when: { zone: 'plain' },
    waves: true,
    officers: { vanguard: { at: ['outworks', 0, -9], engaged: true } },
    obj: { zh: 'پهلوان پیشتاز توران را شکست دهید', en: 'Defeat the Turanian vanguard champion', go: 'vanguard' },
    say: [
      { who: 'turanCaptain', zh: 'رستم! این دشت گورستان پهلوانان ایرانی خواهد شد!', en: 'Rostam! This plain will be the grave of Iran’s champions!' },
      { who: 'hero', zh: 'راه را با تهدید نمی‌بندند؛ به میدان بیا!', en: 'Threats will not hold this road. Face me!' },
    ],
  },
  {
    when: { down: 'vanguard' },
    heal: 0.25, morale: 0.1, waves: false, retire: true,
    obj: { zh: 'از گذرگاه بگذرید و کمین توران را درهم بشکنید', en: 'Cross the pass and break Turan’s ambush', go: ['gorge', 0, -0.3] },
    limit: { z: ['gorge', 0, 0.62], nag: { who: 'giv', zh: 'گذرگاه در کمین دشمن است؛ با احتیاط پیش برو!', en: 'The pass is trapped. Advance carefully!' } },
    say: [{ who: 'giv', zh: 'پیشتازان عقب نشستند؛ اما دشمن در گذرگاه کمین کرده است.', en: 'The vanguard has fallen back, but an ambush waits in the pass.' }],
  },
  {
    when: { zone: 'gorge' },
    squads: [{ at: ['gorge', -0.3, -0.55], n: 18 }, { at: ['gorge', 0.25, -0.35], n: 20 }],
    waves: true,
    officers: { captain: { at: ['gorge', -0.25, 0.22], engaged: true }, guard: { at: ['gorge', 0.25, 0.26], engaged: true } },
    morale: -0.08,
    obj: { zh: 'سالار کمین توران و نگهبانش را شکست دهید', en: 'Defeat the Turanian ambush captain and his guard', go: 'captain' },
    banner: { html: '<em>کمین توران</em>! دشمن از دو سوی گذرگاه یورش آورد', en: 'Turanian ambush! Enemies attack from both sides', dur: 170 },
    say: [
      { who: 'turanCaptain', zh: 'به دام افتادی، پهلوان ایرانی! از این گذرگاه زنده بیرون نمی‌روی!', en: 'You are trapped, Iranian champion. You will not leave this pass alive!' },
      { who: 'hero', zh: 'کمین شما نیز تاب نیزهٔ رستم را نخواهد آورد!', en: 'Your ambush will not withstand Rostam’s spear!' },
    ],
  },
  {
    when: { down: 'captain' },
    obj: { zh: 'نگهبان باقی‌ماندهٔ کمین را شکست دهید', en: 'Defeat the remaining ambush guard', go: 'guard' },
  },
  {
    when: { down: 'guard' },
    heal: 0.25, morale: 0.12, retire: true, hush: true, gate: 'gorge',
    obj: { zh: 'به سوی دژ توران پیشروی کنید', en: 'Advance toward the Turanian stronghold', go: ['fore', 0, 0.2] },
    limit: { z: ['hulao', 0, -4], nag: { who: 'giv', zh: 'دروازهٔ دژ هنوز بسته است؛ پیشروی را ادامه بده.', en: 'The stronghold gate is still barred. Keep advancing.' } },
    banner: { html: '<em>گذرگاه</em> آزاد شد؛ راه دژ باز است', en: 'The pass is clear — the stronghold lies ahead', dur: 160 },
  },
  {
    when: { zone: 'fore' },
    officers: { commander: { at: ['hulao', -9, -15] }, guard: { at: ['hulao', 9, -15], like: 'guard' } },
    squads: [{ at: ['fore', -0.5, -0.1], n: 20 }, { at: ['fore', 0.5, 0], n: 20 }, { at: ['fore', 0, 0.45], n: 18 }],
    waves: true,
    obj: { zh: 'فرماندهان دروازهٔ دژ را شکست دهید', en: 'Defeat the stronghold gate commanders', go: 'commander' },
    say: [{ who: 'turanGuard', zh: 'تا کاموس زنده است، هیچ ایرانی از این دروازه نخواهد گذشت!', en: 'While Kamus lives, no Iranian will pass this gate!' }],
  },
  {
    when: { down: 'commander' },
    obj: { zh: 'نگهبان دوم دروازه را شکست دهید', en: 'Defeat the second gate guard', go: 'guard' },
  },
  {
    when: { down: 'guard' },
    gate: 'hulao', hush: true, retire: true, waves: false, heal: 0.3, morale: 0.1,
    actors: { kamus: KAMUS },
    banner: { html: '<em>کاموس کشانی</em> به میدان آمد!', en: 'Kamus Kashani enters the battlefield', dur: 240, big: true },
    obj: { zh: 'کاموس کشانی را شکست دهید', en: 'Defeat Kamus Kashani', go: 'kamus' },
    limit: { z: ['hulao', 0, 2] },
    say: [
      { who: 'kamus', zh: 'پس تویی رستم دستان! امروز نامت را از دفتر پهلوانان پاک می‌کنم.', en: 'So you are Rostam Dastan. Today I erase your name from the ranks of champions.' },
      { who: 'hero', zh: 'کاموس! میدان پاسخ گستاخی تو را خواهد داد.', en: 'Kamus! The battlefield will answer your arrogance.' },
    ],
  },
  {
    when: { below: ['kamus', 0.5] },
    skip: { down: 'kamus' },
    waves: true, morale: -0.1,
    squads: [{ at: ['hulao', -14, -10], n: 16, charge: true }, { at: ['hulao', 14, -10], n: 16, charge: true }, { at: ['fore', 0, -0.3], n: 16, charge: true }],
    say: [{ who: 'kamus', zh: 'تورانیان! نگذارید رستم به من نزدیک شود!', en: 'Warriors of Turan! Do not let Rostam reach me!' }],
  },
  {
    when: { below: ['kamus', 0.3] },
    skip: { down: 'kamus' },
    actor: { key: 'kamus', do: 'retreat', at: ['hulao', 0, 18] },
  },
  {
    when: { down: 'kamus' },
    win: true, waves: false, morale: 1,
    banner: { html: '<em>رستم، کاموس کشانی را شکست داد!</em>', en: 'Rostam defeats Kamus Kashani', dur: 280, big: true },
    say: [
      { who: 'kamus', zh: 'امروز بخت با تو بود، رستم؛ این نبرد پایان جنگ ایران و توران نیست.', en: 'Fortune favored you today, Rostam. The war between Iran and Turan is not over.' },
      { who: 'hero', zh: 'تا ایران در خطر است، رستم از میدان بازنمی‌گردد.', en: 'As long as Iran is in danger, Rostam will never leave the field.' },
    ],
  },
];

const replaceLabel = (source, oldText, newText) => {
  if (!source.includes(oldText)) throw new Error('Kamus prologue label missing: ' + oldText);
  return source.replace(oldText, newText);
};
export const PL_MAP = {
  ...BASE_MAP,
  art: [
    ['洛陽', 'اردوگاه ایران'], ['董卓', 'سپاه ایران'],
    ['虎牢關', 'دژ توران'], ['汜水關', 'گذرگاه توران'],
    ['華雄', 'پهلوان تورانی'], ['酸棗', 'اردوگاه کیخسرو'],
    ['盟主 袁紹', 'کیخسرو'], ['黃 河', 'رود مرزی'], ['呂布', 'کاموس کشانی'],
  ].reduce((art, pair) => replaceLabel(art, pair[0], pair[1]), BASE_MAP.art),
};
export const PROLOGUE = [
  { cols: ['کیخسرو سپاه ایران را برای نبرد با توران فراخواند', 'کاموس کشانی، پهلوان نامدار توران، به میدان آمده است', 'و راه دژ را با سپاهی انبوه بسته است.'], en: 'Kay Khosrow has summoned Iran’s army. Kamus Kashani stands with Turan, barring the road to the stronghold.', show: ['luoyang', 'he'], focus: [420, 440, 1.2] },
  { cols: ['پیشتازان توران در دشت صف کشیده‌اند', 'رستم باید صف دشمن را بشکافد', 'و راه گذرگاه را برای سپاه ایران باز کند.'], en: 'Turan’s vanguard holds the plain. Rostam must break its line and open the pass.', show: ['suanzao', 'coal'], focus: [1180, 420, 1.2] },
  { cols: ['دشمن در گذرگاه کمین کرده است', 'سالاران تورانی راه را بسته‌اند', 'اما رستم بی‌هراس پیش می‌رود.'], en: 'Turan has laid an ambush in the pass, but Rostam presses forward.', show: ['dong0', 'dong1', 'sishui', 'hulao'], focus: [760, 500, 1.15] },
  { rostam: { cols: ['رستم دستان', 'پهلوان ایران به میدان می‌آید', 'تا با کاموس کشانی روبه‌رو شود.'], en: 'Rostam Dastan enters the field to face Kamus Kashani.' }, show: ['coal', 'shu1'], focus: [1180, 330, 1.3] },
  { cols: ['دروازهٔ دژ گشوده می‌شود', 'کاموس برای نبرد نهایی پیش می‌آید', 'سرنوشت این میدان در نبرد دو پهلوان رقم می‌خورد.'], en: 'The fortress gate opens. Kamus advances for the final duel.', show: ['lubu', 'lubu1'], focus: [780, 520, 1.4] },
];
export const EPILOGUE = {
  rostam: {
    zh: ['رستم در نبردی دشوار کاموس کشانی را شکست داد و سپاه توران را وادار به عقب‌نشینی کرد.', 'اما جنگ ایران و توران پایان نیافته است؛ پهلوانان بزرگ‌تری هنوز در راه‌اند.'],
    en: ['Rostam defeated Kamus Kashani and forced Turan’s army to retreat.', 'But the war between Iran and Turan was far from over; greater champions still awaited.'],
  },
};
