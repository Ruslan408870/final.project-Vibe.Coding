// Словарь интерфейса и автоматический выбор языка по стране.
(() => {
  const languages = ["ru", "en", "kk", "tr", "uz", "de", "es", "fr", "ar"];
  const countryLanguages = {
    KZ: "kk", RU: "ru", BY: "ru", TR: "tr", UZ: "uz", DE: "de", AT: "de",
    ES: "es", FR: "fr", EG: "ar", AE: "ar", SA: "ar", US: "en", GB: "en",
  };
  const translations = {
    en: {
      pageTitle: "VitaLife — a place to feel good",
      metaDescription: "VitaLife wellness club for training, recovery and wellbeing.",
      skip: "Skip to content", logoHome: "VitaLife — home", chooseCity: "Choose a city",
      menuOpen: "Open menu", menuClose: "Close menu", navLabel: "Main navigation",
      navAbout: "About", navServices: "Services", navTrainers: "Trainers", navSchedule: "Schedule",
      navPrices: "Prices", navContacts: "Contacts", navBook: "Book a visit",
      heroEyebrow: "Space for your energy", heroTitle: "VitaLife in", heroCityDefault: "your city",
      your: "Your", timeForYou: "time for yourself",
      heroCopy: "Train, recover and find balance in one place. Start taking care of yourself with joy.",
      trialButton: "Try a session", scheduleButton: "View schedule", heroNote: "Over 2,400 people have chosen VitaLife",
      scrollAbout: "Scroll to About", aboutEyebrow: "VitaLife — more than fitness",
      aboutTitle: "A place where self-care becomes a habit",
      aboutCopy: "We created a space where it is easy to reach your goals. Modern equipment, attentive professionals and an atmosphere you will want to return to.",
      allServices: "Explore all services", statsLabel: "VitaLife in numbers", statYears: "years caring for your health",
      statTrainers: "certified trainers", statClients: "happy members", statStudios: "spaces to work out",
      servicesEyebrow: "Choose what suits you", servicesTitle: "Everything for movement and recovery",
      servicesCopy: "Find the format that suits you — or try something new.",
      svcGym: "Gym", svcGymText: "Cardio zone and equipment for every goal",
      svcPool: "Swimming pool", svcPoolText: "25 metres for swimming and water workouts",
      svcGroup: "Group classes", svcGroupText: "Energising classes for every fitness level",
      svcYoga: "Yoga and Pilates", svcYogaText: "Balance body, breath and mind",
      svcCrossfit: "CrossFit", svcCrossfitText: "Functional training to build strength",
      svcSpa: "SPA and sauna", svcSpaText: "Recovery and a refreshing reset",
      svcMassage: "Massage", svcMassageText: "Professional care and relaxation",
      svcPersonal: "Personal training", svcPersonalText: "A personal plan and a trainer's support",
      svcNutrition: "Nutrition consultation", svcNutritionText: "Nutrition that supports your goals",
      svcKids: "Kids fitness", svcKidsText: "Healthy activity and the joy of movement",
      bookService: "Book this service",
      trainersEyebrow: "The VitaLife team", trainersTitle: "Your trainers, your support",
      meetTrainer: "Meet the team", roleYoga: "Yoga and Pilates", roleStrength: "Strength training",
      roleFunctional: "Functional training", roleSwim: "Swimming and aqua fitness", experience: "Experience: {years} years",
      trainerAnnaAlt: "Trainer Anna Morozova", trainerMaximAlt: "Trainer Maxim Orlov",
      trainerElenaAlt: "Trainer Elena Savina", trainerIlyaAlt: "Trainer Ilya Kovalev",
      scheduleEyebrow: "Plan with pleasure", scheduleTitle: "Class schedule", filterLabel: "Category",
      filterAria: "Filter schedule by category", filterAll: "All classes", filterYoga: "Yoga",
      filterStrength: "Strength", filterCardio: "Cardio", filterPool: "Pool", time: "Time",
      dayMon: "Monday", dayTue: "Tuesday", dayWed: "Wednesday", dayThu: "Thursday", dayFri: "Friday",
      classYogaFlow: "Yoga flow", classFunctional: "Functional training", classMorningYoga: "Morning yoga",
      classCycle: "Cycle", classStrong: "Strong body", classAqua: "Aqua fitness", classPilates: "Pilates",
      classDance: "Dance mix", classSwimFree: "Open swim", classStrengthMix: "Strength mix",
      classCross: "Cross training", classInterval: "Interval training", classBackYoga: "Back care yoga",
      classSwim: "Swimming", room: "Studio {number}", poolRoom: "Pool", coachAnna: "Anna",
      coachMaxim: "Maxim", coachElena: "Elena", coachDenis: "Denis", coachOlga: "Olga",
      coachIlya: "Ilya", coachTrainer: "Trainer", coachPavel: "Pavel",
      scheduleNote: "* Schedule may change. Please confirm class availability with reception.",
      pricingEyebrow: "Choose your pace", pricingTitle: "Memberships and prices",
      pricingCopy: "Everything you need to feel good — in one membership.",
      planBasic: "Basic", planStandard: "Standard", planPremium: "Premium",
      planBasicDesc: "For independent workouts", planStandardDesc: "A balance of training and rest",
      planPremiumDesc: "The ultimate way to care for yourself", popular: "POPULAR",
      month: " / month", featureGym: "Gym", featureCardio: "Cardio zone",
      featureIntro: "Introductory training", featurePoolGroup: "Pool and group classes",
      featureGymAny: "Unlimited gym access", featurePoolSauna: "Pool and sauna",
      featureAllGroups: "All group classes", featureOneSession: "1 personal training session",
      featureStandard: "Everything in Standard", featureFourSessions: "4 personal training sessions",
      featureMassage: "1 massage per month", featureGuest: "A guest visit for a friend",
      choosePlan: "Choose plan", pricingFoot: "Your first visit is free. ",
      pricingLink: "Book a trial session →", galleryEyebrow: "Take a look inside",
      galleryTitle: "The VitaLife space", galleryCopy: "Bright studios, modern equipment and a place to feel at home.",
      enlargeGym: "Enlarge gym photo", enlargeYoga: "Enlarge yoga photo", enlargePool: "Enlarge pool photo",
      enlargeWorkout: "Enlarge workout photo", enlargeSpa: "Enlarge lounge photo",
      gymAlt: "Spacious gym with modern equipment", yogaAlt: "Yoga class in a bright studio",
      poolAlt: "Wellness centre swimming pool", workoutAlt: "Group class workout", spaAlt: "Comfortable recovery lounge",
      reviewsEyebrow: "Stories from our members", reviewsTitle: "Feeling good speaks for itself",
      previousReview: "Previous review", nextReview: "Next review", selectReview: "Select a review",
      stars: "5 out of 5 stars", memberTwoYears: "Member for 2 years", memberOneYear: "Member for 1 year",
      memberEightMonths: "Member for 8 months",
      reviewOne: "“At VitaLife I finally found balance: workouts energise me, while the pool and sauna help me recover. The atmosphere is warm and the team is wonderful!”",
      reviewTwo: "“My trainer made a programme for me, and for the first time I exercise regularly without feeling forced. The schedule is convenient and the gym is great.”",
      reviewThree: "“I do yoga and Pilates, and my daughter attends kids fitness. They truly care about people here, and every visit feels special.”",
      trialEyebrow: "The first step is yours", trialTitle: "Try VitaLife for free",
      trialCopy: "Leave your details and our team will help you find a convenient time and answer your questions.",
      trialPerkOne: "No payment or commitment", trialPerkTwo: "Meet your trainer and explore the club",
      trialFormTitle: "Book a trial session", trialFormCopy: "Fill in the form and we will contact you",
      branch: "Branch:", chooseCity: "choose a city", chooseCountry: "choose a country",
      streetGreen: "Green Avenue", streetPark: "Park Street", streetHealth: "Wellness Avenue", streetForest: "Forest Street",
      branchName: "VitaLife {city}", closeLocation: "Close location selection",
      yourName: "Your name", phone: "Phone number", direction: "Activity", selectOption: "Choose an option",
      namePlaceholder: "For example, Anna", phonePlaceholder: "International phone number",
      directionGym: "Gym", directionPool: "Swimming pool", directionYoga: "Yoga and Pilates",
      directionGroup: "Group classes", directionKids: "Kids fitness", directionAdvice: "I need advice",
      convenientDate: "Preferred date", comment: "Comment", optional: "(optional)",
      commentPlaceholder: "A convenient time or any requests", submitTrial: "Book a session",
      privacy: "By submitting, you agree to the processing of your personal data.",
      formSuccess: "Thank you! Your request has been received. We will contact you soon.",
      errName: "Enter your name (at least 2 characters).", errPhone: "Enter a valid phone number.",
      errDirection: "Choose an activity.", errDate: "Choose {date} or a later date.",
      faqEyebrow: "It's simple", faqTitle: "Frequently asked questions",
      faqCopy: "Didn't find an answer? Call us — we're happy to help.",
      faqQ1: "What should I bring to my first session?",
      faqA1: "Bring comfortable sportswear, clean shoes and a water bottle. For the pool, bring swimwear, a cap and flip-flops. Towels are available at the club.",
      faqQ2: "Can I come without booking?",
      faqA2: "You can visit the gym during opening hours. Please book group classes and personal training in advance to secure your place.",
      faqQ3: "Is there a trial session?",
      faqA3: "Yes! Your first visit is free. Send a request on the website or call us to choose an activity and time.",
      faqQ4: "Are classes suitable for beginners?",
      faqA4: "Of course. Trainers will find a comfortable level and help you get started. You can begin with an introductory workout.",
      faqQ5: "Can I freeze my membership?",
      faqA5: "Standard and Premium memberships include a free freeze. The duration depends on your plan — ask reception for details.",
      faqQ6: "Is there parking nearby?",
      faqA6: "Most clubs have parking or convenient public transport access. Reception can advise on getting to your selected city branch.",
      contactsEyebrow: "We look forward to seeing you", contactsTitle: "Find us",
      branchAddress: "Branch address", openingHours: "Opening hours", contactUs: "Contact us",
      hoursOne: "Mon–Fri: 06:00–23:00<br>Sat–Sun: 08:00–22:00",
      hoursTwo: "Mon–Fri: 06:30–22:30<br>Sat–Sun: 08:00–21:00",
      hoursThree: "Mon–Fri: 07:00–23:00<br>Sat–Sun: 08:00–22:00",
      socialVk: "VitaLife on VKontakte", socialTelegram: "VitaLife on Telegram", socialYoutube: "VitaLife on YouTube",
      mapAria: "Interactive map of the VitaLife branch", chooseMapCity: "Choose a city to see the branch map.",
      loadingMap: "Loading map…", mapUnavailable: "The map is unavailable. ",
      openMapAddress: "Open address on map", locateMe: "Find my location",
      buildRoute: "Get directions ↗", openMap: "Open map", mapApprox: "Exact city coordinates are unavailable; an approximate country centre is shown.",
      footerMotto: "Health is a way of life.<br>Start yours at VitaLife.", footerNav: "Navigation",
      footerInfo: "Information", footerContact: "Get in touch", footerBook: "Book a trial →",
      footerAddressDefault: "Address will be shown after choosing a city.",
      copyright: "© 2026 VitaLife. All rights reserved.", privacyLink: "Privacy policy",
      footerMade: "Made with care for you", backTop: "Back to top",
      lightboxLabel: "Photo viewer", closePhoto: "Close photo",
      locationEyebrow: "Your VitaLife nearby", locationTitle: "Where do you live?",
      locationIntro: "Choose a country and city to see your branch, map and prices.",
      country: "Country", city: "City", countryPlaceholder: "Start typing a country…",
      cityPlaceholder: "Enter a city name…", chooseCountryFirst: "Choose a country first",
      loadingCitiesPlaceholder: "Loading cities…", locationLoading: "Loading country list…",
      showBranch: "Show my branch", locateDialog: "Find my location",
      chooseBranch: "Choose a country and city to continue.",
      locationChosen: "Branch selected: {city}, {country}.",
      loadingCityList: "Loading cities for {country}…",
      citiesUnavailable: "The city list is temporarily unavailable. Choose a suggested city or enter a name.",
      chooseCityFromList: "Choose a city in {country} or enter it manually.",
      cityChosen: "City selected. Continue to show your branch and map.",
      chooseCityInList: "Choose a city from the {country} list.",
      chooseCountryFirstMessage: "Choose a country first.",
      confirmCity: "Choose “{city}” from the list to confirm the city.",
      findCity: "Searching for “{city}” on the map…",
      findOnMap: "Find “{city}” on map",
      cityNotFoundApprox: "Exact coordinates for “{city}” were not found. You can continue with an approximate country centre.",
      cityNotFound: "City “{city}” was not found. Check the spelling or choose it from the list.",
      cityFound: "City “{city}” found. You can show the branch on the map.",
      geocoderUnavailableApprox: "The location service is unavailable. You can continue with an approximate country centre.",
      geocoderUnavailable: "Could not find coordinates. Check your connection or choose a city from the list.",
      openingBranch: "Opening the VitaLife branch in {city}…",
      coordinatesUnavailable: "City coordinates are unavailable. Check the name and try again.",
      browserNoGeo: "Your browser does not support location detection.",
      detectingLocation: "Finding your location…",
      locationDetected: "Location found: {city}, {country}.",
      countryMissing: "Country was not found in the directory.",
      chooseLocationManually: "Could not find your city. Choose a country and city manually.",
      geoDenied: "Location access denied. Choose a country and city manually.",
      geoFailed: "Could not get your location. Check your device settings and try again.",
      countriesUnavailable: "The country list is temporarily unavailable. A popular-country list is available.",
      chooseCountryMessage: "Choose a country from the list or start typing its name.",
      countriesError: "Could not load the country list.",
      priceMonth: " / month",
      langLabel: "Language", langAuto: "Automatic",
    },
    ru: {
      pageTitle: "VitaLife — территория здоровья", skip: "Перейти к содержимому",
      metaDescription: "VitaLife — оздоровительный комплекс для тренировок, отдыха и заботы о себе.",
      logoHome: "VitaLife — на главную", chooseCity: "Выбрать город", menuOpen: "Открыть меню",
      menuClose: "Закрыть меню", navLabel: "Основная навигация", navAbout: "О комплексе",
      navServices: "Услуги", navTrainers: "Тренеры", navSchedule: "Расписание", navPrices: "Цены",
      navContacts: "Контакты", navBook: "Записаться", heroEyebrow: "Пространство для вашей энергии",
      heroTitle: "VitaLife в городе", heroCityDefault: "для вашей энергии",
      your: "Ваше", timeForYou: "время для себя",
      heroCopy: "Тренируйтесь, восстанавливайтесь и находите баланс в одном месте. Начните заботиться о себе с удовольствием.",
      trialButton: "Пробное занятие", scheduleButton: "Смотреть расписание", heroNote: "Более 2 400 человек уже выбрали VitaLife",
      scrollAbout: "Прокрутить к разделу «О комплексе»", aboutEyebrow: "VitaLife — больше, чем фитнес",
      aboutTitle: "Место, где забота о себе становится привычкой",
      aboutCopy: "Мы создали пространство, в котором легко двигаться к своим целям. Современное оборудование, команда внимательных профессионалов и атмосфера, в которую хочется возвращаться.",
      allServices: "Открыть все направления", statsLabel: "VitaLife в цифрах",
      statYears: "лет заботимся о здоровье", statTrainers: "сертифицированных тренеров",
      statClients: "довольных клиентов", statStudios: "пространств для тренировок",
      servicesEyebrow: "Выбирайте своё", servicesTitle: "Всё для движения и восстановления",
      servicesCopy: "Найдите формат, который подходит именно вам — или попробуйте что-то новое.",
      svcGym: "Тренажёрный зал", svcGymText: "Кардио-зона и оборудование для любых целей",
      svcPool: "Бассейн", svcPoolText: "25 метров для плавания и водных тренировок",
      svcGroup: "Групповые занятия", svcGroupText: "Энергичные классы на любой уровень подготовки",
      svcYoga: "Йога и пилатес", svcYogaText: "Гармония тела, дыхания и внутреннего баланса",
      svcCrossfit: "Кроссфит", svcCrossfitText: "Функциональные тренировки для сильных духом",
      svcSpa: "SPA и сауна", svcSpaText: "Восстановление и приятная перезагрузка",
      svcMassage: "Массаж", svcMassageText: "Профессиональный уход и расслабление",
      svcPersonal: "Персональные тренировки", svcPersonalText: "Индивидуальный план и поддержка тренера",
      svcNutrition: "Консультация диетолога", svcNutritionText: "Питание, которое помогает вашим целям",
      svcKids: "Детский фитнес", svcKidsText: "Здоровая активность и радость движения",
      bookService: "Записаться на услугу", trainersEyebrow: "Команда VitaLife",
      trainersTitle: "Ваши тренеры — ваша поддержка", meetTrainer: "Познакомиться лично",
      roleYoga: "Йога и пилатес", roleStrength: "Силовые тренировки",
      roleFunctional: "Функциональный тренинг", roleSwim: "Плавание и аквафитнес",
      experience: "Опыт: {years} лет", scheduleEyebrow: "Планируйте с удовольствием",
      trainerAnnaAlt: "Тренер Анна Морозова", trainerMaximAlt: "Тренер Максим Орлов",
      trainerElenaAlt: "Тренер Елена Савина", trainerIlyaAlt: "Тренер Илья Ковалёв",
      scheduleTitle: "Расписание занятий", filterLabel: "Направление", filterAria: "Фильтр расписания по направлению",
      filterAll: "Все занятия", filterYoga: "Йога", filterStrength: "Силовая", filterCardio: "Кардио",
      filterPool: "Бассейн", time: "Время", dayMon: "Понедельник", dayTue: "Вторник",
      dayWed: "Среда", dayThu: "Четверг", dayFri: "Пятница",
      classYogaFlow: "Йога flow", classFunctional: "Функциональная", classMorningYoga: "Утренняя йога",
      classCycle: "Cycle", classStrong: "Сильное тело", classAqua: "Аквафитнес",
      classPilates: "Пилатес", classDance: "Dance mix", classSwimFree: "Свободное плавание",
      classStrengthMix: "Силовой микс", classCross: "Cross training",
      classInterval: "Интервальный тренинг", classBackYoga: "Йога для спины", classSwim: "Плавание",
      room: "Зал {number}", poolRoom: "Бассейн", coachAnna: "Анна", coachMaxim: "Максим",
      coachElena: "Елена", coachDenis: "Денис", coachOlga: "Ольга", coachTrainer: "Тренер", coachIlya: "Илья", coachPavel: "Павел",
      scheduleNote: "* Расписание может меняться. Уточняйте доступность занятий у администратора.",
      pricingEyebrow: "Выберите свой ритм", pricingTitle: "Абонементы и цены",
      pricingCopy: "Всё необходимое для хорошего самочувствия — в одном абонементе.",
      planBasic: "Базовый", planStandard: "Стандарт", planPremium: "Премиум",
      planBasicDesc: "Для самостоятельных тренировок", planStandardDesc: "Баланс тренировок и отдыха",
      planPremiumDesc: "Максимум заботы о себе", popular: "ПОПУЛЯРНЫЙ", month: " / месяц",
      featureGym: "Тренажёрный зал", featureCardio: "Кардио-зона", featureIntro: "Вводная тренировка",
      featurePoolGroup: "Бассейн и групповые занятия", featureGymAny: "Тренажёрный зал без ограничений",
      featurePoolSauna: "Бассейн и сауна", featureAllGroups: "Все групповые занятия",
      featureOneSession: "1 персональная тренировка", featureStandard: "Все возможности «Стандарт»",
      featureFourSessions: "4 персональные тренировки", featureMassage: "Массаж — 1 сеанс в месяц",
      featureGuest: "Гостевой визит для друга", choosePlan: "Выбрать тариф",
      pricingFoot: "Для новых гостей первое посещение — бесплатно. ", pricingLink: "Запишитесь на пробное занятие →",
      galleryEyebrow: "Загляните внутрь", galleryTitle: "Пространство VitaLife",
      galleryCopy: "Светлые залы, современное оборудование и место, где комфортно быть собой.",
      enlargeGym: "Увеличить фото тренажёрного зала", enlargeYoga: "Увеличить фото занятия йогой",
      enlargePool: "Увеличить фото бассейна", enlargeWorkout: "Увеличить фото тренировки",
      enlargeSpa: "Увеличить фото зоны отдыха", gymAlt: "Просторный тренажёрный зал с современным оборудованием",
      yogaAlt: "Занятие йогой в светлой студии", poolAlt: "Бассейн оздоровительного комплекса",
      workoutAlt: "Тренировка в зале групповых занятий", spaAlt: "Уютная зона отдыха и восстановления",
      reviewsEyebrow: "Истории наших гостей", reviewsTitle: "Хорошее самочувствие говорит само за себя",
      previousReview: "Предыдущий отзыв", nextReview: "Следующий отзыв", selectReview: "Выбрать отзыв",
      stars: "5 из 5 звёзд", memberTwoYears: "С нами 2 года", memberOneYear: "С нами 1 год",
      memberEightMonths: "С нами 8 месяцев",
      reviewOne: "«В VitaLife я наконец нашла баланс: тренировки заряжают, а бассейн и сауна помогают восстановиться. Очень тёплая атмосфера и классные специалисты!»",
      reviewTwo: "«Тренер помог составить программу, и я впервые занимаюсь регулярно без ощущения, что заставляю себя. Удобное расписание и отличный зал.»",
      reviewThree: "«Хожу на йогу и пилатес, а дочка — на детский фитнес. Здесь действительно думают о людях, и каждый визит становится маленьким праздником.»",
      trialEyebrow: "Первый шаг — за вами", trialTitle: "Попробуйте VitaLife бесплатно",
      trialCopy: "Оставьте заявку, и наш администратор поможет выбрать удобное время и ответит на вопросы.",
      trialPerkOne: "Без оплаты и обязательств", trialPerkTwo: "Знакомство с тренером и залом",
      trialFormTitle: "Записаться на пробное занятие", trialFormCopy: "Заполните форму — мы свяжемся с вами",
      branch: "Филиал:", chooseCity: "выберите город", chooseCountry: "выберите страну",
      streetGreen: "Зелёный проспект", streetPark: "улица Парковая", streetHealth: "проспект Здоровья", streetForest: "улица Лесная",
      branchName: "VitaLife {city}", closeLocation: "Закрыть окно выбора города",
      yourName: "Ваше имя", phone: "Номер телефона", direction: "Направление",
      namePlaceholder: "Например, Анна", phonePlaceholder: "Международный номер телефона",
      selectOption: "Выберите", directionGym: "Тренажёрный зал", directionPool: "Бассейн",
      directionYoga: "Йога и пилатес", directionGroup: "Групповые занятия",
      directionKids: "Детский фитнес", directionAdvice: "Хочу совет",
      convenientDate: "Удобная дата", comment: "Комментарий", optional: "(необязательно)",
      commentPlaceholder: "Удобное время или ваши пожелания", submitTrial: "Записаться на занятие",
      privacy: "Нажимая на кнопку, вы соглашаетесь с обработкой персональных данных.",
      formSuccess: "Спасибо! Заявка принята. Мы скоро с вами свяжемся.",
      errName: "Введите имя (не менее 2 символов).", errPhone: "Введите корректный номер телефона.",
      errDirection: "Выберите направление.", errDate: "Выберите дату не раньше {date}.",
      faqEyebrow: "Всё просто", faqTitle: "Частые вопросы",
      faqCopy: "Не нашли ответ? Позвоните нам — с удовольствием поможем.",
      faqQ1: "Что взять с собой на первое занятие?",
      faqA1: "Возьмите удобную спортивную форму, чистую обувь и бутылку воды. Для бассейна понадобятся купальник или плавки, шапочка и сланцы. Полотенце выдадим на месте.",
      faqQ2: "Можно ли прийти без записи?",
      faqA2: "В тренажёрный зал можно прийти в часы работы клуба. На групповые занятия и персональные тренировки лучше записаться заранее — так мы гарантируем для вас место.",
      faqQ3: "Есть ли пробное занятие?",
      faqA3: "Да! Первое посещение комплекса бесплатно. Оставьте заявку на сайте или позвоните нам, чтобы выбрать направление и удобное время.",
      faqQ4: "Подойдут ли занятия новичкам?",
      faqA4: "Конечно. Тренеры подберут комфортный уровень нагрузки и помогут освоиться. Для начала можно записаться на вводную тренировку.",
      faqQ5: "Как заморозить абонемент?",
      faqA5: "В абонементах «Стандарт» и «Премиум» доступна бесплатная заморозка. Условия и количество дней зависят от срока абонемента — уточните детали у администратора.",
      faqQ6: "Есть ли парковка рядом с клубом?",
      faqA6: "У большинства филиалов есть парковка или удобный доступ к общественному транспорту. Точную схему проезда для выбранного города подскажет администратор.",
      contactsEyebrow: "Будем рады встрече", contactsTitle: "Как нас найти",
      branchAddress: "Адрес филиала", openingHours: "График работы", contactUs: "Свяжитесь с нами",
      hoursOne: "Пн–Пт: 06:00–23:00<br>Сб–Вс: 08:00–22:00",
      hoursTwo: "Пн–Пт: 06:30–22:30<br>Сб–Вс: 08:00–21:00",
      hoursThree: "Пн–Пт: 07:00–23:00<br>Сб–Вс: 08:00–22:00",
      socialVk: "VitaLife во ВКонтакте", socialTelegram: "VitaLife в Telegram", socialYoutube: "VitaLife на YouTube",
      mapAria: "Интерактивная карта филиала VitaLife", chooseMapCity: "Выберите город, чтобы увидеть карту филиала.",
      loadingMap: "Загружаем карту…", mapUnavailable: "Карта сейчас недоступна. ",
      openMapAddress: "Открыть адрес на карте", locateMe: "Определить моё местоположение",
      buildRoute: "Построить маршрут ↗", openMap: "Открыть карту",
      mapApprox: "Точные координаты города недоступны; отмечен приблизительный центр страны.",
      footerMotto: "Здоровье — это ваш стиль жизни.<br>Начните его в VitaLife.",
      footerNav: "Навигация", footerInfo: "Информация", footerContact: "Мы на связи",
      footerAddressDefault: "Адрес появится после выбора города.",
      footerBook: "Записаться на пробное →", copyright: "© 2026 VitaLife. Все права защищены.",
      privacyLink: "Политика конфиденциальности", footerMade: "Сделано с заботой о вас",
      backTop: "Наверх", lightboxLabel: "Просмотр фотографии", closePhoto: "Закрыть фотографию",
      locationEyebrow: "Ваш VitaLife рядом", locationTitle: "Где вы живёте?",
      locationIntro: "Выберите страну и город — покажем адрес вашего филиала, карту и цены.",
      country: "Страна", city: "Город", countryPlaceholder: "Начните вводить страну…",
      cityPlaceholder: "Введите название города…", chooseCountryFirst: "Сначала выберите страну",
      loadingCitiesPlaceholder: "Загружаем города…", locationLoading: "Загружаем список стран…",
      showBranch: "Показать мой филиал", locateDialog: "Определить моё местоположение",
      chooseBranch: "Выберите страну и город, чтобы продолжить.",
      locationChosen: "Выбран филиал: {city}, {country}.",
      loadingCityList: "Загружаем города: {country}…",
      citiesUnavailable: "Список городов временно недоступен. Выберите город из резерва или введите название вручную.",
      chooseCityFromList: "Выберите город из списка «{country}» или введите его вручную.",
      cityChosen: "Город выбран. Нажмите кнопку, чтобы открыть филиал и карту.",
      chooseCityInList: "Выберите город из списка «{country}».", chooseCountryFirstMessage: "Сначала выберите страну.",
      confirmCity: "Выберите «{city}» в списке, чтобы подтвердить город.",
      findCity: "Ищем город «{city}» на карте…", findOnMap: "Найти «{city}» на карте",
      cityNotFoundApprox: "Точные координаты «{city}» не найдены. Можно продолжить с приблизительным центром страны.",
      cityNotFound: "Город «{city}» не найден. Проверьте написание или выберите его из списка.",
      cityFound: "Найден город «{city}». Можно показать филиал на карте.",
      geocoderUnavailableApprox: "Сервис координат недоступен. Можно продолжить с приблизительным центром страны.",
      geocoderUnavailable: "Не удалось найти координаты. Проверьте подключение или выберите город из списка.",
      openingBranch: "Открываем филиал VitaLife в городе {city}…",
      coordinatesUnavailable: "Координаты города пока недоступны. Проверьте название и попробуйте ещё раз.",
      browserNoGeo: "Браузер не поддерживает определение местоположения.",
      detectingLocation: "Определяем ваше местоположение…", locationDetected: "Местоположение определено: {city}, {country}.",
      countryMissing: "Страна не найдена в справочнике.",
      chooseLocationManually: "Не удалось определить город. Выберите страну и город вручную.",
      geoDenied: "Доступ к геолокации запрещён. Выберите страну и город вручную.",
      geoFailed: "Не удалось получить местоположение. Проверьте настройки устройства и попробуйте снова.",
      countriesUnavailable: "Список стран временно недоступен. Доступен резервный список популярных стран.",
      chooseCountryMessage: "Выберите страну из списка или начните вводить название.",
      countriesError: "Не удалось загрузить список стран.", priceMonth: " / месяц",
      langLabel: "Язык", langAuto: "Автоматически",
    },
    kk: {
      pageTitle: "VitaLife — денсаулық аумағы", skip: "Мазмұнға өту", chooseCity: "Қаланы таңдау",
      navAbout: "Кешен туралы", navServices: "Қызметтер", navTrainers: "Жаттықтырушылар",
      navSchedule: "Кесте", navPrices: "Бағалар", navContacts: "Байланыс", navBook: "Жазылу",
      heroEyebrow: "Қуатыңызға арналған кеңістік", heroTitle: "VitaLife қаласында",
      heroCityDefault: "қуатыңыз үшін", trialButton: "Сынақ жаттығуы",
      scheduleButton: "Кестені көру", aboutTitle: "Өзіңізге қамқорлық әдетке айналатын орын",
      aboutEyebrow: "VitaLife — фитнестен де артық", allServices: "Барлық бағыттарды көру",
      servicesTitle: "Қозғалыс пен қалпына келуге арналғанның бәрі",
      servicesEyebrow: "Өзіңізге лайықтысын таңдаңыз", trainersEyebrow: "VitaLife командасы",
      scheduleTitle: "Жаттығу кестесі", filterLabel: "Бағыт", pricingTitle: "Жазылымдар мен бағалар",
      planBasic: "Базалық", planStandard: "Стандарт", planPremium: "Премиум",
      galleryTitle: "VitaLife кеңістігі", reviewsEyebrow: "Қонақтарымыздың әңгімелері",
      trialFormTitle: "Сынақ жаттығуына жазылу", yourName: "Атыңыз", phone: "Телефон нөмірі",
      direction: "Бағыт", convenientDate: "Қолайлы күн", comment: "Пікір",
      submitTrial: "Жаттығуға жазылу", faqTitle: "Жиі қойылатын сұрақтар",
      contactsTitle: "Бізді қалай табуға болады", branchAddress: "Филиал мекенжайы",
      openingHours: "Жұмыс уақыты", contactUs: "Бізбен байланысыңыз",
      locationTitle: "Қай жерде тұрасыз?", country: "Ел", city: "Қала",
      showBranch: "Филиалды көрсету", langLabel: "Тіл",
    },
    tr: {
      pageTitle: "VitaLife — sağlıklı yaşam alanı", skip: "İçeriğe geç", chooseCity: "Şehir seçin",
      navAbout: "Hakkımızda", navServices: "Hizmetler", navTrainers: "Eğitmenler",
      navSchedule: "Program", navPrices: "Fiyatlar", navContacts: "İletişim", navBook: "Randevu al",
      heroEyebrow: "Enerjiniz için bir alan", heroTitle: "VitaLife şehrinizde",
      heroCityDefault: "enerjiniz için", trialButton: "Deneme antrenmanı",
      scheduleButton: "Programı görüntüle", aboutTitle: "Kendinize iyi bakmanın alışkanlık olduğu yer",
      aboutEyebrow: "VitaLife — fitness'tan fazlası", allServices: "Tüm hizmetleri keşfedin",
      servicesTitle: "Hareket ve yenilenme için her şey", servicesEyebrow: "Size uygun olanı seçin",
      trainersEyebrow: "VitaLife ekibi", scheduleTitle: "Ders programı",
      filterLabel: "Kategori", pricingTitle: "Üyelikler ve fiyatlar",
      planBasic: "Temel", planStandard: "Standart", planPremium: "Premium",
      galleryTitle: "VitaLife alanı", reviewsEyebrow: "Üyelerimizin hikâyeleri",
      trialFormTitle: "Deneme dersi ayırtın", yourName: "Adınız", phone: "Telefon numarası",
      direction: "Aktivite", convenientDate: "Uygun tarih", comment: "Yorum",
      submitTrial: "Ders ayırtın", faqTitle: "Sık sorulan sorular",
      contactsTitle: "Bizi bulun", branchAddress: "Şube adresi", openingHours: "Çalışma saatleri",
      contactUs: "Bize ulaşın", locationTitle: "Nerede yaşıyorsunuz?",
      country: "Ülke", city: "Şehir", showBranch: "Şubemi göster", langLabel: "Dil",
    },
    uz: {
      pageTitle: "VitaLife — salomatlik maskani", skip: "Asosiy mazmunga o'tish",
      chooseCity: "Shaharni tanlang", navAbout: "Markaz haqida", navServices: "Xizmatlar",
      navTrainers: "Murabbiylar", navSchedule: "Jadval", navPrices: "Narxlar",
      navContacts: "Aloqa", navBook: "Yozilish", heroEyebrow: "Quvvatingiz uchun makon",
      heroTitle: "VitaLife shahringizda", heroCityDefault: "quvvatingiz uchun",
      trialButton: "Sinov mashg'uloti", scheduleButton: "Jadvalni ko'rish",
      aboutEyebrow: "VitaLife — fitnesdan ko'proq", aboutTitle: "O'zingizga g'amxo'rlik odatga aylanadigan joy",
      allServices: "Barcha yo'nalishlarni ko'rish", servicesEyebrow: "O'zingizga mosini tanlang",
      servicesTitle: "Harakat va tiklanish uchun hammasi", trainersEyebrow: "VitaLife jamoasi",
      scheduleTitle: "Mashg'ulotlar jadvali", filterLabel: "Yo'nalish",
      pricingTitle: "A'zolik va narxlar", planBasic: "Asosiy",
      planStandard: "Standart", planPremium: "Premium", galleryTitle: "VitaLife makoni",
      reviewsEyebrow: "Mehmonlarimiz hikoyalari", trialFormTitle: "Sinov mashg'ulotiga yoziling",
      yourName: "Ismingiz", phone: "Telefon raqami", direction: "Yo'nalish",
      convenientDate: "Qulay sana", comment: "Izoh", submitTrial: "Mashg'ulotga yozilish",
      faqTitle: "Ko'p so'raladigan savollar", contactsTitle: "Bizni toping",
      branchAddress: "Filial manzili", openingHours: "Ish vaqti", contactUs: "Biz bilan bog'laning",
      locationTitle: "Qayerda yashaysiz?", country: "Mamlakat", city: "Shahar",
      showBranch: "Filialni ko'rsatish", langLabel: "Til",
    },
    de: {
      pageTitle: "VitaLife — ein Ort zum Wohlfühlen", skip: "Zum Inhalt springen",
      chooseCity: "Stadt auswählen", navAbout: "Über uns", navServices: "Angebote",
      navTrainers: "Trainer", navSchedule: "Kursplan", navPrices: "Preise",
      navContacts: "Kontakt", navBook: "Termin buchen", heroEyebrow: "Raum für Ihre Energie",
      heroTitle: "VitaLife in Ihrer Stadt", heroCityDefault: "für Ihre Energie",
      trialButton: "Probetraining", scheduleButton: "Kursplan ansehen",
      aboutEyebrow: "VitaLife — mehr als Fitness", aboutTitle: "Ein Ort, an dem Selbstfürsorge zur Gewohnheit wird",
      allServices: "Alle Angebote entdecken", servicesEyebrow: "Finden Sie Ihr Angebot",
      servicesTitle: "Alles für Bewegung und Erholung", trainersEyebrow: "Das VitaLife-Team",
      scheduleTitle: "Kursplan", filterLabel: "Bereich", pricingTitle: "Mitgliedschaften und Preise",
      planBasic: "Basis", planStandard: "Standard", planPremium: "Premium",
      galleryTitle: "Die VitaLife-Welt", reviewsEyebrow: "Erfahrungen unserer Mitglieder",
      trialFormTitle: "Probetraining buchen", yourName: "Ihr Name", phone: "Telefonnummer",
      direction: "Angebot", convenientDate: "Wunschtermin", comment: "Kommentar",
      submitTrial: "Training buchen", faqTitle: "Häufige Fragen", contactsTitle: "So finden Sie uns",
      branchAddress: "Standort", openingHours: "Öffnungszeiten", contactUs: "Kontaktieren Sie uns",
      locationTitle: "Wo wohnen Sie?", country: "Land", city: "Stadt",
      showBranch: "Standort anzeigen", langLabel: "Sprache",
    },
    es: {
      pageTitle: "VitaLife — un lugar para sentirte bien", skip: "Ir al contenido",
      chooseCity: "Elige una ciudad", navAbout: "Sobre nosotros", navServices: "Servicios",
      navTrainers: "Entrenadores", navSchedule: "Horario", navPrices: "Precios",
      navContacts: "Contacto", navBook: "Reservar", heroEyebrow: "Un espacio para tu energía",
      heroTitle: "VitaLife en tu ciudad", heroCityDefault: "para tu energía",
      trialButton: "Clase de prueba", scheduleButton: "Ver horario",
      aboutEyebrow: "VitaLife — mucho más que fitness", aboutTitle: "Un lugar donde cuidarte se convierte en hábito",
      allServices: "Descubre todos los servicios", servicesEyebrow: "Elige lo que te va",
      servicesTitle: "Todo para moverte y recuperarte", trainersEyebrow: "El equipo VitaLife",
      scheduleTitle: "Horario de clases", filterLabel: "Actividad", pricingTitle: "Membresías y precios",
      planBasic: "Básico", planStandard: "Estándar", planPremium: "Premium",
      galleryTitle: "El espacio VitaLife", reviewsEyebrow: "Historias de nuestros clientes",
      trialFormTitle: "Reserva una clase de prueba", yourName: "Tu nombre", phone: "Teléfono",
      direction: "Actividad", convenientDate: "Fecha preferida", comment: "Comentario",
      submitTrial: "Reservar clase", faqTitle: "Preguntas frecuentes", contactsTitle: "Encuéntranos",
      branchAddress: "Dirección", openingHours: "Horario de apertura", contactUs: "Contacta con nosotros",
      locationTitle: "¿Dónde vives?", country: "País", city: "Ciudad",
      showBranch: "Mostrar mi centro", langLabel: "Idioma",
    },
    fr: {
      pageTitle: "VitaLife — un lieu pour se sentir bien", skip: "Aller au contenu",
      chooseCity: "Choisir une ville", navAbout: "À propos", navServices: "Services",
      navTrainers: "Coachs", navSchedule: "Planning", navPrices: "Tarifs",
      navContacts: "Contact", navBook: "Réserver", heroEyebrow: "Un espace pour votre énergie",
      heroTitle: "VitaLife dans votre ville", heroCityDefault: "pour votre énergie",
      trialButton: "Séance d'essai", scheduleButton: "Voir le planning",
      aboutEyebrow: "VitaLife — bien plus que du fitness", aboutTitle: "Un lieu où prendre soin de soi devient une habitude",
      allServices: "Découvrir tous les services", servicesEyebrow: "Choisissez votre activité",
      servicesTitle: "Tout pour bouger et récupérer", trainersEyebrow: "L'équipe VitaLife",
      scheduleTitle: "Planning des cours", filterLabel: "Activité", pricingTitle: "Abonnements et tarifs",
      planBasic: "Essentiel", planStandard: "Standard", planPremium: "Premium",
      galleryTitle: "L'espace VitaLife", reviewsEyebrow: "Les témoignages de nos membres",
      trialFormTitle: "Réserver une séance d'essai", yourName: "Votre nom", phone: "Téléphone",
      direction: "Activité", convenientDate: "Date souhaitée", comment: "Commentaire",
      submitTrial: "Réserver une séance", faqTitle: "Questions fréquentes",
      contactsTitle: "Nous trouver", branchAddress: "Adresse du club",
      openingHours: "Horaires", contactUs: "Contactez-nous",
      locationTitle: "Où habitez-vous ?", country: "Pays", city: "Ville",
      showBranch: "Afficher mon club", langLabel: "Langue",
    },
    ar: {
      pageTitle: "VitaLife — مكان للصحة والعافية", skip: "انتقل إلى المحتوى",
      chooseCity: "اختر مدينة", navAbout: "عن المركز", navServices: "الخدمات",
      navTrainers: "المدربون", navSchedule: "الجدول", navPrices: "الأسعار",
      navContacts: "اتصل بنا", navBook: "احجز الآن", heroEyebrow: "مساحة لطاقة أفضل",
      heroTitle: "VitaLife في مدينتك", heroCityDefault: "لطاقتك",
      trialButton: "حصة تجريبية", scheduleButton: "عرض الجدول",
      aboutEyebrow: "VitaLife — أكثر من مجرد لياقة", aboutTitle: "مكان تصبح فيه العناية بالنفس عادة",
      allServices: "اكتشف جميع الخدمات", servicesEyebrow: "اختر ما يناسبك",
      servicesTitle: "كل ما تحتاجه للحركة والتعافي", trainersEyebrow: "فريق VitaLife",
      scheduleTitle: "جدول الحصص", filterLabel: "النشاط", pricingTitle: "العضويات والأسعار",
      planBasic: "أساسي", planStandard: "قياسي", planPremium: "مميز",
      galleryTitle: "مساحة VitaLife", reviewsEyebrow: "قصص أعضائنا",
      trialFormTitle: "احجز حصة تجريبية", yourName: "الاسم", phone: "رقم الهاتف",
      direction: "النشاط", convenientDate: "التاريخ المناسب", comment: "تعليق",
      submitTrial: "احجز حصة", faqTitle: "الأسئلة الشائعة", contactsTitle: "موقعنا",
      branchAddress: "عنوان الفرع", openingHours: "ساعات العمل", contactUs: "تواصل معنا",
      locationTitle: "أين تسكن؟", country: "الدولة", city: "المدينة",
      showBranch: "اعرض الفرع", langLabel: "اللغة",
    },
  };

  const languageNames = { ru: "Русский", en: "English", kk: "Қазақша", tr: "Türkçe", uz: "O‘zbekcha", de: "Deutsch", es: "Español", fr: "Français", ar: "العربية" };
  const preferenceKey = "vitalife-language-pref-v1";
  const countryLanguage = (country) => countryLanguages[String(country?.code || "").toUpperCase()] || "en";
  const getPreference = () => {
    try {
      return localStorage.getItem(preferenceKey) || "auto";
    } catch (error) {
      console.warn("Не удалось прочитать языковые настройки.", error);
      return "auto";
    }
  };
  let preference = getPreference();
  let language = languages.includes(preference) ? preference : "ru";
  let currentCountry = null;

  function t(key, values = {}) {
    const text = translations[language]?.[key] || translations.en[key] || "";
    return text.replace(/\{(\w+)\}/g, (match, name) => {
      const value = values[name];
      return typeof value === "number" ? formatNumber(value) : (value ?? match);
    });
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = t("pageTitle");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t("metaDescription");
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = t(element.dataset.i18n);
      if (value.includes("<br>")) element.innerHTML = value;
      else element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      element.alt = t(element.dataset.i18nAlt);
    });
    document.querySelectorAll("[data-i18n-value]").forEach((element) => {
      element.value = t(element.dataset.i18nValue);
    });
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      if (!element.dataset.i18nValues) return;
      try {
        element.textContent = t(element.dataset.i18n, JSON.parse(element.dataset.i18nValues));
      } catch (error) {
        console.error("Не удалось применить параметры перевода.", error);
      }
    });
    const languageSelect = document.querySelector("#language-select");
    if (languageSelect) languageSelect.value = preference;
    document.dispatchEvent(new CustomEvent("vitalife:languagechange", { detail: { language } }));
  }

  function setLanguage(nextLanguage, manual = true) {
    if (manual) {
      preference = languages.includes(nextLanguage) ? nextLanguage : "auto";
      try {
        localStorage.setItem(preferenceKey, preference);
      } catch (error) {
        console.warn("Не удалось сохранить языковые настройки.", error);
      }
    }
    language = preference === "auto"
      ? countryLanguage(currentCountry)
      : (languages.includes(preference) ? preference : "en");
    applyLanguage();
    return language;
  }

  function setCountry(country) {
    currentCountry = country || null;
    if (preference === "auto") setLanguage("auto", false);
  }

  function formatNumber(value, options = {}) {
    try {
      return new Intl.NumberFormat(language, options).format(value);
    } catch (error) {
      console.warn("Не удалось отформатировать число для выбранного языка.", error);
      return new Intl.NumberFormat("en", options).format(value);
    }
  }

  function formatDate(value, options = { dateStyle: "long" }) {
    try {
      return new Intl.DateTimeFormat(language, options).format(value);
    } catch (error) {
      console.warn("Не удалось отформатировать дату для выбранного языка.", error);
      return new Intl.DateTimeFormat("en", options).format(value);
    }
  }

  window.t = t;
  window.VitaI18n = {
    languages,
    languageNames,
    applyLanguage,
    setLanguage,
    setCountry,
    getLanguage: () => language,
    getPreference: () => preference,
    formatNumber,
    formatDate,
  };
  document.addEventListener("DOMContentLoaded", applyLanguage, { once: true });
})();
