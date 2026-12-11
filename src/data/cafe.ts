export interface ThemeColors {
  bg1: string;
  bg2: string;
  ink: string;
  soft: string;
  gold: string;
}

export interface CafeTheme {
  light: ThemeColors;
  dark: ThemeColors;
}

export interface Product {
  name: string;
  price: number;
  description?: string;
}

export interface Category {
  id: string;
  name_ar: string;
  items: Product[];
}

export interface CafeData {
  shop: {
    name_ar: string;
    name_en: string;
    language: string;
    direction: string;
    theme: CafeTheme;
    font: string;
  };
  categories: Category[];
}

export const cafeData: CafeData = {
  shop: {
    name_ar: "كافيه الفيلا",
    name_en: "Café Al-Villa",
    language: "ar",
    direction: "rtl",
    theme: {
      light: {
        bg1: "#f6ead0",
        bg2: "#ecd9b0",
        ink: "#4a2c10",
        soft: "#7a5a36",
        gold: "#a97a22",
      },
      dark: {
        bg1: "#21150b",
        bg2: "#150d06",
        ink: "#f3e4c2",
        soft: "#c9b387",
        gold: "#e0b862",
      },
    },
    font: "Cairo",
  },
  categories: [
    {
      id: "soft",
      name_ar: "سوفت درينك",
      items: [
        { name: "مياه", price: 15 },
        { name: "بيبسي", price: 35 },
        { name: "سفن", price: 35 },
        { name: "شويبس", price: 40 },
        { name: "فيروز", price: 40 },
        { name: "بريل", price: 40 },
        { name: "ريد بول", price: 100 },
        { name: "مونستر", price: 100 },
        { name: "فيوري", price: 45 },
        { name: "تويست", price: 40 },
      ],
    },
    {
      id: "mazaj",
      name_ar: "مزاج",
      items: [
        { name: "شاي", price: 20 },
        { name: "شاي باكت", price: 25 },
        { name: "شاي أخضر", price: 25 },
        { name: "شاي فواكه", price: 30 },
        { name: "شاي بحليب", price: 25 },
        { name: "شاي قرنفل", price: 20 },
        { name: "شاي نعناع", price: 20 },
        { name: "شاي سبيشال", price: 30 },
        { name: "براد شاي", price: 35 },
      ],
    },
    {
      id: "kif",
      name_ar: "الكيف",
      items: [
        { name: "قهوة تركي سنجل", price: 35 },
        { name: "قهوة تركي دبل", price: 45 },
        { name: "قهوة فرنساوي", price: 50 },
        { name: "قهوة بندق", price: 50 },
        { name: "قهوة نوتيلا", price: 50 },
        { name: "اسبرسو سنجل", price: 45 },
        { name: "اسبرسو دبل", price: 65 },
        { name: "ميكاتو سنجل", price: 50 },
        { name: "ميكاتو دبل", price: 65 },
        { name: "كابتشينو", price: 75 },
        { name: "قهوة غامق", price: 45 },
        { name: "فلات وايت", price: 85 },
        { name: "امريكان بلاك", price: 50 },
        { name: "اسبانيش لاتيه", price: 75 },
        { name: "موكا دارك", price: 75 },
        { name: "موكا وايت", price: 75 },
        { name: "نسكافيه بلاك", price: 30 },
        { name: "نسكافيه حليب", price: 50 },
      ],
    },

    {
      id: "herbs",
      name_ar: "أعشاب",
      items: [
        { name: "ينسون", price: 25 },
        { name: "قرفة", price: 25 },
        { name: "نعناع", price: 25 },
        { name: "زنجبيل", price: 35 },
        { name: "ليمون", price: 35 },
        { name: "زنجبيل حليب", price: 40 },
        { name: "قرفة حليب", price: 40 },
        { name: "قرفة زنجبيل", price: 35 },
        { name: "هوت سيدر", price: 45 },
        { name: "كوكتيل اعشاب", price: 45 },
      ],
    },
    {
      id: "warm",
      name_ar: "الدفء",
      items: [
        { name: "سحلب", price: 45 },
        { name: "سحلب مكسرات", price: 50 },
        { name: "سحلب عسل مكسرات", price: 55 },
        { name: "هوت شوكلت", price: 55 },
        { name: "حمص الشام", price: 40 },
      ],
    },
    {
      id: "rooqan",
      name_ar: "روقان",
      items: [
        {
          name: "ترافيل ميكس",
          price: 75,
          description: "برتقال + أناناس + فراولة",
        },
        {
          name: "فلوريدا",
          price: 75,
          description: "فراولة + مانجو + جوافة",
        },
        {
          name: "اركاديا",
          price: 85,
          description: "مانجو + موز + آيس كريم + فليفر فراولة",
        },
        {
          name: "هافانا",
          price: 85,
          description: "كيوي + أناناس",
        },
        {
          name: "بيناكولادا",
          price: 85,
          description: "أناناس + جوز هند + آيس كريم",
        },
        {
          name: "جوافة نعناع",
          price: 65,
        },
        {
          name: "فراولة نعناع",
          price: 75,
        },
        {
          name: "بطيخ نعناع",
          price: 75,
        },
        {
          name: "يوم فري",
          price: 85,
          description: "جوافة + موز + آيس كريم + فانيليا + نعناع",
        },
        {
          name: "زبادي فواكه",
          price: 85,
          description: "بيري + مانجو + فراوله + موز",
        },
        {
          name: "مانجو كيوي",
          price: 90,
          description: "مانجو + كيوي ",
        },
        {
          name: "كانجو مانجو",
          price: 85,
          description: "مانجو + خوخ ",
        },
        {
          name: "تروبيكانا",
          price: 100,
          description: "خوخ + مانجو + اناناس + مكسرات",
        },
        {
          name: "روقان الفيلا",
          price: 125,
        },
      ],
    },

    {
      id: "fresh",
      name_ar: "خليك فريش",
      items: [
        { name: "مانجو", price: 65 },
        { name: "فراولة", price: 55 },
        { name: "جوافة", price: 50 },
        { name: "موز", price: 50 },
        { name: "بطيخ", price: 55 },
        { name: "كيوي", price: 65 },
        { name: "اناناس", price: 65 },
        { name: "برتقال", price: 50 },
        { name: "ليمون", price: 40 },
        { name: "ليمون نعناع", price: 50 },
        { name: "افوكادو", price: 90 },
        { name: "بلح", price: 60 },
      ],
    },
    {
      id: "smoothie",
      name_ar: "طري على قلبك",
      items: [
        { name: "سموزي مانجو", price: 75 },
        { name: "سموزي فراولة", price: 65 },
        { name: "سموزي بيري", price: 70 },
        { name: "سموزي كيوي", price: 80 },
        { name: "سموزي بطيخ", price: 65 },
        { name: "سموزي بطيخ نعناع", price: 80 },
        { name: "سموزي ليمون", price: 45 },
        { name: "سموزي ليمون نعناع", price: 55 },
        { name: "سموزي جوافة نعناع", price: 75 },
        { name: "سموزي بيناكولادا", price: 95 },
        { name: "سموزي اناناس", price: 75 },
        { name: "سموزي ميكس بيري", price: 80 },
      ],
    },
    {
      id: "power",
      name_ar: "الباور العالي",
      items: [
        {
          name: "صن رايز",
          price: 75,
          description: "سفن + ليمون + اناناس + فليفر رمان",
        },
        {
          name: "صن شاين",
          price: 75,
          description: "سفن + ليمون + برتقال + نعناع + فليفر نعناع",
        },
        { name: "موخيتو ريد بول", price: 125 },
        {
          name: "بلو بلو",
          price: 115,
          description: "سفن + سموزي بلو بيري + فليفر بلو كرواساو + ليمون + نعناع",
        },
        {
          name: "بلو اورانج",
          price: 65,
          description: "سفن + ليمون + فليفر بلو كوراساو",
        },
        {
          name: "باشون فروت",
          price: 55,
          description: "سفن + ليمون + فليفر باشون فروت",
        },
        {
          name: "اورانج بلاك",
          price: 115,
          description: "سفن + برتقال + دبل اسبريسو",
        },
        {
          name: "موخيتو",
          price: 60,
          description: "سفن + ليمون + نعناع + فليفر نعناع", 
        },
      ],
    },
    {
      id: "egypt",
      name_ar: "شغل ايجيبت",
      items: [
        { name: "ايس لاتيه", price: 75 },
        { name: "ايس اسبانيش لاتيه", price: 90 },
        { name: "ايس ميكاتو كراميل", price: 65 },
        { name: "ايس موكا دارك", price: 80 },
        { name: "ايس موكا وايت", price: 80 },
        { name: "ايس امريكانو بلاك", price: 70 },
        { name: "فرابيه شوكليت", price: 90 },
        { name: "فرابيه فانيليا", price: 90 },
      ],
    },
    {
      id: "shake",
      name_ar: "حلاوة روح",
      items: [
        {
          name: "ميلك شيك شوكليت",
          price: 65,
        },
        { name: "ميلك شيك فانيليا", price: 65 },
        { name: "ميلك شيك فراولة", price: 65 },
        { name: "ميلك شيك مانجو", price: 65 },
        { name: "ميلك شيك بيري", price: 75 },
        { name: "ميلك شيك لوتس", price: 80 },
        { name: "ميلك شيك اوريو", price: 80 },
        { name: "ميلك شيك تونكز", price: 80 },
        { name: "ميلك شيك هوهوز", price: 80 },
        { name: "ميلك شيك كراميل", price: 75 },
      ],
    },

    {
      id: "dessert",
      name_ar: "الديزيرت والإضافات",
      items: [
        { name: "وافل شوكلت", price: 75 },
        { name: "وافل كراميل", price: 75 },
        { name: "وافل نوتيلا", price: 75 },
        { name: "وافل ميكس شوكليت", price: 85 },
        { name: "وافل فواكه", price: 125 },
        { name: "مولتن كيك", price: 125 },
        { name: "تشيز كيك", price: 95 },
        { name: "طاجن نوتيلا", price: 95 },
        { name: "قشطوطة", price: 85 },
        { name: "باستاشيو", price: 125 },
        { name: "تروبيكال جاتو", price: 80 },
        { name: "ديسباسيتو", price: 120 },
        { name: "اكلير", price: 90 },
        { name: "ام علي", price: 90 },
        { name: "فليفر", price: 20 },
        { name: "عسل", price: 20 },
        { name: "مكسرات", price: 30 },
      ],
    },
    {
      id: "shisha",
      name_ar: "شيشة",
      items: [
        { name: "معسل", price: 20 },
        { name: "فواكه", price: 100 },
        { name: "شيشة ميكس", price: 150 },
        { name: "شيشة الفيلا", price: 200 },
        { name: "شيشة VIP", price: 250 },
      ],
    },
  ],
};
