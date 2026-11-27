/* =========================================
   ELIMO OASIS — SITE CONFIGURATION
   =========================================
   Replace the contact placeholders and image paths with verified details
   before publishing. The copy describes the organisation's stated focus;
   it does not claim clinical credentials or services that have not been confirmed.
*/

/* =========================================
   TYPES
   ========================================= */
export interface NavLink {
  label: string;
  href: string;
}
export interface NavConfig {
  logo: string;
  logo_alt: string;
  links: NavLink[];
  cta: { text: string; href: string };
}

export interface SocialLink {
  icon: string;
  href: string;
}
export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroConfig {
  credentials: string;
  headline: string;
  name: string;
  tagline: string;
  image: { src: string; alt: string };
  cta: { text: string; href: string };
  socials: SocialLink[];
  stats: HeroStat[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}
export interface ServicesConfig {
  id: string;
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface AboutConfig {
  title: string;
  subtitle: string;
  paragraphs: string[];

  activities: {
  title: string;
  items: {
    title: string;
    description: string;
  }[];
};

  image: {
    src: string;
    alt: string;
  };

  video: {
    src: string;
    poster: string;
    title: string;
  };

  cta: {
    text: string;
    href: string;
  };
}

export interface AwardItem {
  year: string;
  title: string;
  organization: string;
  icon: string;
}
export interface AwardsConfig {
  title: string;
  subtitle: string;
  items: AwardItem[];
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  whatsappNumber: string; // Country code + number, digits only
  email: string;
  location: string;
}
export interface FooterConfig {
  quote: string;
  author: string;
  copyright: string;
  links: NavLink[];
  designedBy: {
    name: string;
    url: string;
  };
}

export interface SiteConfig {
  nav: NavConfig;
  hero: HeroConfig;
  services: ServicesConfig;
  about: AboutConfig;
  awards: AwardsConfig;
  contact: ContactConfig;
  footer: FooterConfig;
}

/* =========================================
   DATA
   ========================================= */
export const siteConfig: SiteConfig = {
  nav: {
    logo: "/elimo-oasis-flower.svg",
    logo_alt: "elimo logo",
    links: [
      { label: "Home", href: "#home" },
      { label: "Our Mission", href: "#about" },
      { label: "What We Do", href: "#services" },
      { label: "Our Focus", href: "#awards" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { text: "Reach Out", href: "#contact" },
  },

  hero: {
    credentials: "BOY CHILD WELLBEING · MENTAL HEALTH · EMPOWERMENT",
    headline: "A brighter future starts with being heard.",
    name: "Elimo Oasis",
    tagline:
      "Supporting the mental, emotional and social wellbeing of boys, children and young people in Zimbabwe. We work to create safer spaces where every boy can speak openly, find support, build confidence and know that his wellbeing matters.",
    image: {
      src: "/elimo-oasis-hero.jpeg",
      alt: "A welcoming image representing boys and young people feeling supported and included",
    },
    cta: { text: "Discover our mission", href: "#about" },
    socials: [
      // Replace # with the organisation's verified social media URLs.
      { icon: "fa-facebook-f", href: "#" },
      { icon: "fa-instagram", href: "#" },
     
    ],
    stats: [
      { value: "Children", label: "Protecting our future" },
      { value: "Whole-person", label: "Mental and social wellbeing" },
      { value: "Zimbabwe", label: "Our home and starting point" },
    ],
  },

  services: {
    id: "home-page-Services",
    title: "How We Make a Difference",
    subtitle:
      "We bring people, families, schools and communities together to strengthen mental health awareness, inclusion and support for boys and young people.",
    items: [
      {
        id: "mental-health-awareness",
        title: "Mental Health Awareness",
        description:
          "Creating open, age-appropriate conversations about depression, anxiety, stress and other mental health challenges—so young people can recognise when they need support and feel safer asking for it.",
        icon: "fa-brain",
      },
      {
        id: "advocacy",
        title: "Advocacy for the Boy Child",
        description:
          "Championing the rights, dignity and wellbeing of boys, and challenging stigma and harmful expectations that can make it difficult for them to talk about their struggles.",
        icon: "fa-bullhorn",
      },
      {
        id: "empowerment",
        title: "Youth Empowerment",
        description:
          "Encouraging boys and young people to participate in decisions that affect them, build self-confidence, understand their strengths and have a meaningful voice in their communities.",
        icon: "fa-hand-holding-heart",
      },
      {
        id: "school-and-community",
        title: "School & Community Engagement",
        description:
          "Working with schools, families and community spaces to promote understanding, early support, positive relationships and environments where children feel respected and included.",
        icon: "fa-school",
      },
      {
        id: "training-and-capacity",
        title: "Training & Capacity Building",
        description:
          "Supporting educators, caregivers and community stakeholders with learning opportunities that build awareness of young people's psychosocial needs and strengthen supportive responses.",
        icon: "fa-chalkboard-teacher",
      },
      {
        id: "family-and-carer-support",
        title: "Family & Caregiver Involvement",
        description:
          "Recognising the important role of families and caregivers by encouraging informed, compassionate support and stronger connections around the wellbeing of each child.",
        icon: "fa-people-group",
      },
    ],
  },

  about: {
    title: "Every Boy Deserves to Be Heard",
    subtitle:
      "A society that listens to its boys is better equipped to help them grow, thrive and reach their potential.",
    paragraphs: [
      "Elimo Oasis is focused on the mental health and psychosocial wellbeing of the boy child, with particular attention to children, adolescents and young people in Zimbabwe. Boys can face pressures at home, at school and in their communities, yet may feel they have to hide fear, sadness, stress or uncertainty. We believe their experiences deserve to be taken seriously and met with understanding rather than judgement.",
      "Our approach brings together advocacy, empowerment and service-user involvement, training, education and capacity building. We aim to strengthen awareness and supportive environments across families, schools, communities, primary care and specialist-care settings. We also recognise that mental health experiences are varied and can include depression, anxiety, stress-related conditions, psychosis, bipolar disorder, dementia and other neurocognitive conditions.",
      "We believe young people should have a voice in matters affecting their lives. By encouraging participation and collaboration with families, carers and relevant community stakeholders, we want to help reduce stigma, improve understanding and make it easier for boys to seek appropriate support when they need it.",
    ],
    
    image: {
      src: "/elimo-oasis-about.png",
      alt: "Children and young people participating in a supportive community setting",
    },
    video: {
      src: "/elimo-introduction.mp4",
      poster: "/playthumnail.jpeg",
      title: "Discover Elimo Oasis",
    },
    cta: {
      text: "Talk to us",
      href: "#contact",
    },
    activities: {
  title: "Our Activities",
  items: [
    {
      title: "School Training",
      description:
        "Training and engagement activities with Southridge School, supporting awareness and learning around mental health and wellbeing.",
    },
    {
      title: "Organisational Collaboration",
      description:
        "Engagement with Remnant Lightbearers in support of community awareness and youth-focused initiatives.",
    },
    {
      title: "Community Youth Outreach",
      description:
        "Outreach work with young people in Domboshawa, encouraging engagement, awareness and conversations around psychosocial wellbeing.",
    },
  ],
},
  },

  /*
   * This section reuses the original template's awards layout.
   * Its content has been changed to areas of commitment so the site
   * does not publish invented awards, dates or organisational partners.
   */
  awards: {
    title: "The Values Behind Our Work",
    subtitle:
      "Our work is guided by dignity, participation and the belief that every child deserves understanding and support.",
    items: [
      {
        year: "Our approach",
        title: "Advocacy",
        organization:
          "Speaking up for the mental health, rights and wellbeing of boys and young people.",
        icon: "fa-bullhorn",
      },
      {
        year: "Our approach",
        title: "Empowerment",
        organization:
          "Helping young people build confidence, agency and the ability to participate in decisions that affect them.",
        icon: "fa-hand-holding-heart",
      },
      {
        year: "Our approach",
        title: "Service-user involvement",
        organization:
          "Making space for the voices and experiences of the children and young people at the centre of our work.",
        icon: "fa-comments",
      },
      {
        year: "Our approach",
        title: "Education & awareness",
        organization:
          "Encouraging informed conversations about mental health and psychosocial disabilities.",
        icon: "fa-book-open",
      },
      {
        year: "Our approach",
        title: "Training & capacity building",
        organization:
          "Strengthening the knowledge and confidence of people who support children and young people.",
        icon: "fa-chalkboard-teacher",
      },
      {
        year: "Our approach",
        title: "Community collaboration",
        organization:
          "Connecting families, carers, schools and community support systems around young people's wellbeing.",
        icon: "fa-people-group",
      },
    ],
  },

  contact: {
    title: "Start a Conversation",
    subtitle:
      "Whether you are a young person, parent, caregiver, educator or community partner, we welcome conversations about the wellbeing of boys and young people. Reach out to learn more about our work or discuss ways to get involved.",
    // Add only the organisation's confirmed contact details before launch.
    whatsappNumber: "",
    email: "",
    location: "Zimbabwe, Africa",
  },

  footer: {
    quote:
      "A boy should never have to struggle in silence. When we listen, understand and stand alongside our young people, we help make room for healthier futures.",
    author: "Elimo Oasis",
    copyright: "Elimo Oasis. All rights reserved.",
    links: [
      { label: "Home", href: "#home" },
      { label: "Our Mission", href: "#about" },
      { label: "What We Do", href: "#services" },
      { label: "Contact", href: "#contact" },
    ],
    designedBy: {
      name: "Valis Cybernet",
      url: "https://valistech.vercel.app/",
    },
  },
};
