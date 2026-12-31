export const CLINIC_INFO = {
  name: 'Gazikent Diş Kliniği',
  dentist: 'Mehmet Kaya',
  dentistTitle: 'Diş Hekimi',
  phoneDisplay: '0532 517 19 95',
  phoneHref: 'tel:+905325171995',
  whatsappNumber: '905325171995',
  whatsappBaseUrl: 'https://wa.me/905325171995',
  location: 'Gaziantep, Türkiye',
  logoPath: '/assets/aistudio/Gazikent_Di__Klini_i_Logosu__2__f36ff738.png',
};

// Every single image URL below is assigned to EXACTLY ONE slot across the entire site.
export const IMAGES = {
  // Hero Section (3 unique)
  heroSmile: '/src/assets/images/smile_aesthetic_care_1798717346531.jpg',
  heroSuite: '/src/assets/images/clinic_room_real_1_1798725622725.jpg',
  heroDetail: '/src/assets/images/hero_clinic_detail_1798718270023.jpg',

  // About Section (1 unique)
  aboutReception: '/src/assets/images/clinic_reception_real_1798725622008.jpg',

  // Why Us Section (1 unique)
  whyUs: '/src/assets/images/why_us_clinic_real_1798725622440.jpg',

  // Treatments Section (9 unique)
  implant: '/src/assets/images/clinic_digital_tech_1798717346740.jpg',
  zirconia: '/src/assets/images/dental_precision_craft_1798717347573.jpg',
  whitening: '/src/assets/images/treatment_whitening_1798718001173.jpg',
  rootCanal: '/src/assets/images/treatment_rootcanal_1798718001626.jpg',
  smileDesign: '/src/assets/images/treatment_smile_design_1798718271352.jpg',
  orthodontics: '/src/assets/images/treatment_orthodontics_1798718002082.jpg',
  filling: '/src/assets/images/treatment_filling_1798718001630.jpg',
  cleaning: '/src/assets/images/treatment_cleaning_1798718002742.jpg',
  pediatric: '/src/assets/images/treatment_pediatric_1798718003764.jpg',

  // Gallery Section (3 unique realistic clinic photos)
  galleryRoom: '/src/assets/images/clinic_room_real_2_1798725622923.jpg',
  galleryLounge: '/src/assets/images/clinic_waiting_real_1798725623357.jpg',
  gallerySterilization: '/src/assets/images/clinic_sterilization_real_1798725624269.jpg',

  // Treatment Journey Section (5 unique)
  journey01: '/src/assets/images/journey_01_consultation_1798718640817.jpg',
  journey02: '/src/assets/images/journey_02_examination_1798718641018.jpg',
  journey03: '/src/assets/images/journey_03_planning_1798718642409.jpg',
  journey04: '/src/assets/images/journey_04_procedure_1798718642455.jpg',
  journey05: '/src/assets/images/journey_05_followup_1798718641700.jpg',
};

export type TreatmentCategory =
  | 'all'
  | 'estetik'
  | 'implant-protez'
  | 'koruyucu'
  | 'cocuk';

export interface Treatment {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: Exclude<TreatmentCategory, 'all'>;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  highlights: string[];
  processSteps: string[];
}

export const TREATMENT_CATEGORIES: { id: TreatmentCategory; label: string }[] = [
  { id: 'all', label: 'Tüm Tedaviler' },
  { id: 'estetik', label: 'Estetik' },
  { id: 'implant-protez', label: 'İmplant & Protez' },
  { id: 'koruyucu', label: 'Koruyucu & Genel' },
  { id: 'cocuk', label: 'Çocuk' },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'implant-tedavisi',
    title: 'İmplant Tedavisi',
    shortDesc: 'Eksik dişlerin yerine doğal görünümlü, uzun ömürlü ve konforlu titanyum kök uygulamaları.',
    fullDesc:
      'İmplant tedavisi, diş kaybı yaşanan bölgelerde çene kemiğine biyouyumlu titanyum köklerin yerleştirilmesiyle doğal diş fonksiyonu ve estetiğinin yeniden kazandırılmasını hedefler. Planlama aşamasında ağız içi yapı detaylı olarak değerlendirilir.',
    category: 'implant-protez',
    categoryLabel: 'İmplant & Protez',
    image: IMAGES.implant,
    imageAlt: 'Modern dijital görüntüleme ve implant planlama odası',
    highlights: [
      'Biyouyumlu ve dayanıklı materyal seçenekleri',
      'Komşu doğal dişlere müdahale gerektirmeyen yapı',
      'Kişiye özel cerrahi ve protez planlaması',
    ],
    processSteps: [
      'Detaylı ağız muayenesi ve görüntüleme değerlendirmesi',
      'Tedavi takviminin ve implant planının oluşturulması',
      'Steril klinik koşullarda uygulama ve iyileşme takibi',
      'Kişiye özel üst yapı protezinin yerleştirilmesi',
    ],
  },
  {
    id: 'zirkonyum-kaplama',
    title: 'Zirkonyum Kaplama',
    shortDesc: 'Doğal diş ışık geçirgenliğine yakın, metal desteksiz ve diş eti dostu estetik kaplamalar.',
    fullDesc:
      'Zirkonyum kaplamalar, yüksek dayanıklılıkları ve doğal diş minesine benzeyen ışık geçirgenlikleri sayesinde hem ön hem de arka dişlerde estetik ve güvenilir bir çözüm sunar. Metal içermeyen yapısı diş eti uyumu açısından avantaj sağlar.',
    category: 'implant-protez',
    categoryLabel: 'İmplant & Protez',
    image: IMAGES.zirconia,
    imageAlt: 'Zirkonyum kuron ve şeffaf plak stüdyo detayı',
    highlights: [
      'Metal desteksiz, doğal ışık geçirgenliği',
      'Yüksek çiğneme direnci ve uzun ömürlü kullanım',
      'Diş eti kenarlarıyla estetik uyum',
    ],
    processSteps: [
      'Estetik değerlendirme ve renk tonu seçimi',
      'Hassas ölçü alma ve geçici koruma uygulaması',
      'Dijital hassasiyetle hazırlanan zirkonyum prova süreci',
      'Son kontrol ve kalıcı yapıştırma işlemi',
    ],
  },
  {
    id: 'dis-beyazlatma',
    title: 'Diş Beyazlatma',
    shortDesc: 'Mine dokusunu koruyarak diş rengini kontrollü ve dengeli biçimde aydınlatan profesyonel bakım.',
    fullDesc:
      'Günlük beslenme alışkanlıkları ve zamanla oluşan renklenmeler, hekim kontrolünde uygulanan profesyonel beyazlatma yöntemleriyle güvenli biçimde hafifletilir. Uygulama öncesinde diş ve diş eti sağlığı mutlaka değerlendirilir.',
    category: 'estetik',
    categoryLabel: 'Estetik',
    image: IMAGES.whitening,
    imageAlt: 'Profesyonel LED diş beyazlatma uygulaması',
    highlights: [
      'Hekim kontrolünde güvenli aydınlatma protokolü',
      'Kişinin doğal tonuna uygun dengeli sonuç hedefi',
      'Mine hassasiyetine karşı koruyucu ön hazırlık',
    ],
    processSteps: [
      'Mevcut diş renginin tespiti ve yüzey temizliği',
      'Diş etlerinin koruyucu bariyerle güvenceye alınması',
      'Kontrollü beyazlatma seansının uygulanması',
      'İşlem sonrası bakım ve renk koruma önerileri',
    ],
  },
  {
    id: 'kanal-tedavisi',
    title: 'Kanal Tedavisi',
    shortDesc: 'Doğal dişi korumaya odaklanan, hassas ve ağrı kontrolü yüksek modern endodontik tedavi.',
    fullDesc:
      'İlerlemiş çürük veya travma nedeniyle hasar gören diş sinir dokusunun temizlenip şekillendirilerek doldurulması işlemidir. Amaç, doğal dişi mümkün olan en sağlıklı biçimde ağızda tutmaktır.',
    category: 'koruyucu',
    categoryLabel: 'Koruyucu & Genel',
    image: IMAGES.rootCanal,
    imageAlt: 'Modern dental mikroskop ve endodontik tedavi ekipmanları',
    highlights: [
      'Doğal dişin korunmasına odaklı yaklaşım',
      'Lokal anesteziyle konforlu seans deneyimi',
      'Modern cihazlarla hassas kanal temizliği',
    ],
    processSteps: [
      'Radyografik inceleme ve kök yapısının analizi',
      'Ağrı kontrolü sağlanarak kök kanallarının temizlenmesi',
      'Biyouyumlu dolgu materyalleriyle sızdırmaz kapatma',
      'Üst restorasyonun doğal forma uygun tamamlanması',
    ],
  },
  {
    id: 'gulus-tasarimi',
    title: 'Gülüş Tasarımı',
    shortDesc: 'Yüz oranları, dudak yapısı ve diş eti simetrisine göre kişiye özel planlanan estetik bütünlük.',
    fullDesc:
      'Gülüş tasarımı; yalnızca dişlerin rengini ya da şeklini değil, yüz hatlarıyla kurduğu doğal dengeyi de göz önünde bulunduran bütüncül bir yaklaşımdır. Kişinin beklentileri doğrultusunda sade ve abartıdan uzak bir estetik hedeflenir.',
    category: 'estetik',
    categoryLabel: 'Estetik',
    image: IMAGES.smileDesign,
    imageAlt: 'Doğal ve özgüvenli gülüş tasarımı portresi',
    imagePosition: 'center 20%',
    highlights: [
      'Yüz oranlarına uyumlu kişiye özel planlama',
      'Doğal ve abartısız estetik hedefleri',
      'Çok disiplinli tedavi kombinasyonu imkânı',
    ],
    processSteps: [
      'Beklenti görüşmesi ve detaylı estetik analiz',
      'Kişiye özel tedavi adımlarının şeffaf planlanması',
      'Gerekli beyazlatma, kaplama veya diş eti düzenlemeleri',
      'Son kontroller ve doğal gülüş uyumu',
    ],
  },
  {
    id: 'ortodonti',
    title: 'Ortodonti',
    shortDesc: 'Çapraşıklık ve kapanış bozukluklarına yönelik şeffaf plak ve klasik ortodontik çözümler.',
    fullDesc:
      'Ortodontik tedavi, dişlerin ve çene ilişkisinin ideal hizaya getirilmesini amaçlayarak hem estetik görünümü hem de çiğneme ve ağız hijyeni konforunu iyileştirir. İhtiyaca göre farklı aparey seçenekleri değerlendirilir.',
    category: 'estetik',
    categoryLabel: 'Estetik',
    image: IMAGES.orthodontics,
    imageAlt: 'Şeffaf ortodontik plak ve diş modeli',
    highlights: [
      'Estetik şeffaf plak veya braket seçenekleri',
      'Hem gençler hem yetişkinler için uygun planlar',
      'Düzenli kontrollerle kademeli ve güvenli hizalama',
    ],
    processSteps: [
      'Ağız içi ve kapanış ilişkisi değerlendirmesi',
      'Uygun ortodontik yöntemin birlikte belirlenmesi',
      'Periyodik kontrol ve ilerleme takibi',
      'Pekiştirme süreciyle kalıcılığın desteklenmesi',
    ],
  },
  {
    id: 'dis-dolgusu',
    title: 'Diş Dolgusu',
    shortDesc: 'Diş rengiyle birebir uyumlu, estetik ve dayanıklı kompozit restorasyon uygulamaları.',
    fullDesc:
      'Çürük veya kırık nedeniyle doku kaybına uğramış dişlerin, doğal diş rengine uyum sağlayan estetik kompozit materyallerle onarılmasıdır. Sağlıklı diş dokusu maksimum düzeyde korunarak fonksiyon geri kazandırılır.',
    category: 'koruyucu',
    categoryLabel: 'Koruyucu & Genel',
    image: IMAGES.filling,
    imageAlt: 'Estetik kompozit dolgu renk skalası ve restorasyon araçları',
    highlights: [
      'Doğal diş rengiyle uyumlu estetik görünüm',
      'Sağlam diş dokusunu koruyan hassas hazırlık',
      'Hızlı ve konforlu klinik uygulama',
    ],
    processSteps: [
      'Hasarlı veya çürük dokunun özenle temizlenmesi',
      'Diş tonuna en uygun dolgu renginin seçimi',
      'Katmanlı uygulama ve anatomik şekillendirme',
      'Kapanış uyumu ve yüzey parlatma kontrolü',
    ],
  },
  {
    id: 'dis-tasi-temizligi',
    title: 'Diş Taşı Temizliği',
    shortDesc: 'Diş eti sağlığını korumaya yardımcı olan nazik, kapsamlı plak ve tartar temizliği.',
    fullDesc:
      'Düzenli fırçalamayla uzaklaştırılamayan diş taşı birikimleri, zamanla diş eti hassasiyetine yol açabilir. Profesyonel temizlik ve polisaj işlemiyle ağız hijyeni tazelenir ve düzenli koruyucu bakım desteklenir.',
    category: 'koruyucu',
    categoryLabel: 'Koruyucu & Genel',
    image: IMAGES.cleaning,
    imageAlt: 'Modern ultrasonik diş taşı temizliği ve hijyen tepsisi',
    highlights: [
      'Diş eti sağlığını koruyan düzenli bakım',
      'Yüzey lekelerini hafifleten polisaj uygulaması',
      'Kişiye özel günlük ağız bakım bilgilendirmesi',
    ],
    processSteps: [
      'Diş eti sağlığı ve plak birikimi kontrolü',
      'Ultrasonik cihazlarla nazik tartar temizliği',
      'Pürüzsüz yüzey için parlatma (polisaj) işlemi',
      'Kontrol sıklığı ve doğru fırçalama önerileri',
    ],
  },
  {
    id: 'cocuk-dis-hekimligi',
    title: 'Çocuk Diş Hekimliği',
    shortDesc: 'Çocukların klinik ortamına güvenle alışmasını sağlayan sabırlı, koruyucu ve nazik bakım.',
    fullDesc:
      'Süt dişlerinin sağlığı, daimi dişlerin doğru yerleşimi ve çocukların özgüvenli gülüş gelişimi açısından büyük önem taşır. Sakin iletişim ve koruyucu uygulamalarla çocuklara olumlu bir diş hekimi deneyimi sunulur.',
    category: 'cocuk',
    categoryLabel: 'Çocuk',
    image: IMAGES.pediatric,
    imageAlt: 'Çocuklara uygun aydınlık ve sakin diş kliniği ortamı',
    imagePosition: 'center 25%',
    highlights: [
      'Çocuklara özel sakin ve güven verici iletişim',
      'Çürük önleyici koruyucu uygulamalar',
      'Ailelere yönelik ağız ve beslenme rehberliği',
    ],
    processSteps: [
      'Klinik ortamına yumuşak tanışma ve ilk muayene',
      'Gelişim dönemine uygun koruyucu bakım planı',
      'Gerekli dolgu veya flor/fissür koruyucu uygulamalar',
      'Düzenli takip ve eğlenceli fırçalama alışkanlığı desteği',
    ],
  },
];

export const WHY_US_PILLARS = [
  {
    number: '01',
    title: 'Eli Hafif ve Deneyimli Ekip',
    description:
      'Kapsamlı cerrahi ve protez işlemlerinde dahi yıllara dayanan klinik tecrübemizle kontrollü, sakin ve özenli uygulamalar gerçekleştiriyoruz.',
  },
  {
    number: '02',
    title: 'Dijital ve Hızlı Tanı',
    description:
      'Güncel görüntüleme yöntemleri sayesinde teşhis ve tedavi planlamasını vakit kaybetmeden, net ve ölçülebilir biçimde yapıyoruz.',
  },
  {
    number: '03',
    title: 'Kaygısız ve Konforlu Seanslar',
    description:
      'Diş tedavisi korkusu yaşayan hastalar için adım adım bilgilendirme, etkili ağrı kontrolü ve güler yüzlü bir ortam sağlıyoruz.',
  },
  {
    number: '04',
    title: 'Tavizsiz Sterilizasyon',
    description:
      'Her hasta öncesinde tüm el aletleri ve tedavi odaları yüksek klinik hijyen standartlarına uygun olarak titizlikle sterilize edilir.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'treatment-room',
    title: 'Modern Tedavi Odamız',
    category: 'Tedavi Üniti',
    image: IMAGES.galleryRoom,
    alt: 'Gazikent Diş Kliniği turkuaz ünitli gerçek tedavi odası',
  },
  {
    id: 'waiting-lounge',
    title: 'Hasta Bekleme Alanı',
    category: 'Bekleme Alanı',
    image: IMAGES.galleryLounge,
    alt: 'Gazikent Diş Kliniği sade ve konforlu bekleme salonu',
  },
  {
    id: 'sterilization-lab',
    title: 'Sterilizasyon Odası',
    category: 'Hijyen & Otoklav',
    image: IMAGES.gallerySterilization,
    alt: 'Otoklav ve paketli steril aletlerin yer aldığı sterilizasyon odası',
  },
];

export interface PatientTestimonial {
  id: string;
  author: string;
  initials: string;
  quote: string;
}

export const PATIENT_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 'review-1',
    author: 'Hüseyin Özdemir',
    initials: 'HÖ',
    quote:
      'Aldığım diş tedavisinden son derece memnun kaldım. İlk andan itibaren gösterilen ilgi, güler yüzlü yaklaşım ve profesyonel hizmet gerçekten takdire değer. Tüm süreç boyunca kendimi güvende ve emin ellerde hissettim.',
  },
  {
    id: 'review-2',
    author: 'Muhammed Akbulut',
    initials: 'MA',
    quote:
      'Her cerrahi işlemden korkan, her diş tedavimde de zorluk çeken biri olarak işleme yapılana kadar korkuyordum. Bunlara rağmen hocamın en ince ayrıntısına kadar bilgilendirmesi ve ustalığı sayesinde çok kolay implant tedavisi geçirdim',
  },
  {
    id: 'review-3',
    author: 'Mehmet Cobanoglu',
    initials: 'MC',
    quote:
      'Bugün kanal tedavili bir dişimi çektirdim, doktorumuz o kadar eli hafif ve o kadar güzel ilgilendi ki bizimle sağolsun, çalışanlar güler yüzlü ve tertemiz çalışıyorlar. Biz çok memnun kaldık herşey için teşekkür ederiz',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-randevu',
    question: 'Randevu nasıl alabilirim?',
    answer:
      'Sitemizdeki randevu formunu doldurarak WhatsApp üzerinden talep oluşturabilir veya doğrudan 0532 517 19 95 numaralı telefondan bizimle iletişime geçebilirsiniz.',
  },
  {
    id: 'faq-ilk-muayene',
    question: 'İlk muayenede neler yapılır?',
    answer:
      'İlk görüşmede ağız ve diş sağlığınız değerlendirilir, beklentileriniz dinlenir ve ihtiyacınıza uygun tedavi seçenekleri sade ve anlaşılır bir şekilde paylaşılır.',
  },
  {
    id: 'faq-agri',
    question: 'Tedaviler sırasında ağrı hissedilir mi?',
    answer:
      'Gerekli işlemlerde lokal anestezi uygulanarak konforlu bir seans deneyimi sağlanır. Süreç boyunca kendinizi rahat hissetmeniz için her adım öncesinde bilgilendirme yapılır.',
  },
  {
    id: 'faq-tedaviler',
    question: 'Kliniğinizde hangi tedaviler sunuluyor?',
    answer:
      'İmplant tedavisi, zirkonyum kaplama, diş beyazlatma, kanal tedavisi, gülüş tasarımı, ortodonti, diş dolgusu, diş taşı temizliği ve çocuk diş hekimliği alanlarında hizmet veriyoruz.',
  },
  {
    id: 'faq-cocuk',
    question: 'Çocuk hastalar için muayene ve bakım yapılıyor mu?',
    answer:
      'Evet. Çocukların klinik ortamına güvenle alışmasını sağlayan sakin bir iletişimle koruyucu bakım ve diş gelişimi takibi gerçekleştiriyoruz.',
  },
];

export interface JourneyStep {
  number: string;
  stageLabel: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const TREATMENT_JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    stageLabel: 'İLK MUAYENE',
    title: 'Sizi Tanıyalım',
    description:
      'İlk ziyaretinizde şikâyetleriniz ve beklentileriniz dinlenir, ağız ve diş sağlığınız değerlendirilir.',
    image: IMAGES.journey01,
    imageAlt: 'Diş hekiminin hasta ile ilk görüşmesini gösteren klinik fotoğrafı',
    imagePosition: 'center 25%',
  },
  {
    number: '02',
    stageLabel: 'DETAYLI DEĞERLENDİRME',
    title: 'Sağlığınızı Yakından İnceleyelim',
    description:
      'Gerekli muayene ve tanı yöntemleriyle ağız ve diş sağlığınız detaylı şekilde incelenir.',
    image: IMAGES.journey02,
    imageAlt: 'Diş hekiminin hastayı muayene ettiği modern klinik fotoğrafı',
    imagePosition: 'center 22%',
  },
  {
    number: '03',
    stageLabel: 'TEDAVİ PLANLAMASI',
    title: 'Size Özel Bir Yol Haritası',
    description:
      'İhtiyaçlarınıza uygun tedavi seçenekleri değerlendirilir ve kişiye özel tedavi planı hazırlanır.',
    image: IMAGES.journey03,
    imageAlt: 'Doktorun hastaya dijital ekranda tedavi planını anlattığı fotoğraf',
    imagePosition: 'center 22%',
  },
  {
    number: '04',
    stageLabel: 'TEDAVİ UYGULAMASI',
    title: 'Sağlıklı Gülüşlere Bir Adım Daha',
    description:
      'Belirlenen tedavi planı doğrultusunda gerekli diş hekimliği uygulamaları gerçekleştirilir.',
    image: IMAGES.journey04,
    imageAlt: 'Modern diş hekimliği ünitesinde çalışan diş hekimi fotoğrafı',
    imagePosition: 'center 20%',
  },
  {
    number: '05',
    stageLabel: 'KONTROL VE TAKİP',
    title: 'Gülüşünüzü Birlikte Koruyalım',
    description:
      'Tedavi sonrasında gerekli kontroller planlanır ve ağız sağlığınızın korunması için öneriler paylaşılır.',
    image: IMAGES.journey05,
    imageAlt: 'Diş hekiminin hasta ile kontrol görüşmesi yaptığı fotoğraf',
    imagePosition: 'center 20%',
  },
];

export interface ClinicVideoSlot {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  videoUrl: string;
}

export const CLINIC_VIDEOS: ClinicVideoSlot[] = [
  {
    id: 'video-01',
    label: 'Video 01',
    title: 'Diş Taşı Temizliği ve Polisaj',
    subtitle: 'Profesyonel plak, tartar temizliği ve parlatma uygulaması',
    videoUrl: '/assets/aistudio/1231_1d5e4690.mp4',
  },
  {
    id: 'video-02',
    label: 'Video 02',
    title: 'Çürük Temizleme ve Dolgu',
    subtitle: 'Sağlıklı diş dokusunu koruyan estetik dolgu süreci',
    videoUrl: '/assets/aistudio/1231__1__4cbabdad.mp4',
  },
  {
    id: 'video-03',
    label: 'Video 03',
    title: 'Hassas Diş Dolgusu Uygulaması',
    subtitle: 'Doğal diş formuna uyumlu restorasyon işlemi',
    videoUrl: '/assets/aistudio/1231__2__dc18d289.mp4',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `${CLINIC_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
