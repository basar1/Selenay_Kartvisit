/**
 * TEK MERKEZDEN YÖNETİM
 * Şirket bilgisi ortaktır. Yeni bir çalışan eklemek için `employees` dizisine
 * yeni bir kayıt koyun. `slug` adres çubuğundaki uzantıdır (`/selenay-dogan`).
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

export type PracticeIconName = "Utensils" | "Salad" | "ChefHat" | "Sparkles";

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

const sharedAddress = "Akdeniz, Ahmet Refik Bey Cd. 84AD, 33730 Erdemli/Mersin";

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
    name: "Bowla and More",
    city: "Mersin",
    statement: "Taze Malzemeler, Özgün Tarifler, Dengeli Lezzetler",
    intro:
      "Bowla and More; mevsimsel ve taze ürünlerle hazırlanan modern bowl konsepti, yaratıcı mutfak reçeteleri ve özgün gastronomi deneyimi sunar.",
  },
  practiceAreas: [
    {
      title: "Özgün Bowl Menüler",
      icon: "Salad",
      summary: "Mevsimsel, besleyici ve dengeli taze kaseler.",
      description: "Mevsimsel, besleyici ve dengeli taze kaseler.",
    },
    {
      title: "Şefin İmza Tarifleri",
      icon: "ChefHat",
      summary: "Modern mutfak teknikleriyle hazırlanan özel reçeteler.",
      description: "Modern mutfak teknikleriyle hazırlanan özel reçeteler.",
    },
    {
      title: "Catering & Özel Etkinlikler",
      icon: "Sparkles",
      summary: "Kurumsal ve butik davetler için taze ikram çözümleri.",
      description: "Kurumsal ve butik davetler için taze ikram çözümleri.",
    },
    {
      title: "Mutfak & Menü Danışmanlığı",
      icon: "Utensils",
      summary: "Konsept geliştirme ve yaratıcı menü tasarımı.",
      description: "Konsept geliştirme ve yaratıcı menü tasarımı.",
    },
  ],
  articles: [] as Article[],
  legalCompliance: "Bu platform Bowla and More kurumsal kimlik standartlarına göre hazırlanmıştır.",
  activeTheme: "emerald-dark",
  showThemeSwitcher: false,
  employees: [
    {
      slug: "selenay-dogan",
      personalInfo: {
        firstName: "Selenay",
        lastName: "Doğan",
        fullName: "Selenay Doğan",
        namePrefix: "",
        title: "Kurucu Şef",
        barRegistration: "",
        biography: "",
        education: "",
        photoUrl: "/selenay.jpg",
        photoAlt: "Selenay Doğan - Bowla and More Kurucu Şef",
      },
      contact: sharedContact(
        "+905452250139",
        "",
        "Merhaba Selenay Hanım, dijital kartvizitiniz üzerinden ulaşıyorum.",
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
