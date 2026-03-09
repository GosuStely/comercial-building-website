import type { Service, ProcessStep, TrustItem, StatItem, WhyFeature } from '../types'

export const services: Service[] = [
  {
    id: 'winter-gardens',
    icon: '🏡',
    title: {
      bg: 'Зимни Градини и Веранди',
      en: 'Winter Gardens & Verandas',
      de: 'Wintergärten & Veranden',
    },
    description: {
      bg: 'Трансформирайте вашата тераса в уютно пространство, използваемо целогодишно.',
      en: 'Transform your terrace into a cozy space usable all year round.',
      de: 'Verwandeln Sie Ihre Terrasse in einen gemütlichen, ganzjährig nutzbaren Raum.',
    },
  },
  {
    id: 'pergolas',
    icon: '⛱️',
    title: {
      bg: 'Пергули и Покривни Системи',
      en: 'Pergolas & Roofing Systems',
      de: 'Pergolen & Dachsysteme',
    },
    description: {
      bg: 'Елегантни конструкции за защита от слънце и дъжд с модерен дизайн.',
      en: 'Elegant structures for sun and rain protection with modern design.',
      de: 'Elegante Konstruktionen zum Schutz vor Sonne und Regen mit modernem Design.',
    },
  },
  {
    id: 'pvc',
    icon: '🪟',
    title: {
      bg: 'PVC и Алуминиева Дограма',
      en: 'PVC & Aluminum Windows',
      de: 'PVC- & Aluminiumfenster',
    },
    description: {
      bg: 'Висококачествени прозорци и врати с отлична топло и звукоизолация.',
      en: 'High-quality windows and doors with excellent thermal and sound insulation.',
      de: 'Hochwertige Fenster und Türen mit ausgezeichneter Wärme- und Schalldämmung.',
    },
  },
  {
    id: 'frameless',
    icon: '🔲',
    title: {
      bg: 'Безпрофилни Системи',
      en: 'Frameless Systems',
      de: 'Rahmenlose Systeme',
    },
    description: {
      bg: 'Съвременно остъкляване без видими профили за максимална визия и светлина.',
      en: 'Modern glazing without visible profiles for maximum vision and light.',
      de: 'Modernes Verglasung ohne sichtbare Profile für maximale Sicht und Licht.',
    },
  },
  {
    id: 'doors',
    icon: '🚪',
    title: {
      bg: 'Входни Врати',
      en: 'Entry Doors',
      de: 'Eingangstüren',
    },
    description: {
      bg: 'Сигурни и красиви входни врати от алуминий и PVC за вашия дом.',
      en: 'Secure and beautiful entry doors in aluminum and PVC for your home.',
      de: 'Sichere und schöne Eingangstüren aus Aluminium und PVC für Ihr Zuhause.',
    },
  },
  {
    id: 'sun-protection',
    icon: '🌅',
    title: {
      bg: 'Системи за Слънцезащита',
      en: 'Sun Protection Systems',
      de: 'Sonnenschutzsysteme',
    },
    description: {
      bg: 'Тенти, маркизи и завеси за защита от UV лъчи и прегряване.',
      en: 'Awnings, canopies, and curtains for UV ray protection and overheating prevention.',
      de: 'Markisen, Vordächer und Vorhänge zum Schutz vor UV-Strahlen und Überhitzung.',
    },
  },
  {
    id: 'shutters',
    icon: '🔒',
    title: {
      bg: 'Ролетни Щори',
      en: 'Roller Shutters',
      de: 'Rollläden',
    },
    description: {
      bg: 'Охранителни ролетни щори за защита на вашия дом и бизнес.',
      en: 'Security roller shutters to protect your home and business.',
      de: 'Sicherheitsrollläden zum Schutz Ihres Hauses und Betriebs.',
    },
  },
  {
    id: 'shower',
    icon: '🚿',
    title: {
      bg: 'Душ Кабини и Комарници',
      en: 'Shower Cabins & Insect Screens',
      de: 'Duschen & Insektenschutz',
    },
    description: {
      bg: 'Стъклени душ кабини и мрежи против насекоми за всеки тип отвор.',
      en: 'Glass shower cabins and insect screens for every type of opening.',
      de: 'Glas-Duschen und Insektenschutzgitter für jeden Öffnungstyp.',
    },
  },
]

export const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: { bg: 'Консултация', en: 'Consultation', de: 'Beratung' },
    description: {
      bg: 'Безплатна консултация, при която обсъждаме вашите нужди и желания.',
      en: 'Free consultation where we discuss your needs and wishes.',
      de: 'Kostenlose Beratung, bei der wir Ihre Bedürfnisse und Wünsche besprechen.',
    },
  },
  {
    number: 2,
    title: { bg: 'Замерване', en: 'Measurement', de: 'Aufmaß' },
    description: {
      bg: 'Прецизно измерване на обекта от нашите специалисти при вас.',
      en: 'Precise on-site measurement by our specialists at your location.',
      de: 'Präzise Aufmaßnahme durch unsere Spezialisten bei Ihnen vor Ort.',
    },
  },
  {
    number: 3,
    title: { bg: 'Оферта', en: 'Quote', de: 'Angebot' },
    description: {
      bg: 'Изготвяме персонализирана оферта с детайлно описание и цени.',
      en: 'We prepare a personalized quote with detailed description and pricing.',
      de: 'Wir erstellen ein individuelles Angebot mit detaillierter Beschreibung und Preisen.',
    },
  },
  {
    number: 4,
    title: { bg: 'Производство', en: 'Production', de: 'Produktion' },
    description: {
      bg: 'Изработваме продуктите в собствената ни производствена база.',
      en: 'We manufacture the products in our own production facility.',
      de: 'Wir fertigen die Produkte in unserer eigenen Produktionsstätte.',
    },
  },
  {
    number: 5,
    title: { bg: 'Доставка и Монтаж', en: 'Delivery & Installation', de: 'Lieferung & Montage' },
    description: {
      bg: 'Доставяме и монтираме с грижа и в уговорения срок.',
      en: 'We deliver and install with care and within the agreed timeframe.',
      de: 'Wir liefern und montieren sorgfältig und im vereinbarten Zeitraum.',
    },
  },
  {
    number: 6,
    title: { bg: 'Доживотен Сервиз', en: 'Lifetime Service', de: 'Lebenslanger Service' },
    description: {
      bg: 'Оставаме на ваше разположение и след приключване на проекта.',
      en: 'We remain at your disposal even after the project is completed.',
      de: 'Wir stehen Ihnen auch nach Projektabschluss zur Verfügung.',
    },
  },
]

export const trustItems: TrustItem[] = [
  { icon: '🏭', label: 'Собствено производство' },
  { icon: '📐', label: 'Индивидуални решения' },
  { icon: '🔧', label: 'Доживотна поддръжка' },
  { icon: '🇧🇬', label: 'Базирани в Бургас' },
  { icon: '📞', label: '+359 88 892 2959' },
]

export const heroStats: StatItem[] = [
  { value: 28, suffix: '+', label: 'Години опит', isAnimated: true },
  { value: 3000, suffix: '+', label: 'Доволни клиенти', isAnimated: true },
  { value: 8, suffix: '', label: 'Вида услуги', isAnimated: true },
]

export const whyFeatures: WhyFeature[] = [
  {
    icon: '🏭',
    title: {
      bg: 'Собствена производствена база',
      en: 'Own Manufacturing Facility',
      de: 'Eigene Produktionsstätte',
    },
    desc: {
      bg: 'Произвеждаме сами – без посредници, което гарантира качество и конкурентни цени.',
      en: 'We manufacture ourselves – without intermediaries, guaranteeing quality and competitive prices.',
      de: 'Wir produzieren selbst – ohne Zwischenhändler, was Qualität und wettbewerbsfähige Preise sichert.',
    },
  },
  {
    icon: '🎯',
    title: {
      bg: 'Индивидуален подход',
      en: 'Individual Approach',
      de: 'Individueller Ansatz',
    },
    desc: {
      bg: 'Всеки проект е уникален. Предлагаме решения, съобразени точно с вашите нужди.',
      en: 'Every project is unique. We offer solutions tailored exactly to your needs.',
      de: 'Jedes Projekt ist einzigartig. Wir bieten Lösungen, die genau auf Ihre Bedürfnisse zugeschnitten sind.',
    },
  },
  {
    icon: '🔧',
    title: {
      bg: 'Доживотна поддръжка',
      en: 'Lifetime Support',
      de: 'Lebenslanger Support',
    },
    desc: {
      bg: 'Стоим зад работата си. Сервизираме и поддържаме продуктите за целия им живот.',
      en: 'We stand behind our work. We service and maintain products for their entire lifetime.',
      de: 'Wir stehen hinter unserer Arbeit. Wir warten und pflegen Produkte ihr gesamtes Leben lang.',
    },
  },
  {
    icon: '💡',
    title: {
      bg: 'Непрестанни иновации',
      en: 'Continuous Innovation',
      de: 'Kontinuierliche Innovation',
    },
    desc: {
      bg: 'Следим световните тенденции и предлагаме най-новите технологии в бранша.',
      en: 'We follow global trends and offer the latest technologies in the industry.',
      de: 'Wir verfolgen globale Trends und bieten die neuesten Technologien der Branche.',
    },
  },
]

export const aboutStats: StatItem[] = [
  { value: 28, suffix: '+', label: 'Години опит', isAnimated: true },
  { value: 3000, suffix: '+', label: 'Доволни клиенти', isAnimated: true },
  { value: 8, suffix: '', label: 'Вида услуги', isAnimated: false, display: '8' },
  { value: 5, suffix: '.0', label: 'Среден рейтинг ⭐', isAnimated: false, display: '⭐ 5.0' },
]
