export interface Business {
  id: string;
  name: string;
  nameAr: string;
  nameKu: string;
  category: string;
  subcategory: string;
  description: string;
  membershipNumber: string;
  membershipStatus: 'active' | 'premium' | 'expired';
  memberSince: string;
  expiryDate: string;
  yearsExperience: number;
  employees: number;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  website?: string;
  products: string[];
  services: string[];
  rating: number;
  reviewCount: number;
  isPremium: boolean;
  isVerified: boolean;
  owner: string;
  lat: number;
  lng: number;
  workingHours: string;
  colorAccent: string;
}

export interface MarketPrice {
  id: string;
  category: 'gold' | 'currency' | 'oil' | 'fuel' | 'commodity';
  name: string;
  nameAr: string;
  price: number;
  currency: string;
  change: number;
  changePercent: number;
  unit: string;
  updatedAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  titleAr: string;
  summary: string;
  content: string;
  category: 'news' | 'announcement' | 'regulation' | 'investment' | 'tax';
  publishedAt: string;
  source: string;
  readTime: number;
}

export interface EventItem {
  id: string;
  title: string;
  type: 'conference' | 'fair' | 'exhibition' | 'workshop' | 'forum';
  date: string;
  time: string;
  location: string;
  description: string;
  organizer: string;
  registrationOpen: boolean;
  attendees: number;
  maxAttendees: number;
  featured: boolean;
}

export interface Investment {
  id: string;
  title: string;
  type: 'government' | 'private' | 'land' | 'factory' | 'joint-venture' | 'tender';
  value: string;
  location: string;
  deadline: string;
  description: string;
  contact: string;
  sector: string;
}

export interface BusinessRequest {
  id: string;
  type: 'supplier' | 'distributor' | 'investor' | 'logistics' | 'joint-venture';
  title: string;
  description: string;
  company: string;
  budget: string;
  deadline: string;
  postedAt: string;
  responses: number;
  isUrgent: boolean;
}

export const CATEGORIES = [
  'All', 'Industry', 'Food', 'Construction', 'Oil & Gas', 'Medical',
  'Technology', 'Tourism', 'Hotels', 'Transport', 'Agriculture',
  'Retail', 'Services', 'Import/Export',
];

export const businesses: Business[] = [
  {
    id: '1',
    name: 'Kurdistan Steel Industries',
    nameAr: 'صناعات كردستان للصلب',
    nameKu: 'پیشەسازی کوردستان بۆ ئاسن',
    category: 'Industry',
    subcategory: 'Manufacturing',
    description: 'Leading steel manufacturer in Iraqi Kurdistan, producing construction-grade steel bars, beams, and structural components. ISO 9001 certified with over 25 years of industry excellence.',
    membershipNumber: 'KCC-2019-0045',
    membershipStatus: 'premium',
    memberSince: '2019-03-15',
    expiryDate: '2026-03-14',
    yearsExperience: 25,
    employees: 350,
    address: 'Industrial Zone, Erbil, Kurdistan Region',
    phone: '+964 750 123 4567',
    whatsapp: '+964 750 123 4567',
    email: 'info@ksi-steel.com',
    website: 'www.ksi-steel.com',
    products: ['Steel Bars', 'I-Beams', 'Steel Sheets', 'Rebar', 'Wire Mesh'],
    services: ['Custom Fabrication', 'Delivery', 'Technical Consultation'],
    rating: 4.8,
    reviewCount: 124,
    isPremium: true,
    isVerified: true,
    owner: 'Karwan Hamad Ibrahim',
    lat: 36.1911,
    lng: 44.0091,
    workingHours: 'Sat–Thu: 8:00–17:00',
    colorAccent: '#1A3A7A',
  },
  {
    id: '2',
    name: 'Erbil Grand Hotel & Resort',
    nameAr: 'فندق أربيل الكبير والمنتجع',
    nameKu: 'هۆتێلی گەورەی هەولێر',
    category: 'Hotels',
    subcategory: 'Hospitality',
    description: 'Five-star luxury hotel in the heart of Erbil offering world-class accommodation, conference facilities, and fine dining. The preferred choice for business travelers and delegations.',
    membershipNumber: 'KCC-2017-0089',
    membershipStatus: 'premium',
    memberSince: '2017-06-01',
    expiryDate: '2026-05-31',
    yearsExperience: 15,
    employees: 420,
    address: 'Gulan Street, Erbil City Center',
    phone: '+964 750 234 5678',
    whatsapp: '+964 750 234 5678',
    email: 'reservations@erbilgrand.com',
    website: 'www.erbilgrand.com',
    products: ['Luxury Rooms', 'Suites', 'Conference Halls', 'Restaurant'],
    services: ['Event Management', 'Business Center', 'Airport Transfer'],
    rating: 4.9,
    reviewCount: 312,
    isPremium: true,
    isVerified: true,
    owner: 'Sirwan Aziz Mustafa',
    lat: 36.1901,
    lng: 44.0120,
    workingHours: '24/7',
    colorAccent: '#C9A227',
  },
  {
    id: '3',
    name: 'Hawler Medical Center',
    nameAr: 'مركز هولير الطبي',
    nameKu: 'سەنتەری تیمارستانی هەولێر',
    category: 'Medical',
    subcategory: 'Healthcare',
    description: 'State-of-the-art medical facility providing comprehensive healthcare services with international standards. Equipped with the latest medical technology and staffed by experienced specialists.',
    membershipNumber: 'KCC-2020-0102',
    membershipStatus: 'active',
    memberSince: '2020-01-10',
    expiryDate: '2026-01-09',
    yearsExperience: 12,
    employees: 280,
    address: 'Ankawa Road, Erbil',
    phone: '+964 750 345 6789',
    whatsapp: '+964 750 345 6789',
    email: 'info@hawlermed.com',
    website: 'www.hawlermed.com',
    products: ['Outpatient Clinics', 'Surgical Center', 'Diagnostics', 'Pharmacy'],
    services: ['Emergency Care', 'Lab Tests', 'Radiology', 'Specialist Consultations'],
    rating: 4.7,
    reviewCount: 89,
    isPremium: false,
    isVerified: true,
    owner: 'Dr. Shakhawan Jamal',
    lat: 36.2050,
    lng: 44.0012,
    workingHours: '24/7 Emergency | Clinics: 8:00–20:00',
    colorAccent: '#10B981',
  },
  {
    id: '4',
    name: 'Kurdistan Food Industries',
    nameAr: 'صناعات كردستان الغذائية',
    nameKu: 'پیشەسازی خواردنی کوردستان',
    category: 'Food',
    subcategory: 'Manufacturing',
    description: 'Premier food processing company producing a wide range of packaged foods, dairy products, and beverages. Certified HACCP and ISO 22000 with distribution across Iraq and the region.',
    membershipNumber: 'KCC-2018-0067',
    membershipStatus: 'premium',
    memberSince: '2018-07-20',
    expiryDate: '2026-07-19',
    yearsExperience: 18,
    employees: 190,
    address: 'Makhmur Industrial Zone, Erbil',
    phone: '+964 750 456 7890',
    whatsapp: '+964 750 456 7890',
    email: 'sales@kfood.iq',
    products: ['Dairy Products', 'Juices', 'Snacks', 'Cooking Oil', 'Pasta'],
    services: ['Wholesale Distribution', 'Private Label', 'Export'],
    rating: 4.6,
    reviewCount: 67,
    isPremium: true,
    isVerified: true,
    owner: 'Bakar Omer Rashid',
    lat: 35.7757,
    lng: 43.5975,
    workingHours: 'Sat–Thu: 7:00–16:00',
    colorAccent: '#F59E0B',
  },
  {
    id: '5',
    name: 'Erbil Technology Hub',
    nameAr: 'مركز أربيل للتكنولوجيا',
    nameKu: 'هەڵکەوتگای تەکنەلۆژیای هەولێر',
    category: 'Technology',
    subcategory: 'IT Services',
    description: 'Kurdistan\'s leading technology company providing software development, IT infrastructure, cybersecurity, and digital transformation services to government and private sector clients.',
    membershipNumber: 'KCC-2021-0123',
    membershipStatus: 'active',
    memberSince: '2021-04-05',
    expiryDate: '2026-04-04',
    yearsExperience: 8,
    employees: 95,
    address: 'Gulan Street, IT Tower, Erbil',
    phone: '+964 750 567 8901',
    whatsapp: '+964 750 567 8901',
    email: 'hello@etecherbil.com',
    website: 'www.etecherbil.com',
    products: ['ERP Systems', 'Mobile Apps', 'Cloud Solutions', 'Security Systems'],
    services: ['Software Development', 'IT Consulting', 'Cybersecurity', 'Training'],
    rating: 4.7,
    reviewCount: 45,
    isPremium: false,
    isVerified: true,
    owner: 'Zhala Karim Najm',
    lat: 36.1888,
    lng: 44.0155,
    workingHours: 'Sat–Thu: 9:00–18:00',
    colorAccent: '#6366F1',
  },
  {
    id: '6',
    name: 'Kurdistan Oil Services Co.',
    nameAr: 'شركة كردستان لخدمات النفط',
    nameKu: 'کۆمپانیای خزمەتگوزاری نەوتی کوردستان',
    category: 'Oil & Gas',
    subcategory: 'Oilfield Services',
    description: 'Specialized oilfield services company providing drilling support, well services, and equipment supply to oil and gas companies operating in the Kurdistan Region.',
    membershipNumber: 'KCC-2016-0034',
    membershipStatus: 'premium',
    memberSince: '2016-09-12',
    expiryDate: '2026-09-11',
    yearsExperience: 20,
    employees: 520,
    address: 'Kirkuk Road, Industrial Area, Erbil',
    phone: '+964 750 678 9012',
    whatsapp: '+964 750 678 9012',
    email: 'contracts@kosc.com',
    website: 'www.kosc.com',
    products: ['Drilling Equipment', 'Pipeline Fittings', 'Safety Equipment'],
    services: ['Well Drilling', 'Pipeline Construction', 'Maintenance', 'Inspection'],
    rating: 4.9,
    reviewCount: 156,
    isPremium: true,
    isVerified: true,
    owner: 'Ako Hama Salih',
    lat: 36.1500,
    lng: 44.1000,
    workingHours: 'Sat–Thu: 7:30–17:30',
    colorAccent: '#374151',
  },
  {
    id: '7',
    name: 'Erbil Construction & Development',
    nameAr: 'أربيل للإنشاء والتطوير',
    nameKu: 'هەولێر بۆ بیناسازی و گەشەپێدان',
    category: 'Construction',
    subcategory: 'Civil Engineering',
    description: 'Full-service construction company specializing in residential, commercial, and infrastructure projects across Kurdistan. With a track record of 500+ completed projects.',
    membershipNumber: 'KCC-2015-0028',
    membershipStatus: 'premium',
    memberSince: '2015-11-08',
    expiryDate: '2026-11-07',
    yearsExperience: 22,
    employees: 680,
    address: '100 Meter Street, Erbil',
    phone: '+964 750 789 0123',
    whatsapp: '+964 750 789 0123',
    email: 'info@ecd-erbil.com',
    products: ['Residential Buildings', 'Commercial Complexes', 'Roads', 'Bridges'],
    services: ['Design', 'Construction', 'Project Management', 'Supervision'],
    rating: 4.6,
    reviewCount: 98,
    isPremium: true,
    isVerified: true,
    owner: 'Dilshad Hassan Ahmad',
    lat: 36.1967,
    lng: 44.0234,
    workingHours: 'Sat–Thu: 8:00–17:00',
    colorAccent: '#D97706',
  },
  {
    id: '8',
    name: 'Kurdistan Import & Export Group',
    nameAr: 'مجموعة كردستان للاستيراد والتصدير',
    nameKu: 'گروپی کوردستان بۆ هاوردە و ناردن',
    category: 'Import/Export',
    subcategory: 'Trading',
    description: 'Major trading company with extensive networks in Turkey, Iran, Europe, and UAE. Specializing in consumer goods, industrial equipment, and agricultural commodities.',
    membershipNumber: 'KCC-2017-0056',
    membershipStatus: 'active',
    memberSince: '2017-02-14',
    expiryDate: '2026-02-13',
    yearsExperience: 16,
    employees: 145,
    address: 'Erbil International Road, Erbil',
    phone: '+964 750 890 1234',
    whatsapp: '+964 750 890 1234',
    email: 'trade@kieg.com',
    products: ['Consumer Electronics', 'Machinery', 'Agricultural Products', 'Textiles'],
    services: ['Import Clearance', 'Export Documentation', 'Logistics', 'Warehousing'],
    rating: 4.5,
    reviewCount: 73,
    isPremium: false,
    isVerified: true,
    owner: 'Saman Faraidoon Tahir',
    lat: 36.2100,
    lng: 44.0300,
    workingHours: 'Sat–Thu: 8:30–17:30',
    colorAccent: '#0891B2',
  },
  {
    id: '9',
    name: 'Zagros Logistics & Transport',
    nameAr: 'زاغروس للخدمات اللوجستية والنقل',
    nameKu: 'زاگرۆس بۆ خزمەتگوزاری لۆجستیک و گواستنەوە',
    category: 'Transport',
    subcategory: 'Freight & Logistics',
    description: 'Comprehensive logistics provider offering road freight, warehousing, and supply chain solutions. Operating a fleet of 200+ trucks across Iraq, Turkey, Iran, and the Gulf.',
    membershipNumber: 'KCC-2018-0078',
    membershipStatus: 'premium',
    memberSince: '2018-05-22',
    expiryDate: '2026-05-21',
    yearsExperience: 14,
    employees: 310,
    address: 'Ibrahim Khalil Road, Erbil',
    phone: '+964 750 901 2345',
    whatsapp: '+964 750 901 2345',
    email: 'ops@zagros-logistics.com',
    products: ['Road Freight', 'Air Cargo', 'Customs Clearance', 'Warehousing'],
    services: ['Door-to-Door Delivery', 'Supply Chain Management', 'Cold Chain'],
    rating: 4.7,
    reviewCount: 201,
    isPremium: true,
    isVerified: true,
    owner: 'Ranj Mohammed Ali',
    lat: 36.2234,
    lng: 44.0456,
    workingHours: 'Daily: 7:00–22:00',
    colorAccent: '#059669',
  },
  {
    id: '10',
    name: 'Kurdistan Agricultural Solutions',
    nameAr: 'الحلول الزراعية لكردستان',
    nameKu: 'چارەسەری کشتوکاڵی کوردستان',
    category: 'Agriculture',
    subcategory: 'Agribusiness',
    description: 'Modern agricultural company providing advanced farming solutions, irrigation systems, and agro-industrial processing. Transforming Kurdistan\'s agricultural sector with technology.',
    membershipNumber: 'KCC-2020-0145',
    membershipStatus: 'active',
    memberSince: '2020-08-30',
    expiryDate: '2026-08-29',
    yearsExperience: 10,
    employees: 175,
    address: 'Shaqlawa Road, Erbil',
    phone: '+964 750 012 3456',
    whatsapp: '+964 750 012 3456',
    email: 'info@kasolutions.iq',
    products: ['Seeds', 'Fertilizers', 'Irrigation Systems', 'Processed Foods'],
    services: ['Farm Consulting', 'Land Development', 'Equipment Supply'],
    rating: 4.4,
    reviewCount: 38,
    isPremium: false,
    isVerified: true,
    owner: 'Nasreen Qadir Omar',
    lat: 36.4000,
    lng: 44.3000,
    workingHours: 'Sat–Thu: 8:00–16:30',
    colorAccent: '#16A34A',
  },
];

export const marketPrices: MarketPrice[] = [
  // Gold
  { id: 'g1', category: 'gold', name: '24K Gold', nameAr: 'ذهب 24 قيراط', price: 1950.50, currency: 'USD', change: 12.30, changePercent: 0.63, unit: '/oz', updatedAt: '10:30 AM' },
  { id: 'g2', category: 'gold', name: '22K Gold', nameAr: 'ذهب 22 قيراط', price: 1787.96, currency: 'USD', change: 11.28, changePercent: 0.63, unit: '/oz', updatedAt: '10:30 AM' },
  { id: 'g3', category: 'gold', name: '21K Gold', nameAr: 'ذهب 21 قيراط', price: 1706.69, currency: 'USD', change: 10.76, changePercent: 0.63, unit: '/oz', updatedAt: '10:30 AM' },
  { id: 'g4', category: 'gold', name: '18K Gold', nameAr: 'ذهب 18 قيراط', price: 1462.88, currency: 'USD', change: -5.20, changePercent: -0.35, unit: '/oz', updatedAt: '10:30 AM' },
  // Currency
  { id: 'c1', category: 'currency', name: 'USD / IQD', nameAr: 'دولار / دينار', price: 1310.00, currency: 'IQD', change: -2.00, changePercent: -0.15, unit: '', updatedAt: '10:15 AM' },
  { id: 'c2', category: 'currency', name: 'EUR / IQD', nameAr: 'يورو / دينار', price: 1432.50, currency: 'IQD', change: 5.50, changePercent: 0.39, unit: '', updatedAt: '10:15 AM' },
  { id: 'c3', category: 'currency', name: 'GBP / IQD', nameAr: 'جنيه / دينار', price: 1645.00, currency: 'IQD', change: 8.20, changePercent: 0.50, unit: '', updatedAt: '10:15 AM' },
  { id: 'c4', category: 'currency', name: 'TRY / IQD', nameAr: 'ليرة / دينار', price: 38.50, currency: 'IQD', change: 0.30, changePercent: 0.78, unit: '', updatedAt: '10:15 AM' },
  // Oil
  { id: 'o1', category: 'oil', name: 'Brent Crude', nameAr: 'برنت', price: 82.45, currency: 'USD', change: -0.85, changePercent: -1.02, unit: '/bbl', updatedAt: '10:00 AM' },
  { id: 'o2', category: 'oil', name: 'WTI Crude', nameAr: 'خام غرب تكساس', price: 78.30, currency: 'USD', change: -0.72, changePercent: -0.91, unit: '/bbl', updatedAt: '10:00 AM' },
  // Fuel
  { id: 'f1', category: 'fuel', name: 'Gasoline', nameAr: 'بنزين', price: 750, currency: 'IQD', change: 0, changePercent: 0, unit: '/L', updatedAt: '9:00 AM' },
  { id: 'f2', category: 'fuel', name: 'Diesel', nameAr: 'ديزل', price: 650, currency: 'IQD', change: 0, changePercent: 0, unit: '/L', updatedAt: '9:00 AM' },
  // Commodities
  { id: 'm1', category: 'commodity', name: 'Steel (Rebar)', nameAr: 'حديد مسلح', price: 850000, currency: 'IQD', change: 15000, changePercent: 1.80, unit: '/ton', updatedAt: '9:30 AM' },
  { id: 'm2', category: 'commodity', name: 'Cement (50kg)', nameAr: 'إسمنت', price: 9500, currency: 'IQD', change: -200, changePercent: -2.06, unit: '/bag', updatedAt: '9:30 AM' },
  { id: 'm3', category: 'commodity', name: 'Wheat', nameAr: 'قمح', price: 420000, currency: 'IQD', change: 5000, changePercent: 1.20, unit: '/ton', updatedAt: '9:30 AM' },
  { id: 'm4', category: 'commodity', name: 'Rice', nameAr: 'أرز', price: 1200000, currency: 'IQD', change: 0, changePercent: 0, unit: '/ton', updatedAt: '9:30 AM' },
  { id: 'm5', category: 'commodity', name: 'Copper', nameAr: 'نحاس', price: 8450, currency: 'USD', change: 120, changePercent: 1.44, unit: '/ton', updatedAt: '9:30 AM' },
  { id: 'm6', category: 'commodity', name: 'Sugar', nameAr: 'سكر', price: 980000, currency: 'IQD', change: -10000, changePercent: -1.01, unit: '/ton', updatedAt: '9:30 AM' },
];

export const newsItems: NewsItem[] = [
  {
    id: 'n1',
    title: 'Erbil Chamber Signs MoU with Turkish Business Council',
    titleAr: 'غرفة أربيل توقع مذكرة تفاهم مع مجلس الأعمال التركي',
    summary: 'A landmark agreement to boost bilateral trade between Kurdistan Region and Turkey, covering key sectors including construction, agriculture, and technology.',
    content: 'The Erbil Chamber of Commerce and Industry (ECCI) has signed a Memorandum of Understanding with the Turkish-Iraqi Business Council (TIBC) to strengthen trade relations and facilitate business exchanges between the two regions. The MoU, signed at a ceremony attended by senior officials from both sides, covers cooperation in trade facilitation, joint exhibitions, business matchmaking, and information exchange.\n\nThe agreement is expected to significantly boost the already substantial trade volume between Kurdistan Region and Turkey, which currently stands at over $7 billion annually. Key sectors covered include construction materials, food products, agriculture, technology, and manufacturing.\n\n"This partnership will open new doors for our member companies to access Turkish markets and attract Turkish investment to Kurdistan Region," said ECCI President during the signing ceremony.',
    category: 'news',
    publishedAt: '2026-08-04',
    source: 'Erbil Chamber of Commerce',
    readTime: 4,
  },
  {
    id: 'n2',
    title: 'Kurdistan Region Launches $2B Industrial Investment Package',
    titleAr: 'إقليم كردستان يطلق حزمة استثمارية صناعية بقيمة ملياري دولار',
    summary: 'The Kurdistan Regional Government announces a comprehensive investment package targeting industrial zones across Erbil, Sulaymaniyah, and Duhok.',
    content: 'The Kurdistan Regional Government (KRG) has announced a landmark $2 billion industrial investment package designed to transform the region into a manufacturing and logistics hub for the Middle East. The package includes tax incentives, land allocation, and infrastructure development across designated industrial zones.\n\nThe initiative targets five key sectors: agro-processing, pharmaceuticals, textiles, construction materials, and renewable energy. Eligible investors will benefit from a 10-year tax holiday, subsidized land lease rates, and streamlined licensing procedures through a new one-stop-shop facility.\n\nInternational investment roadshows are planned in Dubai, Istanbul, Berlin, and London over the next quarter to attract foreign direct investment.',
    category: 'investment',
    publishedAt: '2026-08-03',
    source: 'Kurdistan Regional Government',
    readTime: 5,
  },
  {
    id: 'n3',
    title: 'New Import Regulations for Agricultural Products Announced',
    titleAr: 'إعلان لوائح استيراد جديدة للمنتجات الزراعية',
    summary: 'Updated phytosanitary requirements and documentation procedures for importing fresh produce, grains, and processed foods into Kurdistan Region.',
    content: 'The Ministry of Trade and Industry has issued new regulations governing the importation of agricultural products into Kurdistan Region. Effective from September 1, 2026, all importers of fresh produce, grains, and processed foods will be required to submit updated phytosanitary certificates from accredited laboratories in the country of origin.\n\nKey changes include: mandatory pre-shipment inspection for all fruit and vegetable imports, enhanced traceability requirements for processed food products, and a new electronic submission system for import declarations. Importers are advised to register with the new online portal before the effective date.',
    category: 'regulation',
    publishedAt: '2026-08-02',
    source: 'Ministry of Trade & Industry',
    readTime: 3,
  },
  {
    id: 'n4',
    title: 'Annual Business Excellence Awards Nominations Open',
    titleAr: 'فتح باب الترشح لجوائز التميز التجاري السنوية',
    summary: 'Erbil Chamber invites member companies to nominate for the prestigious 2026 Kurdistan Business Excellence Awards across 12 categories.',
    content: 'The Erbil Chamber of Commerce and Industry is pleased to announce that nominations are now open for the 2026 Kurdistan Business Excellence Awards, the most prestigious business recognition program in the region.\n\nAward categories include: Best Exporter, Best Industrial Company, Best Technology Company, Best SME, Best Woman-Led Business, Environmental Excellence, Best Employer, and Innovation Award among others.\n\nEligibility: All member companies in good standing with a minimum of 2 years of operation. Nomination deadline: September 30, 2026. Award ceremony: November 15, 2026.',
    category: 'announcement',
    publishedAt: '2026-08-01',
    source: 'Erbil Chamber of Commerce',
    readTime: 3,
  },
  {
    id: 'n5',
    title: 'Updated VAT Guidelines for Kurdistan Businesses',
    titleAr: 'إرشادات ضريبة القيمة المضافة المحدثة لشركات كردستان',
    summary: 'The Federal Tax Authority releases updated Value Added Tax guidance affecting businesses operating in the Kurdistan Region with annual revenue above IQD 500 million.',
    content: 'The Federal Board of Supreme Audit, in coordination with Kurdistan Regional Government\'s financial authorities, has released updated guidance on Value Added Tax obligations for businesses operating in Kurdistan Region. The updated guidelines clarify registration thresholds, invoice requirements, and filing deadlines.\n\nBusinesses with annual revenue exceeding IQD 500 million are required to register for VAT by October 1, 2026. The standard VAT rate remains at 15%. Exemptions continue to apply for essential food items, medicines, and educational services.',
    category: 'tax',
    publishedAt: '2026-07-30',
    source: 'Federal Tax Authority',
    readTime: 4,
  },
];

export const events: EventItem[] = [
  {
    id: 'e1',
    title: 'Kurdistan International Business Forum 2026',
    type: 'forum',
    date: '2026-09-15',
    time: '9:00 AM',
    location: 'Erbil International Hotel, Erbil',
    description: 'The premier annual gathering of business leaders, government officials, and international investors. Features keynote speeches, panel discussions, B2B meetings, and a prestigious awards ceremony.',
    organizer: 'Erbil Chamber of Commerce & Industry',
    registrationOpen: true,
    attendees: 847,
    maxAttendees: 1500,
    featured: true,
  },
  {
    id: 'e2',
    title: 'Kurdistan Construction & Real Estate Expo',
    type: 'exhibition',
    date: '2026-09-22',
    time: '10:00 AM',
    location: 'Erbil International Fairground',
    description: 'Three-day exhibition showcasing the latest in construction technology, building materials, architectural design, and real estate development. 200+ exhibitors from 30 countries.',
    organizer: 'Kurdistan Contractors Association',
    registrationOpen: true,
    attendees: 423,
    maxAttendees: 5000,
    featured: true,
  },
  {
    id: 'e3',
    title: 'Digital Transformation Workshop for SMEs',
    type: 'workshop',
    date: '2026-08-20',
    time: '9:00 AM',
    location: 'Erbil Chamber Training Center',
    description: 'Practical full-day workshop helping small and medium enterprises adopt digital tools, e-commerce, and cloud solutions. Includes hands-on sessions with leading tech providers.',
    organizer: 'Erbil Chamber of Commerce & Industry',
    registrationOpen: true,
    attendees: 67,
    maxAttendees: 100,
    featured: false,
  },
  {
    id: 'e4',
    title: 'Kurdistan Food & Agriculture Trade Fair',
    type: 'fair',
    date: '2026-10-05',
    time: '9:00 AM',
    location: 'Erbil International Fairground',
    description: 'Annual trade fair connecting food producers, processors, retailers, and buyers. Features product launches, investment meetings, and networking opportunities.',
    organizer: 'Kurdistan Agricultural Producers Association',
    registrationOpen: true,
    attendees: 234,
    maxAttendees: 3000,
    featured: false,
  },
  {
    id: 'e5',
    title: 'Oil & Gas Industry Conference Kurdistan 2026',
    type: 'conference',
    date: '2026-10-18',
    time: '8:30 AM',
    location: 'Divan Erbil Hotel',
    description: 'International conference for oil and gas professionals covering exploration, production, policy, and investment opportunities in Kurdistan Region.',
    organizer: 'Kurdistan Oil & Gas Council',
    registrationOpen: false,
    attendees: 512,
    maxAttendees: 800,
    featured: false,
  },
];

export const investments: Investment[] = [
  {
    id: 'i1',
    title: 'Erbil Technology & Innovation Park',
    type: 'government',
    value: '$450 Million',
    location: 'North Erbil Industrial Zone',
    deadline: '2026-10-01',
    description: 'KRG invites qualified developers to bid for the development of a 200-hectare technology and innovation park. The project includes R&D facilities, incubators, clean energy infrastructure, and mixed-use development.',
    contact: 'invest@krg-moi.gov.iq',
    sector: 'Technology',
  },
  {
    id: 'i2',
    title: 'Industrial Land — 50 Plots Available',
    type: 'land',
    value: 'From $250,000/plot',
    location: 'Makhmur Industrial Zone',
    deadline: '2026-09-15',
    description: '50 industrial land plots ranging from 2,000 to 20,000 sqm available for manufacturing facilities. Infrastructure ready: electricity, water, roads, and fiber connectivity. 10-year tax incentive for new factories.',
    contact: 'lands@erbil-invest.gov.iq',
    sector: 'Manufacturing',
  },
  {
    id: 'i3',
    title: 'Modern Flour Mill — For Sale',
    type: 'factory',
    value: '$8.5 Million',
    location: 'Khabat, Erbil Governorate',
    deadline: 'Open',
    description: 'Fully operational flour mill with 500 ton/day capacity. Modern German-made equipment, 5,000 sqm facility, 3 grain storage silos (50,000 ton capacity). Operational staff available for transition.',
    contact: '+964 750 111 2222',
    sector: 'Food Processing',
  },
  {
    id: 'i4',
    title: 'Solar Energy Farm — Joint Venture',
    type: 'joint-venture',
    value: '$120 Million',
    location: 'Makhmur District',
    deadline: '2026-11-30',
    description: 'Seeking strategic investor for 100 MW solar farm. KRG has approved 500 hectares of land. Power purchase agreement with government utility company guaranteed for 25 years. Strong ROI with green energy incentives.',
    contact: 'energy@krg-mnr.gov.iq',
    sector: 'Energy',
  },
];

export const businessRequests: BusinessRequest[] = [
  {
    id: 'r1',
    type: 'supplier',
    title: 'Looking for Packaging Suppliers — Food Grade',
    description: 'Large food manufacturer seeking local or regional suppliers for food-grade plastic and cardboard packaging. Annual volume: 500 tons. Must have ISO or HACCP certification.',
    company: 'Kurdistan Food Industries',
    budget: '$200,000/year',
    deadline: '2026-08-31',
    postedAt: '2026-08-01',
    responses: 12,
    isUrgent: true,
  },
  {
    id: 'r2',
    type: 'distributor',
    title: 'Seeking Distribution Partner — Sulaymaniyah & Duhok',
    description: 'Established FMCG company looking for experienced distributors in Sulaymaniyah and Duhok governorates. Exclusive territory rights offered. Must have own warehouse and fleet.',
    company: 'Erbil Consumer Goods Co.',
    budget: 'Commission-based',
    deadline: '2026-09-15',
    postedAt: '2026-07-28',
    responses: 7,
    isUrgent: false,
  },
  {
    id: 'r3',
    type: 'investor',
    title: 'Seeking Investor for Hotel Expansion Project',
    description: 'Profitable 4-star hotel in central Erbil seeking investor for 80-room expansion. Current occupancy: 85%. Detailed financial projections available on request.',
    company: 'Erbil Hospitality Group',
    budget: '$15 Million',
    deadline: '2026-10-01',
    postedAt: '2026-07-25',
    responses: 4,
    isUrgent: false,
  },
  {
    id: 'r4',
    type: 'logistics',
    title: 'Need Logistics Partner for Iran Border Crossing',
    description: 'Import company seeking reliable logistics partner experienced with Iran (Bashmakh) border customs procedures. Monthly volume: 50+ trucks. Competitive rates required.',
    company: 'Kurdistan Import Group',
    budget: 'Per-shipment negotiation',
    deadline: '2026-08-15',
    postedAt: '2026-07-30',
    responses: 18,
    isUrgent: true,
  },
];

export const CURRENT_MEMBER = {
  name: 'Mohammed Al-Rashidi',
  nameAr: 'محمد الرشيدي',
  company: 'Al-Rashidi Trading Co.',
  membershipNumber: 'KCC-2020-0892',
  membershipStatus: 'premium' as const,
  memberSince: '2020-09-01',
  expiryDate: '2026-08-31',
  category: 'Import/Export',
  avatar: 'MR',
};
