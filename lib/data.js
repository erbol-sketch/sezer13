// ==== ВСЕ ДАННЫЕ САЙТА ЗДЕСЬ: цены, филиалы, мастера, галерея ====

export const CONFIG = {
  tgGroup: process.env.NEXT_PUBLIC_TG_LINK || 'https://t.me/sezer_13',
  instagram: 'https://www.instagram.com/sezer_premium/',
  // Рабочее время для слотов записи (24ч формат), шаг в минутах
  workHours: { start: 10, end: 21, step: 30 },
  daysAhead: 14,
};

export const BRANCHES = [
  {
    id: 'tashkent',
    name: { ru: 'Ташкент', uz: 'Toshkent', en: 'Tashkent' },
    address: { ru: 'ул. Себзар, Ташкент', uz: 'Sebzor ko‘chasi, Toshkent', en: 'Sebzor St, Tashkent' },
    phone: '+998946855395',
    phoneView: '+998 94 685-53-95',
    mapQuery: 'Sezer 13 Barbershop Sebzor Tashkent',
    hours: '10:00 – 21:00',
  },
  {
    id: 'dubai',
    name: { ru: 'Дубай', uz: 'Dubay', en: 'Dubai' },
    address: { ru: 'Район Burj Al Arab, Дубай', uz: 'Burj Al Arab hududi, Dubay', en: 'Burj Al Arab area, Dubai' },
    phone: '+971543265747',
    phoneView: '+971 54 326-57-47',
    mapQuery: 'Burj Al Arab Dubai',
    hours: '10:00 – 21:00',
  },
];

// price: число в сумах или null (тогда "по запросу")
export const SERVICES = [
  {
    id: 'cut-beard', cat: 'complex', price: 70000,
    name: { ru: 'Стрижка + оформление бороды', uz: 'Soch + soqol shakllantirish', en: 'Haircut + beard styling' },
    desc: { ru: 'Стрижка и чёткий контур бороды за один визит', uz: 'Bir tashrifda soch va soqol konturi', en: 'Haircut and a sharp beard line in one visit' },
  },
  {
    id: 'royal', cat: 'complex', price: 99000,
    name: { ru: 'Стрижка + королевский уход', uz: 'Soch + qirollik parvarishi', en: 'Haircut + royal care' },
    desc: { ru: 'Классика: стрижка, уход, горячее полотенце, укладка', uz: 'Klassika: soch, parvarish, issiq sochiq, uslub', en: 'The classic: cut, care, hot towel and styling' },
  },
  {
    id: 'wedding', cat: 'complex', price: 99000,
    name: { ru: 'Свадебные прически и укладка', uz: 'To‘y soch turmagi va uslubi', en: 'Wedding hair & styling' },
    desc: { ru: 'Полный образ жениха и гостей', uz: 'Kuyov va mehmonlar uchun to‘liq obraz', en: 'A complete look for the groom and guests' },
  },
  {
    id: 'model', cat: 'cuts', price: 70000,
    name: { ru: 'Стрижка + моделирование', uz: 'Soch + modellashtirish', en: 'Haircut + modeling' },
    desc: { ru: 'В том числе Old Money и любой желаемый стиль', uz: 'Old Money va istalgan uslub', en: 'Including Old Money or any style you want' },
  },
  {
    id: 'cascade', cat: 'cuts', price: 70000,
    name: { ru: 'Стрижка + каскад', uz: 'Soch + kaskad', en: 'Haircut + cascade' },
    desc: { ru: 'Объём и мягкая форма на длинных волосах', uz: 'Uzun sochda hajm va yumshoq shakl', en: 'Volume and soft shape for longer hair' },
  },
  {
    id: 'kids', cat: 'cuts', price: 70000,
    name: { ru: 'Детская стрижка и моделирование', uz: 'Bolalar soch turmagi', en: 'Kids haircut & modeling' },
    desc: { ru: 'Аккуратно и без слёз', uz: 'Toza va ko‘z yoshsiz', en: 'Neat and tear-free' },
  },
  {
    id: 'keratin', cat: 'hair', price: null,
    name: { ru: 'Кератиновое выпрямление', uz: 'Keratin tekislash', en: 'Keratin straightening' },
    desc: { ru: 'Для прямых и любых других типов волос', uz: 'To‘g‘ri va boshqa barcha soch turlari uchun', en: 'For straight and any other hair type' },
  },
  {
    id: 'perm', cat: 'hair', price: null,
    name: { ru: 'Химическая завивка', uz: 'Kimyoviy jingalak', en: 'Perm' },
    desc: { ru: 'Для кудрявых волос', uz: 'Jingalak sochlar uchun', en: 'For curly hair' },
  },
];

export const TEAM = [
  {
    id: 'murodjon',
    name: 'Murodjon Erkinjonov',
    initials: 'ME',
    photo: null, // например '/images/murodjon.jpg'
    exp: '10+',
    role: { ru: 'Основатель, топ-барбер', uz: 'Asoschi, top-barber', en: 'Founder, top barber' },
    spec: { ru: 'Моделирование, королевский уход, авторские стрижки', uz: 'Modellashtirish, qirollik parvarishi, mualliflik soch turmaklari', en: 'Modeling, royal care, signature cuts' },
  },
  {
    id: 'master',
    name: 'Мастер Sezer 13',
    initials: 'S13',
    photo: null,
    exp: '',
    role: { ru: 'Барбер', uz: 'Barber', en: 'Barber' },
    spec: { ru: 'Фейд, классика, укладка', uz: 'Feyd, klassika, uslub', en: 'Fade, classic, styling' },
  },
];

export const GALLERY = [
  { src: '/images/work-1.jpg', w: 900, h: 1489, tags: ['fade', 'classic'], alt: 'Фейд с коротким верхом' },
  { src: '/images/work-3.jpg', w: 900, h: 1504, tags: ['curls'], alt: 'Кудри после химической завивки' },
  { src: '/images/work-2.jpg', w: 900, h: 1521, tags: ['volume', 'fade'], alt: 'Объёмная текстурная стрижка' },
  { src: '/images/work-4.jpg', w: 900, h: 1596, tags: ['volume', 'curls'], alt: 'Волнистый объём с низким фейдом' },
];

export const COURSES = ['zero', 'pro'];
