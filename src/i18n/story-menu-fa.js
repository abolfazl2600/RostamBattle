// Story-menu presentation ONLY. Historical chapter/map/record names stay in fa.js.
import { stageFa } from './fa.js';
const MENU = {
  ashkabus: { num: 'فصل اول', title: 'جنگ ایران و اشکبوس', description: 'رویارویی رستم و اشکبوس در میدان نبرد؛ فصل نخست از نبردهای شاهنامه.' },
  kamus: { num: 'فصل دوم', title: 'نبرد رستم و کاموس کشانی', description: 'رستم برای گشودن راه سپاه ایران، از دشت و گذرگاه توران می‌گذرد و با کاموس کشانی روبه‌رو می‌شود.' },
  changban: { num: 'فصل سوم', title: 'نبرد رستم و سهراب' },
  chibi: { num: 'فصل چهارم', title: 'جنگ رستم و تورانیان' },
  dingjun: { num: 'فصل پنجم', title: 'نبرد رستم و اسفندیار' },
};
export const storyMenuFa = (id) => ({ ...stageFa(id), ...MENU[id] });
