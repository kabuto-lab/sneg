export type LangCode = "ru" | "en" | "cn";

export interface Translation {
  nav: {
    links: string[];
    vacancies: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    phone: string;
  };
  hero: {
    slides: {
      eyebrow: string;
      title: string;
      sub: string;
      note: string;
      cta: string;
    }[];
  };
  lottery: {
    eyebrow: string;
    heading: string;
    subheading: string;
    revealLabel: string;
    revealBackLabel: string;
    cta: string;
    gifts: {
      badge: string | null;
      price: string;
      title: string;
      items: string[];
    }[];
  };
  newYear: {
    heading: string;
    subheading: string;
    step1Title: string;
    step1Body: string;
    step2Title: string;
    cta: string;
    note: string;
    rates: { who: string; label: string; price: string; items: string[] }[];
  };
  massageBanner: {
    eyebrow: string;
    title: string;
    textBefore: string;
    codeword: string;
    textAfter: string;
    cta: string;
  };
  vip: {
    heading: string;
    subheading: string;
    vipBadge: string;
    cta: string;
    offers: {
      title: string;
      price: string;
      duration: string;
      description: string;
      items: string[];
      guestLabel: string;
      guestItems: string[];
      footnote: string;
    }[];
  };
  additionally: {
    heading: string;
    fromLabel: string;
    addons: { name: string }[];
  };
  salons: {
    heading: string;
    hoursLabel: string;
    cta: string;
    salons: { label: string; name: string; body: string; address: string }[];
  };
  footer: {
    links: string[];
    copyright: string;
    ageBadge: string;
    disclaimer: string;
  };
  ageGate: {
    title: string;
    text: string;
    yes: string;
    no: string;
    note: string;
  };
  vacancies: {
    eyebrow: string;
    heading: string;
    subheading: string;
    nameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    roleLabel: string;
    rolePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    optional: string;
    consent: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    errors: {
      required: string;
      phone: string;
      email: string;
      consent: string;
      server: string;
    };
  };
}

export const TRANSLATIONS: Record<LangCode, Translation> = {
  ru: {
    nav: {
      links: ["Сертификаты", "Lounge", "VIP", "Программы"],
      vacancies: "Вакансии",
      cta: "Записаться",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      phone: "+7 916 007-32-59",
    },
    hero: {
      slides: [
        {
          eyebrow: "Новогодние праздники со Снегурочками",
          title: "Подарочный сертификат",
          sub: "Лучший сюрприз на Новый год",
          note: "Работаем все праздники 24/7",
          cta: "Записаться",
        },
        {
          eyebrow: "Lounge-пространство",
          title: "Новогодняя вечеринка",
          sub: "Фуршет, музыка и тёплая компания",
          note: "Начните вечер в атмосферном пространстве",
          cta: "Заказать VIP-браслет",
        },
        {
          eyebrow: "Эксклюзивно на новогоднюю ночь",
          title: "Три Короля",
          sub: "Приватная программа с тремя Снегурочками",
          note: "Доступно только по предварительной записи",
          cta: "Подробнее",
        },
      ],
    },
    lottery: {
      eyebrow: "С 15 декабря по 15 января вас ждёт",
      heading: "Марафон подарков",
      subheading: "Какой подарок ждёт именно вас — нажмите на карточку",
      revealLabel: "Подарок",
      revealBackLabel: "Что внутри",
      cta: "Записаться",
      gifts: [
        {
          badge: null,
          price: "Для программ от 10 000 ₽",
          title: "Подарки от 10 000 ₽",
          items: [
            "Шампанское или настойка",
            "15 минут к программе",
            "2 релакс",
          ],
        },
        {
          badge: "Выгоднее",
          price: "Для программ от 20 000 ₽ и более",
          title: "Подарки от 20 000 ₽",
          items: [
            "Шампанское или настойка",
            "30 минут к программе",
            "15 минут аквапенного массажа",
            "15 минут сауна или хамам",
            "Скидка 50% на вторую девушку",
          ],
        },
      ],
    },
    newYear: {
      heading: "Новогодняя вечеринка",
      subheading: "Начните вечер в атмосферном Lounge-пространстве",
      step1Title: "Вас ждёт",
      step1Body:
        "Фуршет с разнообразными закусками, декором и лёгкой атмосферой. Приятная компания и тёплый приём — от входа до финала вечера.",
      step2Title: "Тарифы на отдых в Lounge-зоне",
      cta: "Заказать VIP-браслет",
      note: "Напитки, которых нет в фуршете, заказываются в баре отдельно. В программах «Три Короля» посещение Lounge-зоны уже входит в стоимость.",
      rates: [
        {
          who: "На одного человека",
          label: "Guest Pass · 60 мин",
          price: "10 000 ₽",
          items: [
            "60 минут в Lounge-зоне",
            "Фуршет: закуски и напитки из фуршета",
          ],
        },
        {
          who: "На одного человека",
          label: "Guest Pass · 120 мин",
          price: "18 000 ₽",
          items: [
            "120 минут в Lounge-зоне",
            "Фуршет: закуски и напитки из фуршета",
          ],
        },
        {
          who: "Компания до 3 человек",
          label: "Lounge Table · 60 мин",
          price: "25 000 ₽ на компанию",
          items: [
            "Отдельный стол на компанию до 3 человек",
            "60 минут в Lounge-зоне",
            "Фуршет: закуски и напитки из фуршета",
          ],
        },
      ],
    },
    massageBanner: {
      eyebrow: "Подарок к программе",
      title: "Массаж в 4 руки в подарок",
      textBefore: "К любой программе по кодовому слову «",
      codeword: "Снегурочка",
      textAfter: "»",
      cta: "Записаться",
    },
    vip: {
      heading: "В новогоднюю ночь вас ждут эксклюзивные предложения",
      subheading: "*доступны только по предварительной записи",
      vipBadge: "VIP",
      cta: "Подробнее",
      offers: [
        {
          title: "Три Короля",
          price: "100 000 ₽",
          duration: "180 минут · за программу",
          description:
            "Идеальный выбор для новогодней ночи: приватная комната, музыка, лёгкий фуршет и забота трёх Снегурочек — от тёплой встречи до расслабляющего финала.",
          items: [
            "120 минут вечеринки в Lounge-зоне или приватном пространстве",
            "Ваша музыка или наша подборка",
            "Фуршет: нарезки, канапе и «Оливье»",
            "Свечи, свет и новогодний декор",
            "В подарок бутылка игристого или паровой коктейль",
            "Тематический дресс-код по договорённости",
          ],
          guestLabel: "Массаж на каждого гостя",
          guestItems: [
            "Совместный душ до и после",
            "Разминка: разогрев, горячие полотенца, стоун-терапия",
            "Боди-массаж",
            "Нежные прикосновения",
            "Смена позиций и темпа",
            "Массаж Лингама",
          ],
          footnote:
            "*Дополнительная Снегурочка +33 333 ₽ за каждую (по запросу)",
        },
        {
          title: "Три Короля VIP",
          price: "198 000 ₽",
          duration: "180 минут · за программу",
          description:
            "Расширенная версия: увеличенный фуршет, приватная спа-зона и час массажа на каждого гостя.",
          items: [
            "120 минут вечеринки в Lounge-зоне или приватном пространстве",
            "Расширенный фуршет и праздничный декор",
            "Приватная спа-зона",
            "Бутылка игристого в подарок",
          ],
          guestLabel: "Массаж на каждого гостя",
          guestItems: [
            "Совместный душ до и после",
            "Аква-пенный массаж",
            "Скрабирование всего тела",
            "Разминка: разогрев, горячие полотенца, стоун-терапия",
            "Боди-массаж",
            "Нежные прикосновения",
            "Имитационные техники",
            "Техника «Клубничка»",
            "Массаж горячими апельсинами",
            "Поцелуи по телу",
            "Техники «Высшего пилотажа»",
          ],
          footnote:
            "*Дополнительная Снегурочка +66 666 ₽ за каждую (по запросу)",
        },
      ],
    },
    additionally: {
      heading: "Дополнительно в салоне",
      fromLabel: "от",
      addons: [
        { name: "Бар" },
        { name: "Еда" },
        { name: "Сауна" },
        { name: "Джакузи" },
      ],
    },
    salons: {
      heading: "Выберите салон",
      hoursLabel: "Открыты 24 часа.",
      cta: "Забронировать",
      salons: [
        {
          label: "SOHO",
          name: "SOHO",
          body: "Soho – знают толк в чувственных удовольствиях. Дизайнерские интерьеры, сауна, хамам не только для индивидуального посещения, но и для большой компании, продуманные программы и только самые красивые девушки столицы — всё это и не только вы найдете в центре Москвы, на Малом Харитоньевском переулке, рядом с метро Красные ворота. Ждём вас!",
          address: "Малый Харитоньевский переулок, 9/13 с5",
        },
        {
          label: "Barbie",
          name: "Barbie SPA",
          body: "Barbie – spa-салон для мужчин, которые знают толк в чувственных удовольствиях. Дизайнерские интерьеры, сауна, хамам не только для индивидуального посещения, но и для большой компании, продуманные программы и только самые красивые девушки столицы — всё это и не только вы найдете в центре Москвы. Ждём вас!",
          address: "Каланчевская 32/58 с1",
        },
        {
          label: "Imperium",
          name: "Imperium",
          body: "Империум - трёхэтажные апартаменты с джакузи, 3 саунами и 3 хаммамами в греческом стиле. Девушки встретят тебя в стильных нарядах греческих жриц. Империум - это возможность окунуться в мир, где любая фантазия станет реальностью! Самый центр Москвы в живописном районе Чистых Прудов - это современный олимп со всеми удобствами. Бесплатная парковка и работа 24 часа.",
          address: "Мясницкая улица, 41В",
        },
        {
          label: "Vanilia",
          name: "Vanilia",
          body: "Ванилия - трёхэтажное заведение с апартаментами от стандартных до VIP. На входе громкая музыка, ведь здесь никогда не спят и рады каждому! Девушек, как и вариантов отдыха, очень много. Вкусные кальяны и непередаваемая атмосфера. 3 индивидуальных хаммама и 1 большой для весёлой шумной компании гостей (до 15 человек). Для вашего удобства есть парковка. Открыты 24 часа.",
          address: "Лучников переулок, 7/4с5",
        },
        {
          label: "Небеса SPA",
          name: "Небеса SPA",
          body: "Небеса SPA — салон у метро Бауманская: красивые девушки, роскошная атмосфера и сервис под настроение — от мягкого релакса до ярких сценариев. Смежные комнаты для пар и компании, гидромассажные ванны, продуманные интерьеры и полная конфиденциальность. Работаем по записи: пн–чт с 21:00, пт–вс круглосуточно. Ждём вас!",
          address: "улица Фридриха Энгельса, 19",
        },
      ],
    },
    footer: {
      links: ["Сертификаты", "Lounge", "VIP", "Программы"],
      copyright:
        "© 2026. Сезонное предложение сети салонов. Не является услугой интимного характера. 18+",
      ageBadge: "18+",
      disclaimer: "СЕЗОННОЕ ПРЕДЛОЖЕНИЕ · НЕ ЯВЛЯЕТСЯ ИНТИМ-УСЛУГОЙ",
    },
    ageGate: {
      title: "Только для совершеннолетних",
      text: "Сайт содержит материалы, предназначенные для лиц старше 18 лет. Подтвердите свой возраст, чтобы продолжить.",
      yes: "Мне уже есть 18+",
      no: "Мне ещё нет 18",
      note: "Нажимая «Мне уже есть 18+», вы подтверждаете своё совершеннолетие и согласие с правилами сайта.",
    },
    vacancies: {
      eyebrow: "Работа в команде",
      heading: "Вакансии",
      subheading:
        "Оставьте заявку — мы свяжемся с вами, расскажем об условиях и ответим на вопросы.",
      nameLabel: "Имя",
      phoneLabel: "Телефон",
      emailLabel: "Email",
      roleLabel: "Интересующая роль",
      rolePlaceholder: "Например, администратор",
      messageLabel: "Дополнительная информация",
      messagePlaceholder: "Опыт работы, удобный график, удобное время для звонка",
      optional: "необязательно",
      consent:
        "Я согласен(на) с условиями обработки персональных данных и политикой конфиденциальности",
      submit: "Отправить заявку",
      submitting: "Отправляем…",
      successTitle: "Заявка отправлена",
      successBody: "Спасибо! Мы свяжемся с вами в ближайшее время.",
      sendAnother: "Отправить ещё одну",
      errors: {
        required: "Заполните это поле",
        phone: "Введите корректный номер телефона",
        email: "Введите корректный email",
        consent: "Необходимо согласие на обработку данных",
        server: "Не удалось отправить заявку. Попробуйте ещё раз.",
      },
    },
  },
  en: {
    nav: {
      links: ["Certificates", "Lounge", "VIP", "Programs"],
      vacancies: "Careers",
      cta: "Book now",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      phone: "+7 916 007-32-59",
    },
    hero: {
      slides: [
        {
          eyebrow: "New Year celebrations with the Snow Maidens",
          title: "Gift certificate",
          sub: "The best surprise for New Year",
          note: "Open all holidays, 24/7",
          cta: "Book now",
        },
        {
          eyebrow: "Lounge space",
          title: "New Year party",
          sub: "Buffet, music and warm company",
          note: "Start your evening in an atmospheric space",
          cta: "Order a VIP bracelet",
        },
        {
          eyebrow: "Exclusive for New Year's Eve",
          title: "Three Kings",
          sub: "A private program with three Snow Maidens",
          note: "Available by advance booking only",
          cta: "Learn more",
        },
      ],
    },
    lottery: {
      eyebrow: "From December 15 to January 15, a gift awaits you",
      heading: "Gift marathon",
      subheading: "Which gift is waiting for you — click the card",
      revealLabel: "Gift",
      revealBackLabel: "What's inside",
      cta: "Book now",
      gifts: [
        {
          badge: null,
          price: "For programs from 10,000 ₽",
          title: "Gifts from 10,000 ₽",
          items: [
            "Champagne or tincture",
            "15 minutes added to the program",
            "2 relax",
          ],
        },
        {
          badge: "Better value",
          price: "For programs from 20,000 ₽ and up",
          title: "Gifts from 20,000 ₽",
          items: [
            "Champagne or tincture",
            "30 minutes added to the program",
            "15 minutes of aqua-foam massage",
            "15 minutes in the sauna or hammam",
            "50% off the second girl",
          ],
        },
      ],
    },
    newYear: {
      heading: "New Year party",
      subheading: "Start your evening in an atmospheric lounge space",
      step1Title: "What awaits you",
      step1Body:
        "A buffet with a variety of snacks, décor and a light atmosphere. Pleasant company and a warm welcome — from the moment you arrive to the very end of the night.",
      step2Title: "Lounge zone rates",
      cta: "Order a VIP bracelet",
      note: "Drinks that are not part of the buffet are ordered at the bar. Three Kings programs already include the lounge.",
      rates: [
        {
          who: "Per person",
          label: "Guest Pass · 60 min",
          price: "10,000 ₽",
          items: ["60 minutes in the lounge", "Buffet snacks and buffet drinks"],
        },
        {
          who: "Per person",
          label: "Guest Pass · 120 min",
          price: "18,000 ₽",
          items: ["120 minutes in the lounge", "Buffet snacks and buffet drinks"],
        },
        {
          who: "Group of up to 3",
          label: "Lounge Table · 60 min",
          price: "25,000 ₽ for the group",
          items: [
            "A table for a group of up to 3",
            "60 minutes in the lounge",
            "Buffet snacks and buffet drinks",
          ],
        },
      ],
    },
    massageBanner: {
      eyebrow: "Gift with any program",
      title: "Free four-hand massage",
      textBefore: "With any program, using the code word “",
      codeword: "Snegurochka",
      textAfter: "”",
      cta: "Book now",
    },
    vip: {
      heading: "Exclusive offers await you on New Year's Eve",
      subheading: "*available by advance booking only",
      vipBadge: "VIP",
      cta: "Learn more",
      offers: [
        {
          title: "Three Kings",
          price: "100,000 ₽",
          duration: "180 minutes · for the program",
          description:
            "A private room, music, a light buffet and three Snow Maidens — from the welcome to the finale.",
          items: [
            "120 minutes in the lounge or a private room",
            "Your music or ours",
            "Buffet: cuts, canapés and Olivier salad",
            "Candles, light and New Year décor",
            "A bottle of sparkling wine or a steam cocktail, complimentary",
            "Themed dress code, by arrangement",
          ],
          guestLabel: "Massage for each guest",
          guestItems: [
            "Shared shower before and after",
            "Warm-up, hot towels, stone therapy",
            "Body massage",
            "Soft touch",
            "Changes of position and pace",
            "Lingam massage",
          ],
          footnote: "*An extra Snow Maiden is +33,333 ₽ each (on request)",
        },
        {
          title: "Three Kings VIP",
          price: "198,000 ₽",
          duration: "180 minutes · for the program",
          description:
            "A larger buffet, a private spa zone and one hour of massage for each guest.",
          items: [
            "120 minutes in the lounge or a private room",
            "Extended buffet and festive décor",
            "Private spa zone",
            "A complimentary bottle of sparkling wine",
          ],
          guestLabel: "Massage for each guest",
          guestItems: [
            "Shared shower before and after",
            "Aqua-foam massage",
            "Full-body scrub",
            "Warm-up, hot towels, stone therapy",
            "Body massage",
            "Soft touch",
            "Imitation techniques",
            "Strawberry technique",
            "Hot orange massage",
            "Body kisses",
            "Advanced techniques",
          ],
          footnote: "*An extra Snow Maiden is +66,666 ₽ each (on request)",
        },
      ],
    },
    additionally: {
      heading: "Also available at the salon",
      fromLabel: "from",
      addons: [
        { name: "Bar" },
        { name: "Food" },
        { name: "Sauna" },
        { name: "Jacuzzi" },
      ],
    },
    salons: {
      heading: "Choose a salon",
      hoursLabel: "Open 24 hours.",
      cta: "Book now",
      salons: [
        {
          label: "SOHO",
          name: "SOHO",
          body: "Soho knows a thing or two about sensual pleasures. Designer interiors, a sauna and hammam for both individual guests and larger groups, thoughtfully designed programs and only the most beautiful girls in the capital — all this and more await you in the centre of Moscow, on Maly Kharitonyevsky Lane, right by Krasnye Vorota metro station. We look forward to seeing you!",
          address: "Maly Kharitonyevsky Lane, 9/13 building 5, Moscow",
        },
        {
          label: "Barbie",
          name: "Barbie SPA",
          body: "Barbie is a spa salon for men who know a thing or two about sensual pleasures. Designer interiors, a sauna and hammam for both individual guests and larger groups, thoughtfully designed programs and only the most beautiful girls in the capital — all this and more await you in the centre of Moscow. We look forward to seeing you!",
          address: "Kalanchevskaya St. 32/58 building 1, Moscow",
        },
        {
          label: "Imperium",
          name: "Imperium",
          body: "Imperium is a three-storey suite with a jacuzzi, 3 saunas and 3 hammams in a Greek style. The girls will greet you dressed as stylish Greek priestesses. Imperium is your chance to step into a world where any fantasy becomes reality! Right in the heart of Moscow, in the picturesque Chistye Prudy area, it's a modern Olympus with every comfort. Free parking and open 24 hours.",
          address: "Myasnitskaya St. 41B, Moscow",
        },
        {
          label: "Vanilia",
          name: "Vanilia",
          body: "Vanilia is a three-storey venue with suites ranging from standard to VIP. Loud music greets you at the door, because here the party never sleeps and everyone is welcome! There's no shortage of girls or ways to unwind. Delicious hookahs and an unforgettable atmosphere. 3 individual hammams plus 1 large one for a lively group of guests (up to 15 people). Parking available for your convenience. Open 24 hours.",
          address: "Luchnikov Lane, 7/4 building 5, Moscow",
        },
        {
          label: "Nebesa SPA",
          name: "Nebesa SPA",
          body: "Nebesa SPA is near Baumanskaya metro: beautiful girls, a luxurious atmosphere and programs tailored to your mood — from soft relax to brighter scenarios. Adjoining rooms for couples and groups, hydro-massage baths, carefully designed interiors and full confidentiality. By appointment: Mon–Thu from 21:00, Fri–Sun around the clock. We look forward to seeing you!",
          address: "Friedrich Engels St. 19, Moscow",
        },
      ],
    },
    footer: {
      links: ["Certificates", "Lounge", "VIP", "Programs"],
      copyright:
        "© 2026. A seasonal offer from our salon network. Not an intimate service. 18+",
      ageBadge: "18+",
      disclaimer: "SEASONAL OFFER · NOT AN INTIMATE SERVICE",
    },
    ageGate: {
      title: "Adults only",
      text: "This site contains content intended for people aged 18 and over. Confirm your age to continue.",
      yes: "I am 18+",
      no: "I am under 18",
      note: "By tapping “I am 18+”, you confirm that you are of legal age and agree to the site rules.",
    },
    vacancies: {
      eyebrow: "Join our team",
      heading: "Careers",
      subheading:
        "Leave an application — we'll get in touch, tell you about the terms and answer your questions.",
      nameLabel: "Name",
      phoneLabel: "Phone",
      emailLabel: "Email",
      roleLabel: "Role of interest",
      rolePlaceholder: "For example, administrator",
      messageLabel: "Additional information",
      messagePlaceholder: "Work experience, preferred schedule, best time to call",
      optional: "optional",
      consent:
        "I agree to the terms of personal data processing and the privacy policy",
      submit: "Submit application",
      submitting: "Sending…",
      successTitle: "Application sent",
      successBody: "Thank you! We'll get in touch with you shortly.",
      sendAnother: "Send another",
      errors: {
        required: "Please fill in this field",
        phone: "Please enter a valid phone number",
        email: "Please enter a valid email",
        consent: "Consent to data processing is required",
        server: "Couldn't send the application. Please try again.",
      },
    },
  },
  cn: {
    nav: {
      links: ["礼品卡", "休闲区", "VIP", "项目"],
      vacancies: "招聘",
      cta: "立即预约",
      openMenu: "打开菜单",
      closeMenu: "关闭菜单",
      phone: "+7 916 007-32-59",
    },
    hero: {
      slides: [
        {
          eyebrow: "与雪姑娘共度新年庆典",
          title: "礼品卡",
          sub: "新年最佳惊喜",
          note: "节日期间24小时营业",
          cta: "立即预约",
        },
        {
          eyebrow: "休闲空间",
          title: "新年派对",
          sub: "自助餐、音乐与温馨陪伴",
          note: "在氛围空间中开启夜晚",
          cta: "预订VIP手环",
        },
        {
          eyebrow: "跨年之夜限定",
          title: "三王之夜",
          sub: "与三位雪姑娘的私人项目",
          note: "仅限提前预约",
          cta: "了解更多",
        },
      ],
    },
    lottery: {
      eyebrow: "12月15日至1月15日期间，惊喜好礼等您来",
      heading: "礼物马拉松",
      subheading: "点击卡片，揭晓属于您的礼物",
      revealLabel: "礼物",
      revealBackLabel: "礼物详情",
      cta: "立即预约",
      gifts: [
        {
          badge: null,
          price: "适用于10,000卢布及以上项目",
          title: "10,000卢布起礼遇",
          items: ["香槟或配制酒", "项目加15分钟", "2次放松"],
        },
        {
          badge: "超值",
          price: "适用于20,000卢布及以上项目",
          title: "20,000卢布起礼遇",
          items: [
            "香槟或配制酒",
            "项目加30分钟",
            "15分钟水摩泡沫按摩",
            "15分钟桑拿或土耳其浴室",
            "第二位女孩半价",
          ],
        },
      ],
    },
    newYear: {
      heading: "新年派对",
      subheading: "在氛围休闲空间中开启夜晚",
      step1Title: "为您呈现",
      step1Body:
        "丰富多样的自助餐点、精美装饰与轻松氛围。愉悦的陪伴与热情的接待——从入场到夜晚结束，始终如一。",
      step2Title: "休闲区价目表",
      cta: "预订VIP手环",
      note: "自助餐以外的饮品在酒吧另点。「三王之夜」已包含休闲区。",
      rates: [
        {
          who: "每位客人",
          label: "宾客通行证 · 60分钟",
          price: "10,000 ₽",
          items: ["休闲区60分钟", "自助餐小食和自助餐饮品"],
        },
        {
          who: "每位客人",
          label: "宾客通行证 · 120分钟",
          price: "18,000 ₽",
          items: ["休闲区120分钟", "自助餐小食和自助餐饮品"],
        },
        {
          who: "最多3人同行",
          label: "休闲卡座 · 60分钟",
          price: "25,000 ₽ / 一桌",
          items: ["最多3人一桌", "休闲区60分钟", "自助餐小食和自助餐饮品"],
        },
      ],
    },
    massageBanner: {
      eyebrow: "任意项目附赠礼遇",
      title: "免费四手按摩",
      textBefore: "任意项目，凭暗号“",
      codeword: "Snegurochka",
      textAfter: "”",
      cta: "立即预约",
    },
    vip: {
      heading: "跨年之夜，专属礼遇等您体验",
      subheading: "*仅限提前预约",
      vipBadge: "VIP",
      cta: "了解更多",
      offers: [
        {
          title: "三王之夜",
          price: "100,000 ₽",
          duration: "180分钟 · 整个项目",
          description: "私人房间、音乐、简餐，三位雪姑娘从迎接到结束全程陪伴。",
          items: [
            "休闲区或私人空间120分钟",
            "自选音乐或我们的歌单",
            "自助餐：拼盘、小食和俄式沙拉",
            "蜡烛、灯光和新年布置",
            "赠送一瓶起泡酒或蒸汽鸡尾酒",
            "主题着装可另行约定",
          ],
          guestLabel: "每位宾客的按摩",
          guestItems: [
            "项目前后共同淋浴",
            "热身、热毛巾、热石",
            "身体按摩",
            "轻柔抚触",
            "体位和节奏变化",
            "灵伽按摩",
          ],
          footnote: "*额外一位雪姑娘 +33,333 ₽（预约）",
        },
        {
          title: "三王之夜 VIP",
          price: "198,000 ₽",
          duration: "180分钟 · 整个项目",
          description: "更丰盛的自助餐、私人水疗区，每位宾客一小时按摩。",
          items: [
            "休闲区或私人空间120分钟",
            "升级自助餐和节日布置",
            "私人水疗区",
            "赠送一瓶起泡酒",
          ],
          guestLabel: "每位宾客的按摩",
          guestItems: [
            "项目前后共同淋浴",
            "水摩泡沫按摩",
            "全身磨砂",
            "热身、热毛巾、热石",
            "身体按摩",
            "轻柔抚触",
            "模仿技法",
            "草莓技法",
            "热橙按摩",
            "身体亲吻",
            "进阶技法",
          ],
          footnote: "*额外一位雪姑娘 +66,666 ₽（预约）",
        },
      ],
    },
    additionally: {
      heading: "会所增值服务",
      fromLabel: "起",
      addons: [
        { name: "酒吧" },
        { name: "餐食" },
        { name: "桑拿" },
        { name: "按摩浴缸" },
      ],
    },
    salons: {
      heading: "选择会所",
      hoursLabel: "24小时营业。",
      cta: "立即预订",
      salons: [
        {
          label: "SOHO",
          name: "SOHO",
          body: "Soho深谙感官愉悦之道。设计感十足的空间、桑拿房和土耳其浴室，既可单人体验，也可多人共享；精心设计的项目，以及首都最美丽的女孩们——这一切，尽在莫斯科市中心、靠近红门地铁站的小哈里托尼耶夫斯基巷恭候您的光临！",
          address: "Maly Kharitonyevsky Lane, 9/13号5栋，莫斯科",
        },
        {
          label: "Barbie",
          name: "Barbie SPA",
          body: "Barbie是一家专为深谙感官愉悦之道的男士打造的水疗会所。设计感十足的空间、桑拿房和土耳其浴室，既可单人体验，也可多人共享；精心设计的项目，以及首都最美丽的女孩们——这一切，尽在莫斯科市中心恭候您的光临！",
          address: "Kalanchevskaya大街32/58号1栋，莫斯科",
        },
        {
          label: "Imperium",
          name: "Imperium",
          body: "Imperium是一栋三层公寓式会所，配备按摩浴缸、3间桑拿房和3间希腊风格土耳其浴室。女孩们将身着时尚希腊女祭司服饰迎接您的到来。Imperium带您步入一个任何幻想皆可成真的世界！坐落于莫斯科市中心风景如画的净水塘地区，如同一座设施齐全的现代奥林匹斯山。提供免费停车，24小时营业。",
          address: "Myasnitskaya大街41B号，莫斯科",
        },
        {
          label: "Vanilia",
          name: "Vanilia",
          body: "Vanilia是一栋三层场所，房型从标准间到VIP套房一应俱全。刚进门就能听到动感音乐——这里派对永不停歇，欢迎每一位客人！女孩众多，放松方式也丰富多样。美味水烟与难忘氛围相得益彰。设有3间独立土耳其浴室，另有1间大型浴室可供热闹的团体客人（最多15人）使用。设有停车场，方便您的出行。24小时营业。",
          address: "Luchnikov巷7/4号5栋，莫斯科",
        },
        {
          label: "Nebesa SPA",
          name: "Nebesa SPA",
          body: "Nebesa SPA位于鲍曼站附近：美丽的女孩、奢华氛围，以及按心情定制的项目——从柔和放松到更精彩的场景。为情侣与团体准备的相邻房间、水疗按摩浴缸、精心设计的空间与完全保密。需预约：周一至周四自21:00起，周五至周日全天营业。恭候您的光临！",
          address: "弗里德里希·恩格斯大街19号，莫斯科",
        },
      ],
    },
    footer: {
      links: ["礼品卡", "休闲区", "VIP", "项目"],
      copyright:
        "© 2026年。本会所网络季节性优惠活动。不涉及任何亲密性质服务。18+",
      ageBadge: "18+",
      disclaimer: "季节性优惠 · 不涉及亲密服务",
    },
    ageGate: {
      title: "仅限成年人",
      text: "本网站包含面向 18 岁及以上用户的内容。请确认您的年龄后继续。",
      yes: "我已满 18 岁",
      no: "我未满 18 岁",
      note: "点击「我已满 18 岁」即表示您确认已成年并同意本站规则。",
    },
    vacancies: {
      eyebrow: "加入我们的团队",
      heading: "招聘",
      subheading: "请留下您的申请——我们将与您联系，介绍工作条件并解答您的问题。",
      nameLabel: "姓名",
      phoneLabel: "电话",
      emailLabel: "电子邮箱",
      roleLabel: "意向职位",
      rolePlaceholder: "例如：管理员",
      messageLabel: "补充信息",
      messagePlaceholder: "工作经验、期望的工作时间、方便接听电话的时间",
      optional: "选填",
      consent: "我同意个人数据处理条款及隐私政策",
      submit: "提交申请",
      submitting: "正在提交…",
      successTitle: "申请已提交",
      successBody: "谢谢！我们会尽快与您联系。",
      sendAnother: "再提交一份",
      errors: {
        required: "请填写此项",
        phone: "请输入有效的电话号码",
        email: "请输入有效的电子邮箱",
        consent: "请同意个人数据处理条款",
        server: "提交失败，请重试。",
      },
    },
  },
};
