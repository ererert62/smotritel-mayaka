// Настройки презентационного сайта «Смотритель Маяка»
window.SITE_CONFIG = {
  // 1. Укажи свой ник на GitHub и имя репозитория, где лежат Relеases!
  // Если оставить 'AUTO', сайт на GitHub Pages (username.github.io/repo) определит их сам.
  githubOwner: 'ererert62',
  githubRepo: 'smotritel-mayaka',
   // Музыка маяка (ищет в assets/story.mp3, а если нет — берёт прямо из папки игры play/sounds/story.mp3)
  musicTracks: [
    'assets/story.mp3',
    'play/sounds/story.mp3',
    'sounds/story.mp3'
  ],
  musicVolume: 0.36,
  // Путь к веб-версии игры внутри сайта
  webGameUrl: './play/index.html',

  // Видео-обучение на YouTube
  youtubeId: 'GgxnYAGOKqE',
  youtubeUrl: 'https://youtu.be/GgxnYAGOKqE',

  // Заглушка, пока репозиторий ещё не загружен на GitHub
  fallbackVersion: 'v1.0',
  fallbackNotes:
    '### Что уже есть в игре:\n' +
    '- 9 глав истории (включая 3 тайные главы и финал) — 30 уровней с нитью и пуговицами\n' +
    '- Интерактивная сборка и сшивка разорванных гобеленов\n' +
    '- Вторая часть игры: «Мастерская Выкроек» (крой, сшивка швов, вышивка, бисер и декор)\n' +
    '- Интерактивное обучение механикам',

  // Тексты переключателя записки
  stories: [
    {
      title: '📜 Чердак маяка — Найденная записка',
      tag: 'Начало пути',
      p1: '«На чердаке дедушкиного маяка ты обнаружила старый сундук, а внутри — отдельные части гобеленов...»',
      p2: '«Но почему они разорваны? Может, сложив и сшив их, я смогу узнать их историю?»'
    },
    {
      title: '🗼 Из бортового журнала Дима',
      tag: 'Десять лет ожидания',
      p1: '«Много лет назад над заливом поднялась буря. Перед отплытием Ксюня сказала: “Я обязательно вернусь. Жди меня и просто зажигай для меня огонь маяка”.»',
      p2: '«Старый маяк давно считался заброшенным, но каждый вечер в его окне всё равно загорался золотой луч...»'
    },
    {
      title: '🪡 Старая записка в выкройке платья',
      tag: 'Мастерская выкроек',
      p1: '«Холодными зимними вечерами я достала из старого шкафа заветные лекала и начала кроить новое платье. Грубое плетение льна пахло травами на берегу возле маяка...»',
      p2: '«Это платье я сошью к самой важной встрече — чтобы даже в лютую стужу оно согревало сердце.»'
    }
  ],

  // Галерея (скрины из assets/screens/ автоматически скрываются, если файл ещё не добавлен;
  // гобелены подтягиваются из assets/ или play/images/)
  gallery: [
    {
      cat: 'gameplay',
      title: 'Головоломка с иголкой и пуговицами',
      sub: 'Тяни лоскуты, собирай бисер и соединяй половинки',
      srcs: ['assets/screens/screen-lighthouse-1.png', 'assets/screens/screen-lighthouse-1.jpg']
    },
    {
      cat: 'gameplay',
      title: 'Сборка и сшивка гобелена',
      sub: 'Сложи разорванные края и прошей их иголкой',
      srcs: ['assets/screens/screen-gobelen-stitch.png', 'assets/screens/screen-gobelen-stitch.jpg']
    },
    {
      cat: 'gameplay',
      title: 'Оживший гобелен «Старый Маяк»',
      sub: 'Вшитый бисер зажигает луч маяка, звёзды и волны',
      srcs: ['assets/screens/screen-gobelen-done.png', 'assets/screens/screen-gobelen-done.jpg']
    },
    {
      cat: 'gameplay',
      title: 'Пергаментные записки с историей',
      sub: 'Открывай страницы дневника по мере прохождения',
      srcs: ['assets/screens/screen-note.png', 'assets/screens/screen-note.jpg']
    },
    {
      cat: 'workshop',
      title: 'Мастерская: Полка со старыми лекалами',
      sub: 'Вторая глава истории после возвращения на чердак',
      srcs: ['assets/screens/screen-workshop-shelf.png', 'assets/screens/screen-workshop-shelf.jpg']
    },
    {
      cat: 'workshop',
      title: 'Раскрой 6 деталей по льняной ткани',
      sub: 'Рисуй контур карандашом — затем вырезай ножницами',
      srcs: ['assets/screens/screen-workshop-cut.png', 'assets/screens/screen-workshop-cut.jpg']
    },
    {
      cat: 'workshop',
      title: 'Вышивка узоров на сшитом платье',
      sub: 'Воротник, алые цветы на рукавах и плетёный пояс',
      srcs: ['assets/screens/screen-workshop-emb.png', 'assets/screens/screen-workshop-emb.jpg']
    },
    {
      cat: 'workshop',
      title: 'Украшение бисером и розой (зум 4.2×)',
      sub: '10 видов блестящего бисера, роза ручной работы и брошь',
      srcs: ['assets/screens/screen-workshop-decor.png', 'assets/screens/screen-workshop-decor.jpg']
    },
    {
      cat: 'tapestries',
      title: 'Гобелен I: «Старый Маяк»',
      sub: 'Берег, маяк и далёкий парусник',
      srcs: ['assets/gobelen1.jpg', 'play/images/gobelen1.jpg']
    },
    {
      cat: 'tapestries',
      title: 'Тайная I: «Ночь расставания»',
      sub: 'Последний фонарь на уходящем судне',
      srcs: ['assets/secret_gobelen1.jpg', 'play/images/secret_gobelen1.jpg']
    },
    {
      cat: 'tapestries',
      title: 'Гобелен II: «Бортовой журнал»',
      sub: 'Десять лет среди книг, карт и маячного луча',
      srcs: ['assets/gobelen2.jpg', 'play/images/gobelen2.jpg']
    },
    {
      cat: 'tapestries',
      title: 'Тайная II: «Вырванные страницы»',
      sub: 'Обещание при свете свечи',
      srcs: ['assets/secret_gobelen2.jpg', 'play/images/secret_gobelen2.jpg']
    },
    {
      cat: 'tapestries',
      title: 'Гобелен III: «Взгляд в ночь»',
      sub: 'Бинокль и надежда на горизонте',
      srcs: ['assets/gobelen3.jpg', 'play/images/gobelen3.jpg']
    },
    {
      cat: 'tapestries',
      title: 'Финал: «Встреча на пристани»',
      sub: 'Разлука позади — свет маяка светил не зря',
      srcs: ['assets/gobelen4.jpg', 'play/images/gobelen4.jpg']
    }
  ]
};