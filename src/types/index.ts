export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  /** Optional: cards without an image show the title in the image area */
  image?: string;
  technologies: string[];
  category: 'web' | 'mobile' | 'ai' | 'data' | 'other';
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  /** Used for sorting; shown only when dateLabel is absent */
  date: string;
  /** Display label that replaces the formatted date, e.g. "Autumn 2026" */
  dateLabel?: string;
  status?: 'completed' | 'in-progress' | 'planned';
  features?: string[];
  /** Course or organization and term, shown under the title */
  context?: string;
  /** Rendered as a "What I built" list on the detail page */
  contributions?: string[];
  /** Additional labeled links (demo video, poster PDF, ...) */
  links?: ProjectLink[];
  /** Explicit sort position; projects with an order come first, ascending */
  order?: number;
  /** Extra captioned images on the detail page */
  gallery?: { src: string; caption: string }[];
  /** A short step-by-step example on the detail page */
  walkthrough?: { title: string; steps: string[] };
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Experience {
  id: string;
  company: string;
  companyUrl?: string;
  companyLogo?: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string[];
  technologies: string[];
}

export interface SkillTool {
  name: string;
  icon?: string;
}

export interface Skill {
  name: string;
  category: 'agents' | 'ml' | 'development' | 'business';
  proficiency: 'Novice' | 'Fair' | 'Intermediate' | 'Proficient' | 'Expert';
  tools: SkillTool[];
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface HeroData {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  /** Short focus labels shown under the hero text */
  focus?: string[];
  image: string;
}

export interface AboutData {
  description: string;
  interests: string[];
  education: Array<{
    degree: string;
    institution: string;
    year: string;
    institutionUrl?: string;
    institutionLogo?: string;
  }>;
  stats: Array<{
    value: string;
    label: string;
  }>;
}

export interface SectionConfig {
  title: string;
  subtitle?: string;
  headings?: Record<string, string>;
  buttons?: Record<string, string>;
  labels?: Record<string, string>;
  placeholders?: Record<string, string>;
}

export interface SiteConfig {
  title: string;
  description: string;
  author: string;
  url: string;
  email: string;
  phone?: string;
  location: string;
  socialLinks: SocialLink[];
  sections: {
    hero: SectionConfig & {
      greeting: string;
      buttons: {
        viewWork: string;
        contact: string;
      };
    };
    about: SectionConfig & {
      headings: {
        whoIAm: string;
        interests: string;
        education: string;
        experience: string;
      };
    };
    projects: SectionConfig & {
      categories: {
        all: string;
        web: string;
        mobile: string;
        ai: string;
        data: string;
        other: string;
      };
      viewAll: string;
      viewDetails: string;
    };
    experience: SectionConfig & {
      headings: {
        workExperience: string;
        research: string;
        internships: string;
        technicalSkills: string;
      };
    };
    contact: SectionConfig & {
      form: {
        title: string;
        description: string;
        labels: {
          name: string;
          email: string;
          subject: string;
          message: string;
        };
        placeholders: {
          name: string;
          email: string;
          subject: string;
          message: string;
        };
        submitButton: string;
      };
      connect: {
        title: string;
        description: string;
      };
      status: {
        title: string;
        text: string;
        tags: string[];
      };
      contactMethods: {
        email: string;
        phone: string;
        location: string;
      };
    };
  };
}
