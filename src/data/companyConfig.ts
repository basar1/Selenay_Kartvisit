/**
 * TEK MERKEZDEN YÖNETİM
 * Şirket bilgisi ortaktır. Yeni bir çalışan eklemek için `employees` dizisine
 * yeni bir kayıt koyun. `slug` adres çubuğundaki uzantıdır (`/yunus-emre-arslan`).
 * `kart` ve `makaleler` statik sayfa olduğu için slug olarak kullanılamaz.
 *
 * Makale `content` alanı boş satırla ayrılmış paragraflardan oluşur.
 * `## ` ile başlayan bir blok ara başlık olarak gösterilir.
 * `contact.website` boşsa vCard, kartın açıldığı site adresini yazar.
 *
 * `activeTheme` teslim temasını belirler.
 * `showThemeSwitcher` sunumda `true`, müşteriye teslimde `false` olmalıdır.
 * `socials` alanları boş string bırakılırsa kartvizitte ve altbilgide o ikon gösterilmez.
 */

import type { ThemeId } from "@/data/themes";

export interface OfficeInfo {
  name: string;
  city: string;
  statement: string;
  intro: string;
}

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  fullName: string;
  namePrefix: string;
  title: string;
  barRegistration: string;
  biography: string;
  education: string;
  photoUrl: string;
  photoAlt: string;
}

export interface ContactInfo {
  phone: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  address: string;
  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
  workingHours: string;
  website: string;
}

export interface SocialLinks {
  linkedin?: string;
  x?: string;
  instagram?: string;
}

export interface Employee {
  slug: string;
  personalInfo: PersonalInfo;
  contact: ContactInfo;
  socials: SocialLinks;
}

export type PracticeIconName = "Leaf" | "Sprout" | "Flower2" | "Droplets" | "Tractor" | "Building2" | "HardHat" | "Ruler";

export interface PracticeArea {
  title: string;
  icon: PracticeIconName;
  summary: string;
  description: string;
}

export interface Article {
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  summary: string;
  content: string;
}

export interface CompanyConfig {
  office: OfficeInfo;
  practiceAreas: PracticeArea[];
  articles: Article[];
  legalCompliance: string;
  activeTheme: ThemeId;
  showThemeSwitcher: boolean;
  employees: Employee[];
}

const sharedAddress = "Şahintepe, M. Düzgün Sk. No:8, 34494 Başakşehir/İstanbul";

function sharedContact(phone: string, email: string, whatsappMessage: string): ContactInfo {
  const destination = encodeURIComponent(sharedAddress);

  return {
    phone,
    whatsapp: phone,
    whatsappMessage,
    email,
    address: sharedAddress,
    mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
    mapsEmbedUrl: `https://maps.google.com/maps?q=${destination}&z=16&output=embed`,
    workingHours: "Pazartesi – Cuma, 09:00 – 18:00",
    website: "",
  };
}

const emptySocials: SocialLinks = {
  linkedin: "",
  x: "",
  instagram: "",
};

export const companyConfig = {
  office: {
    name: "Hayat Alfa Kolonya",
    city: "İstanbul",
    statement: "Doğanın kokusu Hayat'ta birleşti.",
    intro:
      "Birleşmek başlangıçtır, birliği sürdürmek gelişmek, birlikte çalışmak başarıdır. Hayat Alfa Kozmetik olarak doğanın en ferah kokularını yaşam alanlarınıza taşıyoruz.",
  },
  practiceAreas: [
    {
      title: "Kolonya Serisi",
      icon: "Leaf",
      summary: "Limon, Tütün, Lavanta, Japon Kiraz Çiçeği, Çiçek Buketi, Gül Suyu ve Special Kolonya.",
      description: "Limon, Tütün, Lavanta, Japon Kiraz Çiçeği, Çiçek Buketi, Gül Suyu ve Special Kolonya.",
    },
    {
      title: "Ev Kozmetiği",
      icon: "Flower2",
      summary: "Bambu Çubuklu Oda Kokuları ve Oda Spreyleri.",
      description: "Bambu Çubuklu Oda Kokuları ve Oda Spreyleri.",
    },
    {
      title: "Kozmetik Tamamlayıcılar",
      icon: "Droplets",
      summary: "So Much Aseton serisi.",
      description: "So Much Aseton serisi.",
    },
    {
      title: "Vatan Grubu",
      icon: "Sprout",
      summary: "Vatan Limon ve Vatan Tütün özel serisi.",
      description: "Vatan Limon ve Vatan Tütün özel serisi.",
    },
  ],
  articles: [] as Article[],
  legalCompliance:
    "Bu platform Hayat Alfa Kolonya kurumsal kimlik standartlarına göre hazırlanmıştır.",
  activeTheme: "emerald-dark",
  showThemeSwitcher: false,
  employees: [
    {
      slug: "yunus-emre-arslan",
      personalInfo: {
        firstName: "Yunus Emre",
        lastName: "Arslan",
        fullName: "Yunus Emre Arslan",
        namePrefix: "",
        title: "Kurucu Yönetici Ortak",
        barRegistration: "",
        biography: "",
        education: "",
        photoUrl: "/yunus.jpg",
        photoAlt: "Yunus Emre Arslan - Hayat Alfa Kolonya Kurucu Yönetici Ortak",
      },
      contact: sharedContact(
        "+905323912619",
        "info@hayatkolonya.com",
        "Merhaba Yunus Emre Bey, dijital kartvizitiniz üzerinden ulaşıyorum.",
      ),
      socials: emptySocials,
    },
    {
      slug: "ibrahim-ethem-arslan",
      personalInfo: {
        firstName: "İbrahim Ethem",
        lastName: "Arslan",
        fullName: "İbrahim Ethem Arslan",
        namePrefix: "",
        title: "Kurucu Yönetici Ortak",
        barRegistration: "",
        biography: "",
        education: "",
        photoUrl: "/ibrahim.jpg",
        photoAlt: "İbrahim Ethem Arslan - Hayat Alfa Kolonya Kurucu Yönetici Ortak",
      },
      contact: sharedContact(
        "+905077593479",
        "info@hayatkolonya.com",
        "Merhaba İbrahim Ethem Bey, dijital kartvizitiniz üzerinden ulaşıyorum.",
      ),
      socials: emptySocials,
    },
    {
      slug: "belkis-keles",
      personalInfo: {
        firstName: "Belkıs",
        lastName: "Keleş",
        fullName: "Belkıs Keleş",
        namePrefix: "",
        title: "Muhasebe ve Finans",
        barRegistration: "",
        biography: "",
        education: "",
        photoUrl: "/belkis.jpg",
        photoAlt: "Belkıs Keleş - Hayat Alfa Kolonya Muhasebe ve Finans",
      },
      contact: sharedContact(
        "+905317651430",
        "info@hayatkolonya.com",
        "Merhaba Belkıs Hanım, dijital kartvizitiniz üzerinden ulaşıyorum.",
      ),
      socials: emptySocials,
    },
  ],
} satisfies CompanyConfig;

export function getEmployee(slug: string): Employee | undefined {
  return companyConfig.employees.find((employee) => employee.slug === slug);
}

export function getArticle(slug: string): Article | undefined {
  return companyConfig.articles.find((article) => article.slug === slug);
}

export function getOtherArticles(slug: string, limit = 2): Article[] {
  return companyConfig.articles.filter((article) => article.slug !== slug).slice(0, limit);
}
