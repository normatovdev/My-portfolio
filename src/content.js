import narkh from './assets/narkh.webp'
import shop from './assets/shop.webp'
import journal from './assets/journal.webp'

export const NAME = 'Normatov'

const stackSkills = ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL']
export const skills = {
  ru: [...stackSkills, 'Telegram-боты'],
  en: [...stackSkills, 'Telegram bots'],
}

export const contacts = [
  { label: 'GitHub', value: 'normatovdev', href: 'https://github.com/normatovdev' },
  { label: 'Telegram', value: '@uuser1001', href: 'https://t.me/uuser1001' },
  { label: 'Email', value: 'normatov.dev@gmail.com', href: 'mailto:normatov.dev@gmail.com' },
]

export const projects = [
  {
    id: 'narkh', image: narkh, bg: 'bg-sun', link: 'https://narkh-sooty.vercel.app', code: '',
    stack: ['Next.js', 'React', 'Supabase', 'TypeScript', 'Telegram'],
    ru: { title: 'Нарх', short: 'Доска объявлений для Таджикистана',
      task: 'Сделать место, где легко продать и найти вещь рядом, на русском и таджикском',
      work: 'Объявления с фото и фильтрами, избранное, чат с продавцом, отзывы и вход через Telegram. Ссылка на объявление показывает в мессенджере фото и цену.',
      detail: 'Поиск понимает разговорные слова вроде «мерс» и «ноут», окончания и русские слова, набранные латиницей' },
    en: { title: 'Narkh', short: 'A classifieds board for Tajikistan',
      task: 'Make it easy to sell and find things nearby, in Russian and Tajik',
      work: 'Listings with photos and filters, favourites, chat with the seller, reviews and Telegram sign-in. A shared listing shows its photo and price in the messenger.',
      detail: 'Search understands everyday slang for cars and laptops, word endings and Russian words typed in Latin letters' },
  },
  {
    id: 'shop', image: shop, bg: 'bg-sky', link: 'https://taj-shop.vercel.app', code: 'https://github.com/normatovdev/TAJ-Shop',
    stack: ['React', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    ru: { title: 'TajShop', short: 'Магазин электроники с админкой',
      task: 'Собрать магазин, которым владелец управляет сам, без разработчика',
      work: 'Каталог, корзина, заказы и отзывы для покупателя. Товары, баннеры и статусы заказов для владельца. Три языка и тёмная тема.',
      detail: 'Сумму заказа и остаток на складе проверяет база данных, поэтому подменить цену в браузере нельзя' },
    en: { title: 'TajShop', short: 'An electronics store with an admin panel',
      task: 'Build a store the owner can run without a developer',
      work: 'Catalogue, cart, orders and reviews for shoppers. Products, banners and order statuses for the owner. Three languages and a dark theme.',
      detail: 'The database checks the order total and the stock, so a price changed in the browser has no effect' },
  },
  {
    id: 'journal', image: journal, phone: true, bg: 'bg-rose', link: 'https://training-journal-ruddy.vercel.app', code: 'https://github.com/normatovdev/Training-Journal',
    stack: ['React', 'Tailwind CSS', 'Supabase', 'PWA'],
    ru: { title: 'Журнал тренировок', short: 'Записи подходов и рост силы',
      task: 'Записывать подходы прямо в зале, даже когда нет интернета',
      work: 'Тренировки, история и графики силы по каждому упражнению. Сайт ставится на экран телефона как приложение.',
      detail: 'Записи сначала сохраняются на телефоне, а потом сами синхронизируются. Более старая правка не затирает новую.' },
    en: { title: 'Training journal', short: 'Sets, history and strength progress',
      task: 'Log sets right in the gym, even without internet',
      work: 'Workouts, history and a strength chart for every exercise. The site installs on the phone’s home screen like an app.',
      detail: 'Entries are saved on the phone first and then sync on their own. An older edit never overwrites a newer one.' },
  },
]

export const text = {
  ru: {
    title: `${NAME}, разработчик`, role: 'разработчик',
    nav: { work: 'Проекты', about: 'Обо мне', contact: 'Контакты' }, lang: 'Язык сайта', navLabel: 'Разделы',
    hero: 'Собираю сайты, с которыми хочется играть',
    hint: 'Хватайте и бросайте всё, что видите. Белые карточки открывают проекты.',
    drop: 'Рассыпать', collect: 'Собрать имя',
    work: 'Проекты',
    open: 'Открыть проект', task: 'Задача', done: 'Что сделано', detail: 'Интересное решение', visit: 'Открыть сайт', code: 'Код на GitHub', close: 'Закрыть',
    about: 'Обо мне', photo: `${NAME}, портрет`,
    bio: `Я ${NAME}, разработчик. Люблю, когда интерфейс отвечает на действие сразу и так, как ждёшь.`,
    bio2: 'Живу в Худжанде, работаю удалённо. В разработке около года: закончил курсы Learn IT и делаю собственные проекты.',
    how: 'Как я работаю',
    steps: [['Спрашиваю', 'Кто откроет сайт и что он должен там сделать'], ['Показываю', 'Рабочий экран, который можно нажимать, вместо длинного описания'], ['Проверяю', 'На телефоне, с клавиатуры и на медленном интернете']],
    contact: 'Есть идея? Давайте её соберём', contactText: 'Расскажите, что хотите сделать. Хватит пары предложений.',
    soon: 'Скоро здесь появятся:', top: 'Наверх',
  },
  en: {
    title: `${NAME}, developer`, role: 'developer',
    nav: { work: 'Projects', about: 'About', contact: 'Contact' }, lang: 'Site language', navLabel: 'Sections',
    hero: 'I build websites you want to play with',
    hint: 'Grab and throw anything you see. White cards open projects.',
    drop: 'Scatter', collect: 'Collect the name',
    work: 'Projects',
    open: 'Open project', task: 'The task', done: 'What I did', detail: 'The clever part', visit: 'Open the site', code: 'Code on GitHub', close: 'Close',
    about: 'About me', photo: `Portrait of ${NAME}`,
    bio: `I’m ${NAME}, a developer. I like interfaces that answer right away, the way you expect.`,
    bio2: 'I live in Khujand and work remotely. I have been in development for about a year: I finished the Learn IT courses and build my own projects.',
    how: 'How I work',
    steps: [['Ask', 'Who will open the site and what they need to do there'], ['Show', 'A working screen you can click instead of a long description'], ['Check', 'On a phone, with a keyboard and on slow internet']],
    contact: 'Got an idea? Let’s build it', contactText: 'Tell me what you want to make. A couple of sentences is enough.',
    soon: 'Coming here soon:', top: 'Back to top',
  },
}
