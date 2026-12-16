import type { Lang } from "@/lib/i18n";

export type TravelSection = {
  id: string;
  eyebrow: string;
  heading: string;
  body: string[];
  servicesLabel: string;
  services: string[];
  cta: string;
};

type TravelCopy = {
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  agency: TravelSection;
  turkmenistan: TravelSection;
  world: TravelSection;
  hotels: TravelSection;
  contactHeading: string;
  contactText: string;
  contactLabel: string;
  email: string;
  mobile: string;
  office: string;
  location: string;
  locationValue: string;
  alt: { hero: string; aircraft: string; turkmenistan: string; world: string; hotel: string; agencyLogo: string };
};

export const travelCopy: Record<Lang, TravelCopy> = {
  en: {
    heroTitle: "Tourism & Travel Services",
    heroSubtitle: "Your trusted travel partner in Turkmenistan.",
    heroCta: "Contact Our Travel Team",
    agency: {
      id: "turkish-airlines-agency",
      eyebrow: "Turkish Airlines Authorized Agency",
      heading: "Your Official Gateway to the World",
      body: [
        "Ayratyn Hyzmat is proud to be an authorized sales agency of Turkish Airlines in Turkmenistan. Through Istanbul, we connect our passengers to an extensive network of destinations across Europe, Asia, Africa and the Americas.",
        "Our experienced team provides professional flight reservations, ticketing and after-sales support, ensuring a smooth and convenient travel experience for both individual and corporate clients.",
      ],
      servicesLabel: "Our Services",
      services: [
        "International flight reservations and ticketing",
        "Ticket changes and refunds",
        "Corporate travel solutions",
        "Additional baggage and seat selection assistance",
        "Miles&Smiles program assistance",
        "Personalized travel support",
      ],
      cta: "Contact Our Ticketing Team",
    },
    turkmenistan: {
      id: "discover-turkmenistan",
      eyebrow: "Discover Turkmenistan",
      heading: "Discover the Hidden Treasures of Turkmenistan",
      body: [
        "Experience a land where ancient history, rich cultural traditions and extraordinary landscapes come together. From the magnificent white marble architecture of Ashgabat to the historic cities of the Great Silk Road, Turkmenistan offers a truly unique travel experience.",
        "With our local knowledge and personalized approach, we help travelers discover the authentic beauty of our country through carefully planned journeys.",
      ],
      servicesLabel: "Our Services",
      services: [
        "Cultural and historical tours",
        "Ashgabat sightseeing tours",
        "Great Silk Road itineraries",
        "Domestic travel arrangements",
        "Individual and group tours",
        "Customized travel programs",
      ],
      cta: "Explore Turkmenistan",
    },
    world: {
      id: "international-travel",
      eyebrow: "International Travel",
      heading: "Explore the World Beyond Borders",
      body: [
        "Every journey begins with a new possibility. At Ayratyn Hyzmat, we help our clients discover exciting destinations, experience different cultures and create unforgettable memories around the world.",
        "Whether you are planning a relaxing beach holiday, a family vacation, a romantic getaway or a business trip, our team assists you in creating a travel experience tailored to your preferences, schedule and budget.",
      ],
      servicesLabel: "Our Services",
      services: [
        "International holiday packages",
        "Family vacations",
        "Honeymoon and romantic getaways",
        "Cultural and sightseeing tours",
        "Business travel arrangements",
        "Personalized travel itineraries",
      ],
      cta: "Plan Your Journey",
    },
    hotels: {
      id: "hotel-reservations",
      eyebrow: "Hotel Reservations",
      heading: "Exceptional Stays, Wherever You Travel",
      body: [
        "The right accommodation is an essential part of every successful journey. Ayratyn Hyzmat offers personalized hotel reservation assistance, helping travelers find the ideal place to stay according to their needs, preferences and budget.",
        "From modern city hotels and comfortable business accommodation to exclusive resorts and luxury properties, we help our clients select the perfect setting for their next journey.",
      ],
      servicesLabel: "Our Services",
      services: [
        "Worldwide hotel reservations",
        "Business and corporate accommodation",
        "Luxury hotels and resorts",
        "Family-friendly accommodation",
        "Group hotel reservations",
        "Personalized hotel recommendations",
      ],
      cta: "Find Your Hotel",
    },
    contactHeading: "Your Journey. Our Expertise.",
    contactText: "Wherever your next destination may be, Ayratyn Hyzmat is here to help you plan your journey with confidence, comfort and professional care.",
    contactLabel: "Contact Our Travel Team",
    email: "Email",
    mobile: "Mobile",
    office: "Office",
    location: "Location",
    locationValue: "Ashgabat, Turkmenistan",
    alt: {
      hero: "White marble architecture and golden domes in Ashgabat with the snow-covered Kopet Dag mountains",
      aircraft: "Wide-body passenger aircraft climbing above the clouds",
      turkmenistan: "White marble buildings and golden domes along a boulevard in Ashgabat at sunset",
      world: "Istanbul skyline with mosques and ferries on the Bosphorus at sunset",
      hotel: "Luxury hotel lobby with marble floor and warm lighting",
      agencyLogo: "Ayratyn Hyzmat Authorized Agency and Turkish Airlines logo",
    },
  },
  tk: {
    heroTitle: "Syýahatçylyk we syýahat hyzmatlary",
    heroSubtitle: "Türkmenistanda ynamdar syýahat hyzmatdaşyňyz.",
    heroCta: "Syýahat toparymyz bilen habarlaşyň",
    agency: {
      id: "turkish-airlines-agency",
      eyebrow: "Turkish Airlines ygtyýarly agentligi",
      heading: "Dünýä açylýan resmi derwezäňiz",
      body: [
        "Aýratyn Hyzmat Türkmenistanda Turkish Airlines awiakompaniýasynyň ygtyýarly satuw agentligidir. Stambul arkaly ýolagçylarymyzy Ýewropa, Aziýa, Afrika we Amerika boýunça giň ugurlar ulgamyna birikdirýäris.",
        "Tejribeli toparymyz uçar bronlaryny, petek resmileşdirmegi we satuwdan soňky goldawy hünär derejesinde ýerine ýetirip, şahsy we korporatiw müşderiler üçin rahat syýahaty üpjün edýär.",
      ],
      servicesLabel: "Hyzmatlarymyz",
      services: [
        "Halkara uçar bronlary we petekler",
        "Petekleri üýtgetmek we yzyna gaýtarmak",
        "Korporatiw syýahat çözgütleri",
        "Goşmaça goş we oturgyç saýlamakda kömek",
        "Miles&Smiles maksatnamasy boýunça kömek",
        "Şahsy syýahat goldawy",
      ],
      cta: "Petek toparymyz bilen habarlaşyň",
    },
    turkmenistan: {
      id: "discover-turkmenistan",
      eyebrow: "Türkmenistany açyň",
      heading: "Türkmenistanyň gizlin hazynalaryny açyň",
      body: [
        "Gadymy taryhyň, baý medeni däpleriň we täsin tebigatyň birleşýän topragyny görüň. Aşgabadyň ak mermerli binalaryndan Beýik Ýüpek ýolunyň taryhy şäherlerine çenli Türkmenistan özboluşly syýahat tejribesini hödürleýär.",
        "Ýerli tejribämiz we şahsy çemeleşmämiz bilen syýahatçylara ýurdumyzyň hakyky gözelligini oýlanyşykly meýilleşdirilen saparlar arkaly açmaga kömek edýäris.",
      ],
      servicesLabel: "Hyzmatlarymyz",
      services: [
        "Medeni we taryhy syýahatlar",
        "Aşgabat boýunça gezelençler",
        "Beýik Ýüpek ýoly ugurlary",
        "Içerki saparlary guramak",
        "Şahsy we toparlaýyn syýahatlar",
        "Ýörite syýahat maksatnamalary",
      ],
      cta: "Türkmenistany açyň",
    },
    world: {
      id: "international-travel",
      eyebrow: "Halkara syýahat",
      heading: "Serhetlerden aňyrdaky dünýäni açyň",
      body: [
        "Her bir sapar täze mümkinçilikden başlanýar. Aýratyn Hyzmatda müşderilerimize täsin ugurlary açmaga, dürli medeniýetler bilen tanyşmaga we dünýäniň dürli künjeklerinde ýatdan çykmajak pursatlary döretmäge kömek edýäris.",
        "Deňiz kenarynda dynç alyş, maşgala syýahaty, romantik sapar ýa-da iş saparyny meýilleşdirýän bolsaňyz hem, toparymyz islegiňize, wagtyňyza we býudjetiňize laýyk sapary taýýarlamaga kömek edýär.",
      ],
      servicesLabel: "Hyzmatlarymyz",
      services: [
        "Halkara dynç alyş toplumlary",
        "Maşgala dynç alyşlary",
        "Toý saparlary we romantik syýahatlar",
        "Medeni we gezelenç syýahatlary",
        "Iş saparlaryny guramak",
        "Şahsy syýahat meýilnamalary",
      ],
      cta: "Saparyňyzy meýilleşdiriň",
    },
    hotels: {
      id: "hotel-reservations",
      eyebrow: "Myhmanhana bronlamak",
      heading: "Nirä gitseňiz-de, ajaýyp ýaşaýyş",
      body: [
        "Dogry saýlanan ýaşaýyş ýeri her bir üstünlikli saparyň möhüm bölegidir. Aýratyn Hyzmat syýahatçylara isleglerine, talaplaryna we býudjetine laýyk myhmanhanany tapmakda şahsy kömek berýär.",
        "Döwrebap şäher myhmanhanalaryndan we amatly iş ýaşaýyş ýerlerinden aýratyn kurortlara we kaşaň myhmanhanalara çenli müşderilerimize indiki saparlary üçin iň laýyk ýeri saýlamaga kömek edýäris.",
      ],
      servicesLabel: "Hyzmatlarymyz",
      services: [
        "Dünýä boýunça myhmanhana bronlary",
        "Iş we korporatiw ýaşaýyş ýerleri",
        "Kaşaň myhmanhanalar we kurortlar",
        "Maşgala üçin amatly myhmanhanalar",
        "Toparlaýyn myhmanhana bronlary",
        "Şahsy myhmanhana maslahatlary",
      ],
      cta: "Myhmanhanaňyzy tapyň",
    },
    contactHeading: "Siziň saparyňyz. Biziň tejribämiz.",
    contactText: "Indiki ugruňyz nirede bolsa-da, Aýratyn Hyzmat saparyňyzy ynam, rahatlyk we hünärmen aladasy bilen meýilleşdirmäge kömek eder.",
    contactLabel: "Syýahat toparymyz bilen habarlaşyň",
    email: "E-poçta",
    mobile: "Mobil",
    office: "Edara",
    location: "Salgy",
    locationValue: "Aşgabat, Türkmenistan",
    alt: {
      hero: "Aşgabadyň ak mermer binalary, altyn gümmezleri we garly Köpetdag daglary",
      aircraft: "Bulutlaryň üstünde uçýan ýolagçy uçary",
      turkmenistan: "Gün ýaşyşynda Aşgabadyň ak mermer binalary we altyn gümmezleri",
      world: "Gün ýaşyşynda Stambulyň metjitleri we Bosfordaky gämiler",
      hotel: "Mermer pollý, ýyly yşyklandyrylan kaşaň myhmanhana zaly",
      agencyLogo: "Aýratyn Hyzmat ygtyýarly agentligi we Turkish Airlines logotipi",
    },
  },
  ru: {
    heroTitle: "Туризм и путешествия",
    heroSubtitle: "Ваш надёжный партнёр в путешествиях в Туркменистане.",
    heroCta: "Связаться с турагентством",
    agency: {
      id: "turkish-airlines-agency",
      eyebrow: "Официальное агентство Turkish Airlines",
      heading: "Ваши официальные ворота в мир",
      body: [
        "Aýratyn Hyzmat — официальное агентство по продажам Turkish Airlines в Туркменистане. Через Стамбул мы открываем пассажирам обширную сеть направлений в Европе, Азии, Африке и Америке.",
        "Наша опытная команда профессионально оформляет бронирования и авиабилеты и оказывает послепродажную поддержку, обеспечивая удобное путешествие для частных и корпоративных клиентов.",
      ],
      servicesLabel: "Наши услуги",
      services: [
        "Бронирование и оформление международных авиабилетов",
        "Обмен и возврат билетов",
        "Корпоративные решения для поездок",
        "Помощь с дополнительным багажом и выбором мест",
        "Помощь по программе Miles&Smiles",
        "Персональная поддержка в поездках",
      ],
      cta: "Связаться с отделом авиабилетов",
    },
    turkmenistan: {
      id: "discover-turkmenistan",
      eyebrow: "Откройте Туркменистан",
      heading: "Откройте скрытые сокровища Туркменистана",
      body: [
        "Земля, где соединяются древняя история, богатые культурные традиции и удивительные пейзажи. От белоснежной мраморной архитектуры Ашхабада до исторических городов Великого Шёлкового пути — Туркменистан дарит по-настоящему уникальные впечатления.",
        "Благодаря знанию страны и индивидуальному подходу мы помогаем путешественникам открыть подлинную красоту Туркменистана в тщательно спланированных поездках.",
      ],
      servicesLabel: "Наши услуги",
      services: [
        "Культурные и исторические туры",
        "Экскурсии по Ашхабаду",
        "Маршруты Великого Шёлкового пути",
        "Организация поездок по стране",
        "Индивидуальные и групповые туры",
        "Индивидуальные программы путешествий",
      ],
      cta: "Откройте Туркменистан",
    },
    world: {
      id: "international-travel",
      eyebrow: "Международные путешествия",
      heading: "Откройте мир без границ",
      body: [
        "Каждое путешествие начинается с новой возможности. Aýratyn Hyzmat помогает клиентам открывать интересные направления, знакомиться с разными культурами и создавать незабываемые воспоминания по всему миру.",
        "Пляжный отдых, семейный отпуск, романтическая поездка или деловая командировка — наша команда поможет организовать путешествие с учётом ваших пожеланий, графика и бюджета.",
      ],
      servicesLabel: "Наши услуги",
      services: [
        "Международные туристические пакеты",
        "Семейный отдых",
        "Свадебные и романтические путешествия",
        "Культурные и экскурсионные туры",
        "Организация деловых поездок",
        "Индивидуальные маршруты",
      ],
      cta: "Спланировать поездку",
    },
    hotels: {
      id: "hotel-reservations",
      eyebrow: "Бронирование отелей",
      heading: "Прекрасное размещение, куда бы вы ни отправились",
      body: [
        "Правильно выбранное жильё — важная часть каждой удачной поездки. Aýratyn Hyzmat помогает подобрать отель, отвечающий вашим потребностям, пожеланиям и бюджету.",
        "От современных городских отелей и удобного размещения для деловых поездок до эксклюзивных курортов и роскошных отелей — мы поможем выбрать идеальное место для вашего следующего путешествия.",
      ],
      servicesLabel: "Наши услуги",
      services: [
        "Бронирование отелей по всему миру",
        "Размещение для деловых и корпоративных поездок",
        "Роскошные отели и курорты",
        "Размещение для семей с детьми",
        "Групповое бронирование отелей",
        "Персональные рекомендации по отелям",
      ],
      cta: "Подобрать отель",
    },
    contactHeading: "Ваше путешествие. Наш опыт.",
    contactText: "Куда бы вы ни отправились, Aýratyn Hyzmat поможет спланировать поездку уверенно, комфортно и профессионально.",
    contactLabel: "Связаться с турагентством",
    email: "Эл. почта",
    mobile: "Мобильный",
    office: "Офис",
    location: "Адрес",
    locationValue: "Ашхабад, Туркменистан",
    alt: {
      hero: "Беломраморные здания и золотые купола Ашхабада на фоне заснеженных гор Копетдага",
      aircraft: "Пассажирский самолёт набирает высоту над облаками",
      turkmenistan: "Белые мраморные здания и золотые купола Ашхабада на закате",
      world: "Мечети Стамбула и паромы на Босфоре на закате",
      hotel: "Холл роскошного отеля с мраморным полом и тёплым светом",
      agencyLogo: "Логотип Aýratyn Hyzmat — официальное агентство Turkish Airlines",
    },
  },
};

export const travelContact = {
  email: "tickets@ayratyn-hyzmat.com",
  mobile: "+993 64 079000",
  office: "+993 12 468414",
};
