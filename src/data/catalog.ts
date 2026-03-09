import type { CatalogItem, FilterOption } from '../types'

export const catalogFilters: FilterOption[] = [
  { value: 'all', label: 'all' },
  { value: 'exterior', label: 'exterior' },
  { value: 'windows', label: 'windows' },
  { value: 'protection', label: 'protection' },
  { value: 'bathroom', label: 'bathroom' },
]

export const catalogItems: CatalogItem[] = [
  {
    id: 'winter-gardens',
    icon: '🏡',
    title: {
      bg: 'Зимни Градини и Веранди',
      en: 'Winter Gardens & Verandas',
      de: 'Wintergärten & Veranden',
    },
    description: {
      bg: 'Трансформирайте балкона или терасата си в уютно и използваемо пространство целогодишно. Алуминиева конструкция с термопанели и закалено стъкло.',
      en: 'Transform your balcony or terrace into a cozy, usable space year-round. Aluminum structure with thermal panels and tempered glass.',
      de: 'Verwandeln Sie Ihren Balkon oder Ihre Terrasse in einen gemütlichen, ganzjährig nutzbaren Raum. Aluminiumkonstruktion mit Thermopaneelen und Sicherheitsglas.',
    },
    longDescription: {
      bg: 'Зимните градини и верандите от Солар-75 са изработени от висококачествени алуминиеви профили с термопрекъснато действие, осигуряващи отлична топлоизолация. Предлагаме широка гама от дизайни – от класически до модерни минималистични решения. Всяка конструкция се изработва по точните размери на вашия обект.',
      en: 'Winter gardens and verandas from Solars-75 are made from high-quality thermally broken aluminum profiles, providing excellent thermal insulation. We offer a wide range of designs – from classic to modern minimalist solutions. Each structure is custom-built to the exact dimensions of your property.',
      de: 'Wintergärten und Veranden von Solars-75 werden aus hochwertigen Aluminiumprofilsystemen mit Wärmedämmung hergestellt, die eine ausgezeichnete Wärmedämmung bieten. Wir bieten eine breite Palette von Designs – von klassisch bis modern-minimalistisch. Jede Konstruktion wird nach den genauen Maßen Ihres Objekts gefertigt.',
    },
    category: 'exterior',
    gradient: 'linear-gradient(135deg, #1a3a5c, #0D1B2A)',
    features: [
      { bg: 'Алуминиева конструкция', en: 'Aluminum structure', de: 'Aluminiumkonstruktion' },
      { bg: 'Термоизолирани панели', en: 'Thermal insulation panels', de: 'Wärmedämmplatten' },
      { bg: 'Закалено стъкло', en: 'Tempered glass', de: 'Sicherheitsglas' },
      { bg: 'Използваема целогодишно', en: 'Usable year-round', de: 'Ganzjährig nutzbar' },
    ],
    benefits: [
      { bg: 'Увеличава жилищното пространство', en: 'Increases living space', de: 'Vergrößert den Wohnraum' },
      { bg: 'Повишава стойността на имота', en: 'Increases property value', de: 'Steigert den Immobilienwert' },
      { bg: 'Защита от неблагоприятно време', en: 'Protection from bad weather', de: 'Schutz vor schlechtem Wetter' },
    ],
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
      bg: 'Елегантни алуминиеви пергули и биоклиматични покривни системи за тераси, градини и открити площадки. Защита от слънце, вятър и дъжд.',
      en: 'Elegant aluminum pergolas and bioclimatic roofing systems for terraces, gardens, and open spaces. Protection from sun, wind, and rain.',
      de: 'Elegante Aluminium-Pergolen und bioklimatische Dachsysteme für Terrassen, Gärten und offene Flächen. Schutz vor Sonne, Wind und Regen.',
    },
    longDescription: {
      bg: 'Нашите биоклиматични пергули с регулируеми ламели ви позволяват да контролирате количеството слънчева светлина и вентилацията. Моторизираното управление и LED осветление правят пергулата перфектно пространство за забавление по всяко време на деня.',
      en: 'Our bioclimatic pergolas with adjustable slats allow you to control the amount of sunlight and ventilation. Motorized control and LED lighting make the pergola the perfect entertainment space at any time of day.',
      de: 'Unsere bioklimatischen Pergolen mit verstellbaren Lamellen ermöglichen es Ihnen, die Menge an Sonnenlicht und Belüftung zu kontrollieren. Motorisierte Steuerung und LED-Beleuchtung machen die Pergola zu einem perfekten Unterhaltungsbereich zu jeder Tageszeit.',
    },
    category: 'exterior',
    gradient: 'linear-gradient(135deg, #2d4a22, #1a3a1a)',
    features: [
      { bg: 'Биоклиматични ламели', en: 'Bioclimatic slats', de: 'Bioklimatische Lamellen' },
      { bg: 'Моторизирано управление', en: 'Motorized control', de: 'Motorisierte Steuerung' },
      { bg: 'LED осветление', en: 'LED lighting', de: 'LED-Beleuchtung' },
      { bg: 'Устойчив на атмосферни условия', en: 'Weather-resistant', de: 'Witterungsbeständig' },
    ],
    benefits: [
      { bg: 'Контрол на слънчева светлина', en: 'Control of sunlight', de: 'Steuerung des Sonnenlichts' },
      { bg: 'Идеален за ресторанти и хотели', en: 'Ideal for restaurants and hotels', de: 'Ideal für Restaurants und Hotels' },
      { bg: 'Увеличава стойността на имота', en: 'Increases property value', de: 'Steigert den Immobilienwert' },
    ],
  },
  {
    id: 'pvc',
    icon: '🪟',
    title: {
      bg: 'PVC Дограма',
      en: 'PVC Windows & Doors',
      de: 'PVC-Fenster & Türen',
    },
    description: {
      bg: 'Висококачествена PVC дограма с отлична топло и звукоизолация. Различни цветове и дизайни по поръчка. Идеална за жилища и офиси.',
      en: 'High-quality PVC joinery with excellent thermal and sound insulation. Various colors and designs available to order. Ideal for homes and offices.',
      de: 'Hochwertige PVC-Verglasung mit ausgezeichneter Wärme- und Schalldämmung. Verschiedene Farben und Designs auf Bestellung. Ideal für Wohnhäuser und Büros.',
    },
    longDescription: {
      bg: 'PVC дограмата от Солар-75 се произвежда от висококачествени многокамерни профили, осигуряващи отлична енергийна ефективност. Предлагаме широк избор от цветове, включително дърво-имитация, и различни системи за отваряне.',
      en: 'PVC joinery from Solars-75 is manufactured from high-quality multi-chamber profiles, ensuring excellent energy efficiency. We offer a wide choice of colors, including wood imitations, and various opening systems.',
      de: 'PVC-Verglasung von Solars-75 wird aus hochwertigen Mehrkammerprofilen hergestellt und sorgt für eine ausgezeichnete Energieeffizienz. Wir bieten eine große Auswahl an Farben, einschließlich Holzimitationen, und verschiedene Öffnungssysteme.',
    },
    category: 'windows',
    gradient: 'linear-gradient(135deg, #1a4a7a, #243B55)',
    features: [
      { bg: 'Многокамерен профил', en: 'Multi-chamber profile', de: 'Mehrkammerprofil' },
      { bg: 'Двойно и тройно стъкло', en: 'Double and triple glazing', de: 'Doppel- und Dreifachverglasung' },
      { bg: 'Различни цветове', en: 'Various colors', de: 'Verschiedene Farben' },
      { bg: 'Антивандалско заключване', en: 'Anti-vandal locking', de: 'Anti-Vandalen-Verriegelung' },
    ],
    benefits: [
      { bg: 'Отлична енергийна ефективност', en: 'Excellent energy efficiency', de: 'Ausgezeichnete Energieeffizienz' },
      { bg: 'Намалени сметки за отопление', en: 'Reduced heating bills', de: 'Reduzierte Heizkosten' },
      { bg: 'Звукоизолация от уличен шум', en: 'Sound insulation from street noise', de: 'Schalldämmung gegen Straßenlärm' },
    ],
  },
  {
    id: 'aluminum',
    icon: '🔲',
    title: {
      bg: 'Алуминиева Дограма',
      en: 'Aluminum Windows & Doors',
      de: 'Aluminiumfenster & Türen',
    },
    description: {
      bg: 'Лека, трайна и стилна алуминиева дограма за прозорци и врати. Подходяща за жилищни и търговски обекти с минималистичен профил.',
      en: 'Lightweight, durable, and stylish aluminum joinery for windows and doors. Suitable for residential and commercial properties with a minimalist profile.',
      de: 'Leichte, langlebige und stilvolle Aluminium-Verglasung für Fenster und Türen. Geeignet für Wohn- und Gewerbeobjekte mit minimalistischem Profil.',
    },
    longDescription: {
      bg: 'Алуминиевата дограма е идеален избор за модерни архитектурни решения. Термопрекъснатите профили осигуряват отлична топлоизолация, а широките застъклявания позволяват максимален достъп на естествена светлина.',
      en: 'Aluminum joinery is the ideal choice for modern architectural solutions. Thermally broken profiles ensure excellent thermal insulation, while wide glazings allow maximum access to natural light.',
      de: 'Aluminium-Verglasung ist die ideale Wahl für moderne Architekturlösungen. Wärmegedämmte Profile sorgen für eine ausgezeichnete Wärmedämmung, während großflächige Verglasungen einen maximalen Zugang zu natürlichem Licht ermöglichen.',
    },
    category: 'windows',
    gradient: 'linear-gradient(135deg, #3d3d3d, #1a1a1a)',
    features: [
      { bg: 'Термопрекъснат профил', en: 'Thermally broken profile', de: 'Wärmegedämmtes Profil' },
      { bg: 'Широки застъклявания', en: 'Wide glazing spans', de: 'Großflächige Verglasungen' },
      { bg: 'Прахово боядисване', en: 'Powder coating', de: 'Pulverbeschichtung' },
      { bg: 'Дълъг експлоатационен живот', en: 'Long service life', de: 'Lange Lebensdauer' },
    ],
    benefits: [
      { bg: 'Модерна естетика', en: 'Modern aesthetics', de: 'Moderne Ästhetik' },
      { bg: 'Устойчив на корозия', en: 'Corrosion resistant', de: 'Korrosionsbeständig' },
      { bg: 'Подходящ за търговски обекти', en: 'Suitable for commercial spaces', de: 'Geeignet für Gewerbeobjekte' },
    ],
  },
  {
    id: 'frameless',
    icon: '✨',
    title: {
      bg: 'Безпрофилни Системи',
      en: 'Frameless Glazing Systems',
      de: 'Rahmenlose Verglasung',
    },
    description: {
      bg: 'Съвременно остъкляване без видими профили – максимум светлина и визия. Перфектно за тераси, ресторанти и модерни интериори.',
      en: 'Modern glazing without visible profiles – maximum light and vision. Perfect for terraces, restaurants, and modern interiors.',
      de: 'Moderne Verglasung ohne sichtbare Profile – maximales Licht und Sicht. Perfekt für Terrassen, Restaurants und moderne Interieurs.',
    },
    longDescription: {
      bg: 'Безпрофилните системи от закалено стъкло 10мм създават усещане за откритост и свобода. Плъзгащите и сгъваемите панели позволяват пълно отваряне на пространството в топлите месеци и ефективна защита зимата.',
      en: 'Frameless systems of 10mm tempered glass create a sense of openness and freedom. Sliding and folding panels allow full opening of the space in warm months and effective protection in winter.',
      de: 'Rahmenlose Systeme aus 10mm Sicherheitsglas erzeugen ein Gefühl von Offenheit und Freiheit. Schiebe- und Falttüren ermöglichen eine vollständige Öffnung des Raums in den warmen Monaten und einen wirksamen Schutz im Winter.',
    },
    category: 'exterior',
    gradient: 'linear-gradient(135deg, #1a2a4a, #2a3a6a)',
    features: [
      { bg: 'Без видими профили', en: 'No visible profiles', de: 'Keine sichtbaren Profile' },
      { bg: 'Закалено 10мм стъкло', en: '10mm tempered glass', de: '10mm Sicherheitsglas' },
      { bg: 'Плъзгащи и сгъваеми панели', en: 'Sliding and folding panels', de: 'Schiebe- und Falttüren' },
      { bg: 'Лесен монтаж и поддръжка', en: 'Easy installation and maintenance', de: 'Einfache Montage und Wartung' },
    ],
    benefits: [
      { bg: 'Максимален достъп на светлина', en: 'Maximum light access', de: 'Maximaler Lichtzugang' },
      { bg: 'Панорамна гледка', en: 'Panoramic view', de: 'Panoramablick' },
      { bg: 'Идеален за заведения', en: 'Ideal for hospitality venues', de: 'Ideal für Gastronomiebetriebe' },
    ],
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
      bg: 'Сигурни, топлоизолирани и красиви входни врати от алуминий и PVC. Висока степен на сигурност за вашия дом.',
      en: 'Secure, thermally insulated, and beautiful entry doors in aluminum and PVC. High level of security for your home.',
      de: 'Sichere, wärmegedämmte und schöne Eingangstüren aus Aluminium und PVC. Hohes Sicherheitsniveau für Ihr Zuhause.',
    },
    longDescription: {
      bg: 'Входните врати от Солар-75 съчетават сигурност и стил. Многоточковото заключване и антивандалната защита ви дават спокойствие, докато разнообразните дизайни допълват фасадата на вашия дом.',
      en: 'Entry doors from Solars-75 combine security and style. Multi-point locking and anti-vandal protection give you peace of mind, while the variety of designs complements the facade of your home.',
      de: 'Eingangstüren von Solars-75 verbinden Sicherheit und Stil. Mehrpunktverriegelung und Anti-Vandalen-Schutz geben Ihnen Sicherheit, während die Designvielfalt die Fassade Ihres Hauses ergänzt.',
    },
    category: 'windows',
    gradient: 'linear-gradient(135deg, #4a2a1a, #2a1a0a)',
    features: [
      { bg: 'Многоточково заключване', en: 'Multi-point locking', de: 'Mehrpunktverriegelung' },
      { bg: 'Антивандална защита', en: 'Anti-vandal protection', de: 'Anti-Vandalen-Schutz' },
      { bg: 'Топлоизолация A+', en: 'Thermal insulation A+', de: 'Wärmedämmung A+' },
      { bg: 'Разнообразни дизайни', en: 'Variety of designs', de: 'Designvielfalt' },
    ],
    benefits: [
      { bg: 'Висока степен на сигурност', en: 'High security level', de: 'Hohes Sicherheitsniveau' },
      { bg: 'Отлична топлоизолация', en: 'Excellent thermal insulation', de: 'Ausgezeichnete Wärmedämmung' },
      { bg: 'Дълъг живот и ниска поддръжка', en: 'Long life and low maintenance', de: 'Lange Lebensdauer und geringer Wartungsaufwand' },
    ],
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
      bg: 'Тенти, маркизи и външни завеси за ефективна защита от UV лъчи и прегряване. Моторизирани и ръчни варианти.',
      en: 'Awnings, canopies, and external blinds for effective UV ray protection and overheating prevention. Motorized and manual variants.',
      de: 'Markisen, Vordächer und Außenjalousien für wirksamen UV-Schutz und Überhitzungsschutz. Motorisierte und manuelle Varianten.',
    },
    longDescription: {
      bg: 'Системите за слънцезащита от Солар-75 предпазват от UV лъчи с до 98% ефективност, намалявайки температурата в помещението. Сензорите за вятър автоматично прибират тентата при силен вятър, осигурявайки дълъг живот на продукта.',
      en: 'Sun protection systems from Solars-75 protect from UV rays with up to 98% efficiency, reducing room temperature. Wind sensors automatically retract the awning in strong winds, ensuring a long product life.',
      de: 'Sonnenschutzsysteme von Solars-75 schützen vor UV-Strahlen mit bis zu 98% Effizienz und reduzieren die Raumtemperatur. Windsensoren ziehen die Markise bei starkem Wind automatisch ein und gewährleisten eine lange Produktlebensdauer.',
    },
    category: 'protection',
    gradient: 'linear-gradient(135deg, #6b4a1a, #3d2a0a)',
    features: [
      { bg: 'UV защита 98%', en: 'UV protection 98%', de: 'UV-Schutz 98%' },
      { bg: 'Моторизирано управление', en: 'Motorized control', de: 'Motorisierte Steuerung' },
      { bg: 'Сензор за вятър', en: 'Wind sensor', de: 'Windsensor' },
      { bg: 'Водоустойчив плат', en: 'Waterproof fabric', de: 'Wasserdichtes Gewebe' },
    ],
    benefits: [
      { bg: 'Намалява температурата с 10–15°C', en: 'Reduces temperature by 10–15°C', de: 'Senkt die Temperatur um 10–15°C' },
      { bg: 'Защита на мебели от избледняване', en: 'Protects furniture from fading', de: 'Schützt Möbel vor Ausbleichen' },
      { bg: 'Намалява разходите за климатик', en: 'Reduces air conditioning costs', de: 'Reduziert Klimaanlagenkosten' },
    ],
  },
  {
    id: 'shutters',
    icon: '🔒',
    title: {
      bg: 'Охранителни Ролетни Щори',
      en: 'Security Roller Shutters',
      de: 'Sicherheitsrollläden',
    },
    description: {
      bg: 'Надеждна защита за вашия дом и бизнес. Алуминиеви ролетни щори с ръчно или моторизирано управление.',
      en: 'Reliable protection for your home and business. Aluminum roller shutters with manual or motorized control.',
      de: 'Zuverlässiger Schutz für Ihr Zuhause und Ihr Unternehmen. Aluminiumrollläden mit manueller oder motorisierter Steuerung.',
    },
    longDescription: {
      bg: 'Охранителните ролетни щори от Солар-75 предлагат ефективна защита от взлом, топло и звукоизолация. Моторизираните варианти с дистанционно управление осигуряват максимален комфорт.',
      en: 'Security roller shutters from Solars-75 provide effective protection against break-ins, as well as thermal and sound insulation. Motorized variants with remote control ensure maximum comfort.',
      de: 'Sicherheitsrollläden von Solars-75 bieten wirksamen Schutz gegen Einbruch sowie Wärme- und Schalldämmung. Motorisierte Varianten mit Fernbedienung sorgen für maximalen Komfort.',
    },
    category: 'protection',
    gradient: 'linear-gradient(135deg, #2a2a2a, #111111)',
    features: [
      { bg: 'Алуминиеви ламели', en: 'Aluminum slats', de: 'Aluminiumlamellen' },
      { bg: 'Моторизирани с дистанционно', en: 'Motorized with remote', de: 'Motorisiert mit Fernbedienung' },
      { bg: 'Защита от взлом', en: 'Break-in protection', de: 'Einbruchschutz' },
      { bg: 'Топло и звукоизолация', en: 'Thermal and sound insulation', de: 'Wärme- und Schalldämmung' },
    ],
    benefits: [
      { bg: 'Повишена сигурност', en: 'Enhanced security', de: 'Erhöhte Sicherheit' },
      { bg: 'Защита от кражби', en: 'Protection against theft', de: 'Schutz vor Diebstahl' },
      { bg: 'Намалени разходи за отопление', en: 'Reduced heating costs', de: 'Reduzierte Heizkosten' },
    ],
  },
  {
    id: 'shower',
    icon: '🚿',
    title: {
      bg: 'Душ Кабини',
      en: 'Shower Cabins',
      de: 'Duschkabinen',
    },
    description: {
      bg: 'Стъклени душ кабини по поръчка – от стандартни до луксозни решения. Закалено стъкло и висококачествена арматура.',
      en: 'Custom glass shower cabins – from standard to luxury solutions. Tempered glass and high-quality fittings.',
      de: 'Maßgefertigte Glas-Duschkabinen – von Standard- bis Luxuslösungen. Sicherheitsglas und hochwertige Armaturen.',
    },
    longDescription: {
      bg: 'Душ кабините от Солар-75 се изработват по точните размери на вашата баня. Използваме закалено стъкло 8мм с антибактериално покритие и висококачествена хромирана арматура за дълъг живот и лесна поддръжка.',
      en: 'Shower cabins from Solars-75 are made to the exact dimensions of your bathroom. We use 8mm tempered glass with antibacterial coating and high-quality chrome fittings for a long life and easy maintenance.',
      de: 'Duschkabinen von Solars-75 werden nach den genauen Maßen Ihres Badezimmers gefertigt. Wir verwenden 8mm Sicherheitsglas mit antibakterieller Beschichtung und hochwertige Chromarmaturen für eine lange Lebensdauer und einfache Wartung.',
    },
    category: 'bathroom',
    gradient: 'linear-gradient(135deg, #1a3a4a, #0a2030)',
    features: [
      { bg: 'Закалено 8мм стъкло', en: '8mm tempered glass', de: '8mm Sicherheitsglas' },
      { bg: 'Хромирана арматура', en: 'Chrome fittings', de: 'Chromarmaturen' },
      { bg: 'По размери на обекта', en: 'Custom dimensions', de: 'Maßgefertigt' },
      { bg: 'Антибактериално покритие', en: 'Antibacterial coating', de: 'Antibakterielle Beschichtung' },
    ],
    benefits: [
      { bg: 'Персонализирани решения', en: 'Personalized solutions', de: 'Personalisierte Lösungen' },
      { bg: 'Лесна поддръжка', en: 'Easy maintenance', de: 'Einfache Wartung' },
      { bg: 'Луксозен вид', en: 'Luxurious appearance', de: 'Luxuriöses Aussehen' },
    ],
  },
  {
    id: 'mosquito',
    icon: '🌿',
    title: {
      bg: 'Комарници',
      en: 'Insect Screens',
      de: 'Insektenschutzgitter',
    },
    description: {
      bg: 'Мрежи против насекоми за всеки тип прозорец и врата. Рамкови, ролетни и плисирани комарници с висококачествена мрежа.',
      en: 'Insect screens for every type of window and door. Frame, roller, and pleated insect screens with high-quality mesh.',
      de: 'Insektenschutzgitter für jeden Fenster- und Türtyp. Rahmen-, Rollen- und Falteninsektenschutzgitter mit hochwertigem Gewebe.',
    },
    longDescription: {
      bg: 'Комарниците от Солар-75 са изработени от висококачествена фибростъклена мрежа с алуминиева или пластмасова рамка. Предлагаме различни видове – рамкови, ролетни, плисирани и за плъзгащи врати.',
      en: 'Insect screens from Solars-75 are made from high-quality fiberglass mesh with aluminum or plastic frame. We offer various types – frame, roller, pleated, and for sliding doors.',
      de: 'Insektenschutzgitter von Solars-75 werden aus hochwertigem Glasfasergewebe mit Aluminium- oder Kunststoffrahmen hergestellt. Wir bieten verschiedene Typen an – Rahmen-, Rollen-, Falten- und für Schiebetüren.',
    },
    category: 'protection',
    gradient: 'linear-gradient(135deg, #1a4a2a, #0a2a1a)',
    features: [
      { bg: 'За всички типове прозорци', en: 'For all window types', de: 'Für alle Fenstertypen' },
      { bg: 'Рамкови и ролетни', en: 'Frame and roller types', de: 'Rahmen- und Rollentypen' },
      { bg: 'Лесен монтаж', en: 'Easy installation', de: 'Einfache Montage' },
      { bg: 'Фина и здрава мрежа', en: 'Fine and durable mesh', de: 'Feines und langlebiges Gewebe' },
    ],
    benefits: [
      { bg: 'Защита от насекоми', en: 'Protection from insects', de: 'Schutz vor Insekten' },
      { bg: 'Свеж въздух без притеснения', en: 'Fresh air without worries', de: 'Frische Luft ohne Sorgen' },
      { bg: 'Лесна поддръжка и смяна', en: 'Easy maintenance and replacement', de: 'Einfache Wartung und Austausch' },
    ],
  },
]
