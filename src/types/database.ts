export type Service = {
  id: number;
  title_en: string;
  title_id: string;
  description_en: string | null;
  description_id: string | null;
  price: number | null;
  image_url: string | null;
};

export type Project = {
  id: number;
  title_en: string;
  title_id: string;
  description_en: string | null;
  description_id: string | null;
  client_name: string | null;
  image_url: string | null;
  testimonial_en: string | null;
  testimonial_id: string | null;
};

export type CompanyProfile = {
  [key: string]: {
    key: string;
    value_en: string;
    value_id: string;
  }
};

export type HeroSlide = {
  id: number;
  created_at: string;
  title_id: string;
  title_en: string;
  subtitle_id: string | null;
  subtitle_en: string | null;
  image_url: string | null;
  is_active: boolean;
  sort_order: number;
};

export type TrustedClient = {
  id: number;
  created_at: string;
  name: string;
  image_url: string | null;
};

export type ContactSubmission = {
  id: number;
  created_at: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
};

export type PlantCollection = {
  id: number;
  created_at: string;
  name_id: string;
  name_en: string;
  description_id: string | null;
  description_en: string | null;
  family: string | null;
  origin: string | null;
  image_url: string | null;
};