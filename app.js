(() => {
  // ================= НАСТРОЙКИ ЗАВЕДЕНИЯ =================
  const CONFIG = {
    name: 'Сытый папа',
    address: 'г. Малоярославец, ул. Кирова, 1',
    hours: 'Ежедневно 10:00–23:00',
    phone: '+7 (906) 622-65-38',
    phoneHref: 'tel:+79066226538',
    telegramUsername: 'GODLawliet',
    vkUserId: '691651312',
    vkAccessToken: 'vk1.a.RwqELMLk7QFIaBFQVQ_RHVC7FVRDcCy501Q2c0oU_k5UlDean_NC50eQpSdnOaoJbusG9Q_1rLc5NzsG-mXiVwLLJ8Cz7hOvG1ftMHNFjzvqXYbBeSbmp9HHded1ao_ZatPUwNlAx74uwgawEvNHzZdod8ZsSDx-rg2ey-Y9ze-VmCAsbOKS5wNUU1w_vqIDFsLgXgNckcCRCRxN2Z9b8A',
    sbpDetails: 'Тестовый реквезит'
  };

  // ================= ЕДИНОЕ МЕНЮ =================
  const MENU_DATA = [
    // Шаурма (15 позиций, hasOptions: true)
    {
      id: 'shawarma-mini',
      category: 'Шаурма',
      name: 'Шаурма Мини',
      description: 'Лёгкая порция куриного филе с мангала, свежих томатов, огурцов, капусты и фирменного соуса в румяном лаваше.',
      price: 210,
      weight: '280 г',
      image: 'images/mini.jpg',
      emoji: '🌯',
      hasOptions: true,
      optionType: 'shawarma',
      fixedSize: true,
      composition: [
        { label: 'Курица', grams: '110 г' },
        { label: 'Лаваш', grams: '75 г' },
        { label: 'Соус', grams: '30 г' },
        { label: 'Овощи', grams: '65 г' }
      ]
    },
    {
      id: 'shawarma-standard',
      category: 'Шаурма',
      name: 'Шаурма Стандарт',
      description: 'Классическая порция куриного филе с мангала, свежих овощей и фирменного соуса в тонком лаваше.',
      price: 260,
      weight: '350 г',
      image: 'images/classic.jpg',
      emoji: '🌯',
      hasOptions: true,
      optionType: 'shawarma',
      fixedSize: true,
      composition: [
        { label: 'Курица', grams: '140 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Соус', grams: '40 г' },
        { label: 'Овощи', grams: '80 г' }
      ]
    },
    {
      id: 'shawarma-maxi',
      category: 'Шаурма',
      name: 'Шаурма Макси',
      description: 'Увеличенная порция сочной курицы с мангала, хрустящих овощей и фирменного соуса в большом лаваше.',
      price: 310,
      weight: '440 г',
      image: 'images/maxi.jpg',
      emoji: '🌯',
      hasOptions: true,
      optionType: 'shawarma',
      fixedSize: true,
      composition: [
        { label: 'Курица', grams: '180 г' },
        { label: 'Лаваш', grams: '110 г' },
        { label: 'Соус', grams: '50 г' },
        { label: 'Овощи', grams: '100 г' }
      ]
    },
    {
      id: 'shawarma-cheese',
      category: 'Шаурма',
      name: 'Шаурма Сырная',
      description: 'Куриное филе с мангала, сырный соус, тёртый сыр, свежие овощи и хрустящий лаваш.',
      price: 290,
      weight: '370 г',
      image: 'images/sirnaya.jpg',
      emoji: '🧀',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Курица', grams: '140 г' },
        { label: 'Сыр', grams: '40 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Овощи и соус', grams: '100 г' }
      ]
    },
    {
      id: 'shawarma-spicy',
      category: 'Шаурма',
      name: 'Шаурма Острая',
      description: 'Сочная курица на углях, пикантный острый соус, халапеньо, свежие томаты, капуста и лаваш.',
      price: 280,
      weight: '360 г',
      image: 'images/ostraya.jpg',
      emoji: '🌶️',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Курица', grams: '140 г' },
        { label: 'Халапеньо', grams: '20 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Овощи и соус', grams: '110 г' }
      ]
    },
    {
      id: 'shawarma-lebanese',
      category: 'Шаурма',
      name: 'Шаурма По-ливански',
      description: 'Курица гриль, картофель фри внутри, маринованные огурчики, чесночный соус и томаты в румяном лаваше.',
      price: 290,
      weight: '380 г',
      image: 'images/po-livanski.jpg',
      emoji: '🌯',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Курица', grams: '130 г' },
        { label: 'Картофель фри', grams: '60 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Овощи и соус', grams: '100 г' }
      ]
    },
    {
      id: 'shawarma-piter',
      category: 'Шаурма',
      name: 'Шаурма По-питерски',
      description: 'Сочная курица с мангала, свежие огурцы и томаты, капуста, красный лук и нежный сметанно-чесночный соус.',
      price: 310,
      weight: '390 г',
      image: 'images/po-piterski.jpg',
      emoji: '🌯',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Курица', grams: '150 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Соус', grams: '50 г' },
        { label: 'Овощи', grams: '100 г' }
      ]
    },
    {
      id: 'shawarma-italian',
      category: 'Шаурма',
      name: 'Шаурма По-итальянски',
      description: 'Курица гриль, сыр моцарелла, томаты, итальянские травы, пекинская капуста и томатно-чесночный соус.',
      price: 350,
      weight: '400 г',
      image: 'images/po-italian.jpg',
      emoji: '🇮🇹',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Курица', grams: '145 г' },
        { label: 'Сыр моцарелла', grams: '45 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Овощи и соус', grams: '120 г' }
      ]
    },
    {
      id: 'shawarma-mushroom',
      category: 'Шаурма',
      name: 'Шаурма Грибная поляна',
      description: 'Курица с мангала, обжаренные шампиньоны, сыр, свежие овощи и нежный сливочно-чесночный соус.',
      price: 310,
      weight: '390 г',
      image: 'images/grib polyana.jpg',
      emoji: '🍄',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Курица', grams: '130 г' },
        { label: 'Шампиньоны', grams: '60 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Овощи и соус', grams: '110 г' }
      ]
    },
    {
      id: 'shawarma-caesar',
      category: 'Шаурма',
      name: 'Шаурма Цезарь',
      description: 'Куриное филе гриль, хрустящий салат айсберг, томаты черри, сыр пармезан и классический соус Цезарь.',
      price: 310,
      weight: '370 г',
      image: 'images/cezar.jpg',
      emoji: '🥗',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Курица', grams: '140 г' },
        { label: 'Сыр и айсберг', grams: '90 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Соус Цезарь', grams: '50 г' }
      ]
    },
    {
      id: 'shawarma-seafood',
      category: 'Шаурма',
      name: 'Шаурма Кальмар Креветыч',
      description: 'Обжаренные креветки и кольца кальмара, свежий салат, огурцы, томаты и нежный сливочно-чесночный соус.',
      price: 360,
      weight: '370 г',
      image: 'images/kalmar-krevetych.jpg',
      emoji: '🦐',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Креветки и кальмар', grams: '140 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Соус', grams: '45 г' },
        { label: 'Овощи', grams: '95 г' }
      ]
    },
    {
      id: 'shawarma-fish',
      category: 'Шаурма',
      name: 'Шаурма Фиш',
      description: 'Хрустящее рыбное филе в панировке, свежие огурцы, томаты, салат и фирменный соус тартар в лаваше.',
      price: 310,
      weight: '360 г',
      image: 'images/fish.jpg',
      emoji: '🐟',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Рыбное филе', grams: '140 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Соус тартар', grams: '45 г' },
        { label: 'Овощи', grams: '85 г' }
      ]
    },
    {
      id: 'shawarma-beef',
      category: 'Шаурма',
      name: 'Шаурма Жадина Говядина',
      description: 'Рубленая говядина с мангала, свежие овощи, красный лук, зелень и насыщенный фирменный соус.',
      price: 410,
      weight: '410 г',
      image: 'images/zhadina.jpg',
      emoji: '🥩',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Говядина', grams: '165 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Соус', grams: '45 г' },
        { label: 'Овощи', grams: '110 г' }
      ]
    },
    {
      id: 'shawarma-veg',
      category: 'Шаурма',
      name: 'Шаурма Вегетарианская',
      description: 'Свежие томаты, хрустящие огурцы, пекинская капуста, болгарский перец, зелень и соус в румяном лаваше.',
      price: 210,
      weight: '320 г',
      image: 'images/vegetarian.jpg',
      emoji: '🥬',
      hasOptions: true,
      optionType: 'shawarma',
      composition: [
        { label: 'Свежие овощи', grams: '185 г' },
        { label: 'Лаваш', grams: '90 г' },
        { label: 'Соус', grams: '45 г' }
      ]
    },

    // Бургеры (6 позиций, hasOptions: true)
    {
      id: 'burger-hamburger',
      category: 'Бургеры',
      name: 'Гамбургер',
      description: 'Сочная говяжья котлета на гриле, мягкая булочка бриошь, маринованный огурчик, томаты и фирменный соус.',
      price: 410,
      weight: '260 г',
      image: 'images/gamburger.jpg',
      emoji: '🍔',
      hasOptions: true,
      optionType: 'burger',
      composition: [
        { label: 'Котлета говяжья', grams: '120 г' },
        { label: 'Булочка бриошь', grams: '65 г' },
        { label: 'Овощи', grams: '50 г' },
        { label: 'Соус', grams: '25 г' }
      ]
    },
    {
      id: 'burger-cheeseburger',
      category: 'Бургеры',
      name: 'Чизбургер',
      description: 'Говяжья котлета гриль, два ломтика расплавленного сыра Чеддер, маринованные огурцы, лук и соус.',
      price: 440,
      weight: '280 г',
      image: 'images/chizburger.jpg',
      emoji: '🧀',
      hasOptions: true,
      optionType: 'burger',
      composition: [
        { label: 'Котлета говяжья', grams: '120 г' },
        { label: 'Сыр Чеддер', grams: '30 г' },
        { label: 'Булочка бриошь', grams: '65 г' },
        { label: 'Овощи и соус', grams: '65 г' }
      ]
    },
    {
      id: 'burger-egg',
      category: 'Бургеры',
      name: 'Яйцебургер',
      description: 'Сочная говяжья котлета, жареное яйцо, сыр Чеддер, свежие томаты, огурцы и сливочный соус на булочке бриошь.',
      price: 410,
      weight: '295 г',
      image: 'images/yaiceburger.jpg',
      emoji: '🍳',
      hasOptions: true,
      optionType: 'burger',
      composition: [
        { label: 'Котлета говяжья', grams: '120 г' },
        { label: 'Яйцо и сыр', grams: '65 г' },
        { label: 'Булочка бриошь', grams: '65 г' },
        { label: 'Овощи и соус', grams: '45 г' }
      ]
    },
    {
      id: 'burger-spicy',
      category: 'Бургеры',
      name: 'Острый перчик',
      description: 'Говяжья котлета, острый перчик халапеньо, сыр Чеддер, салат айсберг и огненный соус чили.',
      price: 440,
      weight: '290 г',
      image: 'images/ostriy-perchik.jpg',
      emoji: '🌶️',
      hasOptions: true,
      optionType: 'burger',
      composition: [
        { label: 'Котлета говяжья', grams: '120 г' },
        { label: 'Сыр и халапеньо', grams: '45 г' },
        { label: 'Булочка бриошь', grams: '65 г' },
        { label: 'Овощи и соус', grams: '60 г' }
      ]
    },
    {
      id: 'burger-signature',
      category: 'Бургеры',
      name: 'Фирменный «Сытый папа»',
      description: 'Большая котлета из мраморной говядины, хрустящий бекон, двойной Чеддер, томаты и секретный соус.',
      price: 440,
      weight: '340 г',
      image: 'images/sitiy-papa.jpg',
      emoji: '👑',
      hasOptions: true,
      optionType: 'burger',
      composition: [
        { label: 'Котлета говяжья', grams: '150 г' },
        { label: 'Бекон и сыр', grams: '55 г' },
        { label: 'Булочка бриошь', grams: '70 г' },
        { label: 'Овощи и соус', grams: '65 г' }
      ]
    },
    {
      id: 'burger-big',
      category: 'Бургеры',
      name: 'Бигбургер',
      description: 'Две сочные говяжьи котлеты, двойной сыр Чеддер, свежий салат, томаты, огурчики и два вида соуса.',
      price: 610,
      weight: '410 г',
      image: 'images/bigburger.jpg',
      emoji: '🍔',
      hasOptions: true,
      optionType: 'burger',
      composition: [
        { label: 'Две котлеты', grams: '220 г' },
        { label: 'Сыр Чеддер', grams: '40 г' },
        { label: 'Булочка бриошь', grams: '75 г' },
        { label: 'Овощи и соус', grams: '75 г' }
      ]
    },

    // Фритюр и закуски (9 позиций, hasOptions: false)
    {
      id: 'fries-classic',
      category: 'Фритюр и закуски',
      name: 'Картофель фри',
      description: 'Золотистый хрустящий картофель фри с морской солью, подаётся горячим.',
      price: 170,
      weight: '150 г',
      image: 'images/kartoshka-free.jpg',
      emoji: '🍟',
      hasOptions: false,
      composition: [
        { label: 'Картофель фри', grams: '145 г' },
        { label: 'Соль', grams: '5 г' }
      ]
    },
    {
      id: 'fries-country',
      category: 'Фритюр и закуски',
      name: 'Картофель по-деревенски',
      description: 'Ароматные дольки картофеля с кожурой и пряными травами, обжаренные до золотистой корочки.',
      price: 180,
      weight: '160 г',
      image: 'images/kartoshka.jpg',
      emoji: '🥔',
      hasOptions: false,
      composition: [
        { label: 'Картофель дольками', grams: '155 г' },
        { label: 'Специи', grams: '5 г' }
      ]
    },
    {
      id: 'fries-nuggets',
      category: 'Фритюр и закуски',
      name: 'Наггетсы 9 шт',
      description: 'Нежное куриное филе в хрустящей золотистой панировке — 9 сочных кусочков.',
      price: 250,
      weight: '180 г',
      image: 'images/naggets9.jpg',
      emoji: '🍗',
      hasOptions: false,
      composition: [
        { label: 'Куриное филе', grams: '135 г' },
        { label: 'Панировка', grams: '45 г' }
      ]
    },
    {
      id: 'fries-strips',
      category: 'Фритюр и закуски',
      name: 'Стрипсы куриные',
      description: 'Сочные полоски куриного филе в пикантной хрустящей корочке.',
      price: 240,
      weight: '200 г',
      image: 'images/strips.jpg',
      emoji: '🍗',
      hasOptions: false,
      composition: [
        { label: 'Куриное филе', grams: '150 г' },
        { label: 'Панировка и специи', grams: '50 г' }
      ]
    },
    {
      id: 'fries-squid-rings',
      category: 'Фритюр и закуски',
      name: 'Кольца кальмаров',
      description: 'Нежные кольца кальмара в хрустящем золотистом кляре.',
      price: 220,
      weight: '150 г',
      image: 'images/kol`ca.jpg',
      emoji: '🦑',
      hasOptions: false,
      composition: [
        { label: 'Кольца кальмара', grams: '110 г' },
        { label: 'Кляр', grams: '40 г' }
      ]
    },
    {
      id: 'fries-shrimp',
      category: 'Фритюр и закуски',
      name: 'Креветки фри',
      description: 'Крупные тигровые креветки в лёгкой хрустящей панировке.',
      price: 320,
      weight: '140 г',
      image: 'images/krevetki.jpg',
      emoji: '🍤',
      hasOptions: false,
      composition: [
        { label: 'Креветки', grams: '105 г' },
        { label: 'Панировка', grams: '35 г' }
      ]
    },
    {
      id: 'fries-cheese-sticks',
      category: 'Фритюр и закуски',
      name: 'Сырные палочки',
      description: 'Тянущийся сыр моцарелла в хрустящей золотистой панировке.',
      price: 280,
      weight: '170 г',
      image: 'images/sir palochki.jpg',
      emoji: '🧀',
      hasOptions: false,
      composition: [
        { label: 'Сыр моцарелла', grams: '120 г' },
        { label: 'Панировка', grams: '50 г' }
      ]
    },
    {
      id: 'fries-wings',
      category: 'Фритюр и закуски',
      name: 'Крылышки острые',
      description: 'Аппетитные куриные крылышки в острой хрустящей глазури.',
      price: 350,
      weight: '240 г',
      image: 'images/krilishki.jpg',
      emoji: '🔥',
      hasOptions: false,
      composition: [
        { label: 'Куриные крылья', grams: '200 г' },
        { label: 'Острый маринад', grams: '40 г' }
      ]
    },
    {
      id: 'fries-sauce',
      category: 'Фритюр и закуски',
      name: 'Соус порционный',
      description: 'Фирменный соус на выбор к картофелю фри или закускам в индивидуальной упаковке.',
      price: 50,
      weight: '40 г',
      image: 'images/sous.jpg',
      emoji: '🥣',
      hasOptions: false,
      composition: [
        { label: 'Соус', grams: '40 г' }
      ]
    },

    // Напитки (5 позиций, hasOptions: false)
    {
      id: 'drink-cola',
      category: 'Напитки',
      name: 'Кола 0.5 л',
      description: 'Освежающий газированный напиток в охлаждённой бутылке 0.5 л.',
      price: 130,
      weight: '500 мл',
      image: 'images/cola.jpg',
      emoji: '🥤',
      hasOptions: false,
      composition: [
        { label: 'Напиток', grams: '500 мл' }
      ]
    },
    {
      id: 'drink-americano',
      category: 'Напитки',
      name: 'Американо 300 мл',
      description: 'Насыщенный чёрный кофе с мягким сбалансированным вкусом.',
      price: 160,
      weight: '300 мл',
      image: 'images/americano.jpg',
      emoji: '☕',
      hasOptions: false,
      composition: [
        { label: 'Эспрессо', grams: '60 мл' },
        { label: 'Вода', grams: '240 мл' }
      ]
    },
    {
      id: 'drink-cappuccino',
      category: 'Напитки',
      name: 'Капучино 300 мл',
      description: 'Классический эспрессо с нежной молочной пенкой из свежеобжаренных зёрен.',
      price: 160,
      weight: '300 мл',
      image: 'images/capuchino.jpg',
      emoji: '☕',
      hasOptions: false,
      composition: [
        { label: 'Эспрессо', grams: '60 мл' },
        { label: 'Молоко и пенка', grams: '240 мл' }
      ]
    },
    {
      id: 'drink-vanilla-cappuccino',
      category: 'Напитки',
      name: 'Ванильный капучино 300 мл',
      description: 'Ароматный капучино с нежным ванильным сиропом и пышной молочной пенкой.',
      price: 160,
      weight: '300 мл',
      image: 'images/vanil-capuchino.jpg',
      emoji: '☕',
      hasOptions: false,
      composition: [
        { label: 'Эспрессо и сироп', grams: '80 мл' },
        { label: 'Молоко и пенка', grams: '220 мл' }
      ]
    },
    {
      id: 'drink-latte',
      category: 'Напитки',
      name: 'Латте 300 мл',
      description: 'Мягкий кофейный напиток с большим количеством тёплого взбитого молока.',
      price: 160,
      weight: '300 мл',
      image: 'images/latte.jpg',
      emoji: '🥛',
      hasOptions: false,
      composition: [
        { label: 'Эспрессо', grams: '60 мл' },
        { label: 'Молоко', grams: '240 мл' }
      ]
    }
  ];

  // Элементы витрины и настроек
  const headerBrandEl = document.getElementById('header-brand-name');
  const headerAddressEl = document.getElementById('header-address');
  const headerHoursEl = document.getElementById('header-hours');
  const headerPhoneEl = document.getElementById('header-phone');
  const footerBrandEl = document.getElementById('footer-brand-name');
  const footerAddressEl = document.getElementById('footer-address');
  const footerHoursEl = document.getElementById('footer-hours');
  const footerPhoneEl = document.getElementById('footer-phone');
  const categoryTabsEl = document.getElementById('category-tabs');
  const menuGridEl = document.getElementById('menu-grid');
  const cartTotalHeaderEl = document.getElementById('cart-total-header');
  const sbpDetailsEl = document.getElementById('sbp-details');

  // Элементы карточки товара (модальное окно)
  const closeBtn = document.getElementById('close-modal-btn');
  const backdrop = document.getElementById('modal-backdrop');
  const modalImgEl = document.getElementById('modal-img');
  const modalTitleEl = document.getElementById('modal-title');
  const modalWeightEl = document.getElementById('modal-weight');
  const modalDescEl = document.getElementById('modal-desc');
  const sizeGroupEl = document.getElementById('size-group');
  const sizeGroupLabelEl = document.getElementById('size-group-label');
  const sizeOptionsEl = document.getElementById('size-options');
  const sauceOptionsEl = document.getElementById('sauce-options');
  const extrasOptionsEl = document.getElementById('extras-options');
  const form = document.getElementById('shawarma-form');
  const totalPriceEl = document.getElementById('total-price');
  const cartCountEl = document.getElementById('cart-count');
  const cartBtn = document.getElementById('cart-btn');
  const toastEl = document.getElementById('toast');

  // Элементы модуля корзины и заказа
  const cartOverlay = document.getElementById('cart-overlay');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartHeading = document.getElementById('cart-heading');
  const cartEmptyEl = document.getElementById('cart-empty');
  const backMenuBtn = document.getElementById('back-menu-btn');
  const cartContentEl = document.getElementById('cart-content');
  const cartItemsEl = document.getElementById('cart-items');
  const cartTotalPriceEl = document.getElementById('cart-total-price');

  // Элементы формы оформления
  const checkoutForm = document.getElementById('checkout-form');
  const customTimeWrap = document.getElementById('custom-time-wrap');
  const customTimeInput = document.getElementById('custom-time-input');
  const phoneInput = document.getElementById('phone-input');
  const phoneError = document.getElementById('phone-error');
  const addressBlock = document.getElementById('address-field-block');
  const addressInput = document.getElementById('address-input');
  const addressError = document.getElementById('address-error');
  const wishesInput = document.getElementById('wishes-input');
  const spamWarning = document.getElementById('spam-warning');
  const submitOrderBtn = document.getElementById('submit-order-btn');

  // Элементы экрана успеха / трекера
  const orderSuccessEl = document.getElementById('order-success');
  const orderNumberEl = document.getElementById('order-number');
  const sbpBox = document.getElementById('sbp-box');
  const sbpAmountValue = document.getElementById('sbp-amount-value');
  const trackerTimerEl = document.getElementById('tracker-timer');
  const progressFillEl = document.getElementById('progress-fill');
  const trackerStagesEl = document.getElementById('tracker-stages');
  const receiptTextEl = document.getElementById('receipt-text');
  const successMenuBtn = document.getElementById('success-menu-btn');

  const TRANSITION_MS = 120;
  const TOAST_DURATION_MS = 1500;
  const SPAM_COOLDOWN_MS = 15 * 60 * 1000;
  const LAST_ORDER_KEY = 'shawarma_last_order_ts';

  const SIZE_GRAMS = {
    'Мини': { chicken: 110, lavash: 75, sauce: 30, veg: 65 },
    'Стандарт': { chicken: 140, lavash: 90, sauce: 40, veg: 80 },
    'Макси': { chicken: 180, lavash: 110, sauce: 50, veg: 100 }
  };

  const cart = [];
  let activeCategory = 'Все';
  let currentModalItem = MENU_DATA[0];
  let lastFocusedTrigger = null;
  let closeTimer = null;
  let cartCloseTimer = null;
  let toastTimer = null;
  let toastHideTimer = null;
  let trackerInterval = null;
  let isOrderSuccessView = false;

  // ================= ИНИЦИАЛИЗАЦИЯ CONFIG =================
  function applyConfig() {
    document.title = `${CONFIG.name} — Меню и быстрый заказ`;

    headerBrandEl.textContent = CONFIG.name;
    headerAddressEl.textContent = CONFIG.address;
    headerHoursEl.textContent = CONFIG.hours;
    headerPhoneEl.textContent = CONFIG.phone;
    headerPhoneEl.href = CONFIG.phoneHref;

    footerBrandEl.textContent = CONFIG.name;
    footerAddressEl.textContent = CONFIG.address;
    footerHoursEl.textContent = CONFIG.hours;
    footerPhoneEl.textContent = CONFIG.phone;
    footerPhoneEl.href = CONFIG.phoneHref;

    if (sbpDetailsEl) {
      sbpDetailsEl.textContent = CONFIG.sbpDetails;
    }
  }

  // ================= ВИТРИНА И ФИЛЬТРАЦИЯ =================
  function renderMenu(category) {
    const items =
      category === 'Все'
        ? MENU_DATA
        : MENU_DATA.filter((item) => item.category === category);

    menuGridEl.innerHTML = '';

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'menu-card';

      const mediaHtml = item.image
        ? `<img src="${item.image}" alt="${item.name}" class="menu-card-img" loading="lazy" decoding="async">`
        : `<div class="menu-card-placeholder" aria-hidden="true">${item.emoji || '🍽️'}</div>`;

      const pricePrefix = item.hasOptions && item.optionType === 'shawarma' && !item.fixedSize ? 'от ' : '';
      const btnText = item.hasOptions ? 'Выбрать' : '+ В корзину';

      card.innerHTML = `
        <div class="menu-card-media">
          ${mediaHtml}
          <span class="menu-card-cat">${item.category}</span>
        </div>
        <div class="menu-card-body">
          <h2 class="menu-card-title">${item.name}</h2>
          <p class="menu-card-desc">${item.description}</p>
          <div class="menu-card-footer">
            <span class="menu-card-price">${pricePrefix}${item.price} ₽</span>
            <button type="button" class="menu-card-btn">${btnText}</button>
          </div>
        </div>
      `;

      const actionBtn = card.querySelector('.menu-card-btn');
      actionBtn.addEventListener('click', () => {
        if (item.hasOptions) {
          lastFocusedTrigger = actionBtn;
          openModal(item);
        } else {
          addItemToCart({
            name: item.name,
            image: item.image,
            emoji: item.emoji,
            weight: item.weight,
            size: '',
            sauce: '',
            extras: [],
            extrasKey: '',
            composition: item.composition.slice(),
            unitPrice: item.price,
            qty: 1
          });
          updateCartCounter();
          showToast('Добавлено в корзину');
        }
      });

      menuGridEl.appendChild(card);
    });
  }

  categoryTabsEl.addEventListener('click', (event) => {
    const tab = event.target.closest('.cat-tab');
    if (!tab) return;

    const selected = tab.dataset.category;
    if (!selected || selected === activeCategory) return;

    activeCategory = selected;
    categoryTabsEl.querySelectorAll('.cat-tab').forEach((btn) => {
      const isActive = btn === tab;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    renderMenu(activeCategory);
  });

  // ================= КАРТОЧКА ТОВАРА (МОДАЛЬНОЕ ОКНО) =================
  function renderModalOptions(item) {
    const isBurger = item.optionType === 'burger';

    modalImgEl.src = item.image || 'shawarma.jpg';
    modalImgEl.alt = item.name;
    modalTitleEl.textContent = item.name;
    modalWeightEl.textContent = item.weight;
    modalDescEl.textContent = item.description;

    if (isBurger) {
      sizeGroupEl.hidden = false;
      sizeGroupLabelEl.textContent = 'Котлета / Размер';
      sizeOptionsEl.className = 'dark-bar segmented-2';
      sizeOptionsEl.innerHTML = `
        <label class="seg-option">
          <input type="radio" name="size" value="Стандарт" data-price="${item.price}" checked>
          <span class="seg-pill">Стандарт (${item.price} ₽)</span>
        </label>
        <label class="seg-option">
          <input type="radio" name="size" value="Двойная котлета" data-price="${item.price + 140}">
          <span class="seg-pill">Двойная (${item.price + 140} ₽)</span>
        </label>
      `;

      sauceOptionsEl.innerHTML = `
        <label class="seg-option">
          <input type="radio" name="sauce" value="Фирменный" checked>
          <span class="seg-pill">Фирменный</span>
        </label>
        <label class="seg-option">
          <input type="radio" name="sauce" value="Сырный">
          <span class="seg-pill">Сырный</span>
        </label>
        <label class="seg-option">
          <input type="radio" name="sauce" value="Барбекю">
          <span class="seg-pill">Барбекю</span>
        </label>
        <label class="seg-option">
          <input type="radio" name="sauce" value="Острый">
          <span class="seg-pill">Острый</span>
        </label>
      `;

      extrasOptionsEl.innerHTML = `
        <label class="extra-row">
          <input type="checkbox" name="extra" value="Доп. сыр Чеддер" data-price="50">
          <span class="extra-check" aria-hidden="true"></span>
          <span class="extra-name">Доп. сыр Чеддер</span>
          <span class="extra-price">+50 ₽</span>
        </label>
        <label class="extra-row">
          <input type="checkbox" name="extra" value="Халапеньо" data-price="30">
          <span class="extra-check" aria-hidden="true"></span>
          <span class="extra-name">Халапеньо</span>
          <span class="extra-price">+30 ₽</span>
        </label>
        <label class="extra-row">
          <input type="checkbox" name="extra" value="Бекон" data-price="70">
          <span class="extra-check" aria-hidden="true"></span>
          <span class="extra-name">Хрустящий бекон</span>
          <span class="extra-price">+70 ₽</span>
        </label>
      `;
    } else {
      sizeGroupEl.hidden = Boolean(item.fixedSize);
      sizeGroupLabelEl.textContent = 'Размер';
      sizeOptionsEl.className = 'dark-bar segmented-3';
      sizeOptionsEl.innerHTML = `
        <label class="seg-option">
          <input type="radio" name="size" value="Мини" data-price="${item.price}">
          <span class="seg-pill">Мини (${item.price} ₽)</span>
        </label>
        <label class="seg-option">
          <input type="radio" name="size" value="Стандарт" data-price="${item.price + 60}" checked>
          <span class="seg-pill">Стандарт (${item.price + 60} ₽)</span>
        </label>
        <label class="seg-option">
          <input type="radio" name="size" value="Макси" data-price="${item.price + 140}">
          <span class="seg-pill">Макси (${item.price + 140} ₽)</span>
        </label>
      `;

      sauceOptionsEl.innerHTML = `
        <label class="seg-option">
          <input type="radio" name="sauce" value="Чесночный" checked>
          <span class="seg-pill">Чесночный</span>
        </label>
        <label class="seg-option">
          <input type="radio" name="sauce" value="Сырный">
          <span class="seg-pill">Сырный</span>
        </label>
        <label class="seg-option">
          <input type="radio" name="sauce" value="Острый">
          <span class="seg-pill">Острый</span>
        </label>
        <label class="seg-option">
          <input type="radio" name="sauce" value="Без соуса">
          <span class="seg-pill">Без соуса</span>
        </label>
      `;

      extrasOptionsEl.innerHTML = `
        <label class="extra-row">
          <input type="checkbox" name="extra" value="Двойное мясо" data-price="80">
          <span class="extra-check" aria-hidden="true"></span>
          <span class="extra-name">Двойное мясо</span>
          <span class="extra-price">+80 ₽</span>
        </label>
        <label class="extra-row">
          <input type="checkbox" name="extra" value="Халапеньо" data-price="30">
          <span class="extra-check" aria-hidden="true"></span>
          <span class="extra-name">Халапеньо</span>
          <span class="extra-price">+30 ₽</span>
        </label>
        <label class="extra-row">
          <input type="checkbox" name="extra" value="Сырный лаваш" data-price="30">
          <span class="extra-check" aria-hidden="true"></span>
          <span class="extra-name">Сырный лаваш</span>
          <span class="extra-price">+30 ₽</span>
        </label>
      `;
    }
  }

  function calculateModalTotal() {
    const selectedSize = form.querySelector('input[name="size"]:checked');
    const basePrice = currentModalItem.fixedSize
      ? currentModalItem.price
      : selectedSize
      ? Number(selectedSize.dataset.price)
      : 0;

    let extrasPrice = 0;
    form.querySelectorAll('input[name="extra"]:checked').forEach((checkbox) => {
      extrasPrice += Number(checkbox.dataset.price) || 0;
    });

    const total = basePrice + extrasPrice;
    totalPriceEl.textContent = String(total);
    return total;
  }

  function buildComposition(item, size, sauce, extras) {
    if (item.optionType === 'burger') {
      const list = item.composition.map((entry) => ({ ...entry }));
      if (size === 'Двойная котлета') {
        list.push({ label: 'Вторая котлета', grams: '110 г' });
      }
      if (extras.includes('Доп. сыр Чеддер')) {
        list.push({ label: 'Доп. сыр Чеддер', grams: '20 г' });
      }
      if (extras.includes('Халапеньо')) {
        list.push({ label: 'Халапеньо', grams: '20 г' });
      }
      if (extras.includes('Бекон')) {
        list.push({ label: 'Бекон', grams: '30 г' });
      }
      list.push({ label: 'Соус', grams: sauce });
      return list;
    }

    if (item.fixedSize) {
      const list = item.composition.map((entry) => ({ ...entry }));
      if (extras.includes('Двойное мясо')) {
        list.push({ label: 'Двойное мясо', grams: '+70 г' });
      }
      if (extras.includes('Сырный лаваш')) {
        list.push({ label: 'Сырный лаваш', grams: 'да' });
      }
      if (extras.includes('Халапеньо')) {
        list.push({ label: 'Халапеньо', grams: '25 г' });
      }
      return list;
    }

    const base = SIZE_GRAMS[size] || SIZE_GRAMS['Стандарт'];
    const meatLabel = item.id === 'shawarma-beef' ? 'Говядина' : 'Курица';
    const meatGrams = base.chicken + (extras.includes('Двойное мясо') ? 70 : 0);
    const lavashLabel = extras.includes('Сырный лаваш') ? 'Сырный лаваш' : 'Лаваш';
    const sauceGrams = sauce === 'Без соуса' ? 0 : base.sauce;

    const list = [
      { label: meatLabel, grams: `${meatGrams} г` },
      { label: lavashLabel, grams: `${base.lavash} г` },
      { label: 'Соус', grams: `${sauceGrams} г` },
      { label: 'Овощи', grams: `${base.veg} г` }
    ];

    if (extras.includes('Халапеньо')) {
      list.push({ label: 'Халапеньо', grams: '25 г' });
    }
    return list;
  }

  function openModal(item) {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }

    currentModalItem = item || MENU_DATA[0];
    renderModalOptions(currentModalItem);
    calculateModalTotal();
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    void backdrop.offsetWidth;
    backdrop.classList.add('is-open');
    closeBtn.focus({ preventScroll: true });
  }

  function closeModal() {
    backdrop.classList.remove('is-open');
    if (cartOverlay.hidden) {
      document.body.style.overflow = '';
    }

    closeTimer = setTimeout(() => {
      backdrop.hidden = true;
      closeTimer = null;
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus({ preventScroll: true });
      }
    }, TRANSITION_MS);
  }

  function showToast(message) {
    if (toastTimer) clearTimeout(toastTimer);
    if (toastHideTimer) clearTimeout(toastHideTimer);

    toastEl.textContent = message;
    toastEl.hidden = false;
    void toastEl.offsetWidth;
    toastEl.classList.add('is-visible');

    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastHideTimer = setTimeout(() => {
        toastEl.hidden = true;
        toastHideTimer = null;
      }, TRANSITION_MS);
      toastTimer = null;
    }, TOAST_DURATION_MS);
  }

  function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  }

  function updateCartCounter() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const total = getCartTotal();
    cartCountEl.textContent = String(count);
    if (cartTotalHeaderEl) {
      cartTotalHeaderEl.textContent = `${total} ₽`;
    }
    cartBtn.setAttribute('aria-label', `Корзина, товаров: ${count}, на сумму ${total} ₽`);

    cartCountEl.classList.remove('bump');
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add('bump');
    setTimeout(() => {
      cartCountEl.classList.remove('bump');
    }, TRANSITION_MS);
  }

  function addItemToCart(newItem) {
    const existing = cart.find(
      (item) =>
        item.name === newItem.name &&
        item.size === newItem.size &&
        item.sauce === newItem.sauce &&
        item.extrasKey === newItem.extrasKey
    );

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push(newItem);
    }
  }

  // ================= МОДУЛЬ КОРЗИНЫ =================
  function renderCart() {
    if (isOrderSuccessView) {
      cartHeading.textContent = 'Статус заказа';
      cartEmptyEl.hidden = true;
      cartContentEl.hidden = true;
      orderSuccessEl.hidden = false;
      return;
    }

    orderSuccessEl.hidden = true;
    cartHeading.textContent = 'Корзина';

    if (cart.length === 0) {
      cartEmptyEl.hidden = false;
      cartContentEl.hidden = true;
      return;
    }

    cartEmptyEl.hidden = true;
    cartContentEl.hidden = false;
    cartItemsEl.innerHTML = '';

    cart.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'cart-item-card';

      const extrasText = item.extras.length ? ` • ${item.extras.join(', ')}` : '';
      const sauceText = item.sauce
        ? item.sauce === 'Без соуса'
          ? ', Без соуса'
          : `, ${item.sauce} соус`
        : '';
      const metaText = item.size
        ? `${item.size}${sauceText}${extrasText}`
        : item.weight || 'Стандартная порция';

      const compositionItemsHtml = item.composition
        .map((c) => `<li><span>${c.label}</span><span>${c.grams}</span></li>`)
        .join('');

      const photoSrc = item.image || 'shawarma.jpg';

      card.innerHTML = `
        <div class="cart-item-main">
          <button
            type="button"
            class="cart-item-photo-btn"
            aria-expanded="false"
            aria-label="Показать состав блюда ${item.name}"
          >
            <img src="${photoSrc}" alt="${item.name}" class="cart-item-photo" width="70" height="70">
            <span class="photo-hint">Состав</span>
          </button>
          <div class="cart-item-info">
            <h3 class="cart-item-title">${item.name}</h3>
            <p class="cart-item-meta">${metaText}</p>
            <div class="cart-item-controls">
              <div class="qty-stepper">
                <button type="button" class="qty-btn" data-action="dec" aria-label="Уменьшить количество">−</button>
                <span class="qty-value">${item.qty}</span>
                <button type="button" class="qty-btn" data-action="inc" aria-label="Увеличить количество">+</button>
              </div>
              <span class="cart-item-price">${item.unitPrice * item.qty} ₽</span>
            </div>
          </div>
        </div>
        <div class="composition-collapse">
          <div class="composition-inner">
            <div class="composition-panel">
              <div class="composition-title">Точный состав (на 1 шт.)</div>
              <ul class="composition-list">${compositionItemsHtml}</ul>
            </div>
          </div>
        </div>
      `;

      const photoBtn = card.querySelector('.cart-item-photo-btn');
      const collapseEl = card.querySelector('.composition-collapse');
      photoBtn.addEventListener('click', () => {
        const expanded = collapseEl.classList.toggle('is-expanded');
        photoBtn.setAttribute('aria-expanded', String(expanded));
      });

      card.querySelector('[data-action="dec"]').addEventListener('click', () => {
        if (item.qty > 1) {
          item.qty -= 1;
        } else {
          cart.splice(index, 1);
        }
        updateCartCounter();
        renderCart();
      });

      card.querySelector('[data-action="inc"]').addEventListener('click', () => {
        item.qty += 1;
        updateCartCounter();
        renderCart();
      });

      cartItemsEl.appendChild(card);
    });

    cartTotalPriceEl.textContent = `${getCartTotal()} ₽`;
    updateSubmitState();
    checkSpamWarning(false);
  }

  function openCart() {
    if (cartCloseTimer) {
      clearTimeout(cartCloseTimer);
      cartCloseTimer = null;
    }

    renderCart();
    cartOverlay.hidden = false;
    document.body.style.overflow = 'hidden';

    void cartOverlay.offsetWidth;
    cartOverlay.classList.add('is-open');
    cartCloseBtn.focus({ preventScroll: true });
  }

  function closeCart() {
    cartOverlay.classList.remove('is-open');
    document.body.style.overflow = '';

    cartCloseTimer = setTimeout(() => {
      cartOverlay.hidden = true;
      cartCloseTimer = null;
      if (isOrderSuccessView) {
        isOrderSuccessView = false;
        stopTracker();
      }
    }, TRANSITION_MS);
  }

  // ================= МАСКА ТЕЛЕФОНА И ВАЛИДАЦИЯ =================
  function extractPhoneDigits(raw) {
    let digits = raw.replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') {
      digits = '7' + digits.slice(1);
    } else if (digits[0] !== '7') {
      digits = '7' + digits;
    }
    return digits.slice(0, 11);
  }

  function formatPhoneMask(digits) {
    if (!digits) return '';
    const rest = digits.slice(1);
    let formatted = '+7';
    if (rest.length > 0) {
      formatted += ' (' + rest.slice(0, 3);
    }
    if (rest.length >= 3) {
      formatted += ')';
    }
    if (rest.length > 3) {
      formatted += ' ' + rest.slice(3, 6);
    }
    if (rest.length > 6) {
      formatted += '-' + rest.slice(6, 8);
    }
    if (rest.length > 8) {
      formatted += '-' + rest.slice(8, 10);
    }
    return formatted;
  }

  function getPhoneDigitsCount() {
    return extractPhoneDigits(phoneInput.value).length;
  }

  function isDeliverySelected() {
    const checked = checkoutForm.querySelector('input[name="deliveryType"]:checked');
    return checked && checked.value === 'Доставка';
  }

  function updateSubmitState() {
    const phoneOk = getPhoneDigitsCount() === 11;
    const addressOk = !isDeliverySelected() || addressInput.value.trim().length > 0;
    const ready = phoneOk && addressOk;

    submitOrderBtn.classList.toggle('is-disabled', !ready);
    submitOrderBtn.setAttribute('aria-disabled', String(!ready));
  }

  function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove('is-invalid');
    errorEl.hidden = true;
  }

  function showFieldError(inputEl, errorEl) {
    inputEl.classList.add('is-invalid');
    errorEl.hidden = false;
    inputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    inputEl.focus({ preventScroll: true });
  }

  function checkSpamWarning(scrollToWarning) {
    const lastTs = Number(localStorage.getItem(LAST_ORDER_KEY) || 0);
    const blocked = lastTs > 0 && Date.now() - lastTs < SPAM_COOLDOWN_MS;
    spamWarning.hidden = !blocked;
    if (blocked && scrollToWarning) {
      spamWarning.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return blocked;
  }

  phoneInput.addEventListener('input', () => {
    const digits = extractPhoneDigits(phoneInput.value);
    phoneInput.value = formatPhoneMask(digits);
    if (digits.length === 11) {
      clearFieldError(phoneInput, phoneError);
    }
    updateSubmitState();
  });

  phoneInput.addEventListener('focus', () => {
    if (!phoneInput.value) {
      phoneInput.value = '+7 (';
    }
  });

  phoneInput.addEventListener('blur', () => {
    if (phoneInput.value === '+7 (' || phoneInput.value === '+7') {
      phoneInput.value = '';
    }
    updateSubmitState();
  });

  addressInput.addEventListener('input', () => {
    if (addressInput.value.trim().length > 0) {
      clearFieldError(addressInput, addressError);
    }
    updateSubmitState();
  });

  checkoutForm.addEventListener('change', (event) => {
    if (event.target.name === 'deliveryType') {
      const isDelivery = isDeliverySelected();
      addressBlock.hidden = !isDelivery;
      if (!isDelivery) {
        clearFieldError(addressInput, addressError);
      }
      updateSubmitState();
    }

    if (event.target.name === 'readyTime') {
      customTimeWrap.hidden = event.target.value !== 'Ко времени';
    }
  });

  // ================= ТРЕКЕР И УСПЕШНОЕ ОФОРМЛЕНИЕ =================
  function stopTracker() {
    if (trackerInterval) {
      clearInterval(trackerInterval);
      trackerInterval = null;
    }
  }

  function startTracker() {
    stopTracker();
    const totalSeconds = 15 * 60;
    let remaining = totalSeconds;

    function updateTrackerUI() {
      const mins = Math.floor(remaining / 60);
      const secs = remaining % 60;
      trackerTimerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

      const elapsed = totalSeconds - remaining;
      const percent = Math.min(100, Math.max(15, Math.round((elapsed / totalSeconds) * 100)));
      progressFillEl.style.width = `${percent}%`;

      let activeStage = 0;
      if (elapsed >= 600) {
        activeStage = 2;
      } else if (elapsed >= 60) {
        activeStage = 1;
      }

      trackerStagesEl.querySelectorAll('.stage-item').forEach((el, idx) => {
        el.classList.toggle('is-done', idx < activeStage);
        el.classList.toggle('is-active', idx === activeStage);
      });
    }

    updateTrackerUI();
    trackerInterval = setInterval(() => {
      if (remaining > 0) {
        remaining -= 1;
        updateTrackerUI();
      } else {
        stopTracker();
      }
    }, 1000);
  }

  let activeVkScript = null;
  let vkTimeoutTimer = null;

  function cleanupVkRequest() {
    if (vkTimeoutTimer) {
      clearTimeout(vkTimeoutTimer);
      vkTimeoutTimer = null;
    }
    if (activeVkScript && activeVkScript.parentNode) {
      activeVkScript.parentNode.removeChild(activeVkScript);
    }
    activeVkScript = null;
  }

  function resetSubmitButton() {
    submitOrderBtn.disabled = false;
    submitOrderBtn.textContent = 'Оформить заказ';
    updateSubmitState();
  }

  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (getPhoneDigitsCount() !== 11) {
      showFieldError(phoneInput, phoneError);
      return;
    }

    if (isDeliverySelected() && addressInput.value.trim().length === 0) {
      showFieldError(addressInput, addressError);
      return;
    }

    if (checkSpamWarning(true)) {
      return;
    }

    const orderNum = Math.floor(1000 + Math.random() * 9000);
    const totalSum = getCartTotal();
    const deliveryType = checkoutForm.querySelector('input[name="deliveryType"]:checked').value;
    const readyTimeRadio = checkoutForm.querySelector('input[name="readyTime"]:checked').value;
    const readyTime =
      readyTimeRadio === 'Ко времени' ? `Ко времени (${customTimeInput.value})` : readyTimeRadio;
    const paymentType = checkoutForm.querySelector('input[name="paymentType"]:checked').value;
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();
    const wishes = wishesInput.value.trim();
    const isSbp = paymentType.includes('СБП');

    const itemsLines = cart
      .map((item, idx) => {
        const extras = item.extras.length ? ` + ${item.extras.join(', ')}` : '';
        const saucePart = item.sauce
          ? item.sauce === 'Без соуса'
            ? ', Без соуса'
            : `, ${item.sauce} соус`
          : '';
        const optPart = item.size
          ? ` (${item.size}${saucePart}${extras})`
          : item.weight
          ? ` (${item.weight})`
          : '';
        return `${idx + 1}. ${item.name}${optPart} × ${item.qty} = ${item.unitPrice * item.qty} ₽`;
      })
      .join('\n');

    const receiptLines = [
      `${CONFIG.name} • ${CONFIG.address}`,
      `Чек заказа #${orderNum}`,
      `----------------`,
      itemsLines,
      `----------------`,
      `Итого: ${totalSum} ₽`,
      `Получение: ${deliveryType}`,
      deliveryType === 'Доставка' ? `Адрес: ${address}` : null,
      `Время: ${readyTime}`,
      `Телефон: ${phone}`,
      `Оплата: ${paymentType}`,
      isSbp ? `Реквизиты СБП: ${CONFIG.sbpDetails}` : null,
      wishes ? `Пожелания: ${wishes}` : null
    ]
      .filter(Boolean)
      .join('\n');

    const orderText = [
      `🔥 Новый заказ #${orderNum}`,
      ``,
      itemsLines,
      ``,
      `💰 Итого: ${totalSum} ₽`,
      `📦 Получение: ${deliveryType}`,
      deliveryType === 'Доставка' ? `📍 Адрес: ${address}` : null,
      `⏰ Время готовности: ${readyTime}`,
      `📞 Телефон: ${phone}`,
      `💳 Оплата: ${paymentType}`,
      wishes ? `💬 Комментарий: ${wishes}` : null
    ]
      .filter((line) => line !== null)
      .join('\n');

    submitOrderBtn.disabled = true;
    submitOrderBtn.textContent = 'Отправляем...';
    submitOrderBtn.classList.add('is-disabled');
    submitOrderBtn.setAttribute('aria-disabled', 'true');

    cleanupVkRequest();

    window.vkOrderCallback = function (data) {
      cleanupVkRequest();

      if (data && data.response) {
        localStorage.setItem(LAST_ORDER_KEY, String(Date.now()));

        orderNumberEl.textContent = `#${orderNum}`;
        receiptTextEl.textContent = receiptLines;

        sbpBox.hidden = !isSbp;
        sbpAmountValue.textContent = `${totalSum} ₽`;

        cart.length = 0;
        updateCartCounter();
        isOrderSuccessView = true;
        renderCart();
        startTracker();
        cartOverlay.scrollTo({ top: 0, behavior: 'smooth' });
        resetSubmitButton();
      } else {
        showToast('Не удалось отправить заказ в ВК. Проверьте настройки или позвоните нам.');
        resetSubmitButton();
      }
    };

    const script = document.createElement('script');
    script.src =
      `https://api.vk.com/method/messages.send` +
      `?user_id=${encodeURIComponent(CONFIG.vkUserId)}` +
      `&random_id=${Date.now()}` +
      `&message=${encodeURIComponent(orderText)}` +
      `&access_token=${encodeURIComponent(CONFIG.vkAccessToken)}` +
      `&v=5.199` +
      `&callback=vkOrderCallback`;

    script.onerror = function () {
      cleanupVkRequest();
      showToast('Ошибка сети при отправке заказа. Попробуйте ещё раз или позвоните нам.');
      resetSubmitButton();
    };

    vkTimeoutTimer = setTimeout(() => {
      cleanupVkRequest();
      showToast('Превышено время ожидания ответа от ВК. Попробуйте ещё раз.');
      resetSubmitButton();
    }, 10000);

    activeVkScript = script;
    document.body.appendChild(script);
  });

  // ================= ОБРАБОТЧИКИ СОБЫТИЙ =================
  closeBtn.addEventListener('click', closeModal);
  cartBtn.addEventListener('click', openCart);
  cartCloseBtn.addEventListener('click', closeCart);
  backMenuBtn.addEventListener('click', closeCart);
  successMenuBtn.addEventListener('click', closeCart);

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!backdrop.hidden) {
        closeModal();
      } else if (!cartOverlay.hidden) {
        closeCart();
      }
    }
  });

  form.addEventListener('change', calculateModalTotal);

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const sizeInput = form.querySelector('input[name="size"]:checked');
    const sauceInput = form.querySelector('input[name="sauce"]:checked');
    const extras = Array.from(form.querySelectorAll('input[name="extra"]:checked')).map(
      (item) => item.value
    );
    const size = currentModalItem.fixedSize
      ? 'Стандарт'
      : sizeInput
      ? sizeInput.value
      : 'Стандарт';
    const sauce = sauceInput ? sauceInput.value : '';

    addItemToCart({
      name: currentModalItem.name,
      image: currentModalItem.image,
      emoji: currentModalItem.emoji,
      weight: currentModalItem.weight,
      size,
      sauce,
      extras,
      extrasKey: extras.slice().sort().join('|'),
      composition: buildComposition(currentModalItem, size, sauce, extras),
      unitPrice: calculateModalTotal(),
      qty: 1
    });

    updateCartCounter();
    closeModal();
    showToast('Добавлено в корзину');
  });

  // ================= СТАРТ ПРИЛОЖЕНИЯ =================
  applyConfig();
  renderMenu(activeCategory);
  updateCartCounter();
})();
