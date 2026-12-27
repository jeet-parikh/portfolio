// Adding `more` to a job lets its strip open to the full width of the section.
export interface More {
  /** Tells screen readers what a second press opens. */
  label: string;
  stats: { value: string; label: string }[];
  products: {
    name: string;
    text: string;
    fact: string;
    /** A 16:10 screen in public/. */
    image: string;
    href: string;
    link: string;
  }[];
}

export interface Experience {
  id: "databricks" | "ycs" | "bloomberg" | "ctrltrial" | "pariglo" | "utah";
  company: string;
  title: string;
  dates: string;
  year: string;
  summary: string;
  more?: More;
}

// This is public, so keep it to what each company would be fine with.
export const experience: Experience[] = [
  {
    id: "databricks",
    company: "Databricks",
    title: "Software engineer intern",
    dates: "May to Aug 2026",
    year: "2026",
    summary:
      "Built an AI agent that makes data pipelines faster and cheaper to run.",
  },
  {
    id: "ycs",
    company: "Yale Computer Society",
    title: "President",
    dates: "Sep 2024 to now",
    year: "Now",
    summary:
      "I lead the club and its product work. More than 100 students build eight apps that 20,000 people use.",
    more: {
      label: "See what we build",
      stats: [
        { value: "20,000+", label: "people use the apps" },
        { value: "100+", label: "students build them" },
        { value: "8", label: "apps so far" },
      ],
      products: [
        {
          name: "CourseTable",
          text: "Search every Yale course by rating, workload and meeting time, then plan a schedule.",
          fact: "4,400+ classes listed for spring 2027",
          image: "/experience/ycs/coursetable.webp",
          href: "https://coursetable.com",
          link: "Open CourseTable",
        },
        {
          name: "Yalies",
          text: "A directory of everyone at Yale, with an API that other student projects build on.",
          fact: "Those projects serve 30,000+ people",
          image: "/experience/ycs/yalies.webp",
          href: "https://yalies.io",
          link: "Open Yalies",
        },
        {
          name: "YaleMeals",
          text: "Menus and hours for every dining hall, with ratings from students.",
          fact: "4.8 stars on the App Store",
          image: "/experience/ycs/yalemeals.webp",
          href: "https://apps.apple.com/us/app/yalemeals/id6755962674",
          link: "See it on the App Store",
        },
        {
          name: "ymeets",
          text: "Finds a time everyone can meet. I led this one.",
          fact: "2,500 people have used it",
          image: "/experience/ycs/ymeets.webp",
          href: "/work/ymeets/",
          link: "See how it works",
        },
        {
          name: "y/labs",
          text: "Search research happening at Yale and find a lab to join.",
          fact: "3,700+ research profiles",
          image: "/experience/ycs/ylabs.webp",
          href: "https://yalelabs.io",
          link: "Open y/labs",
        },
        {
          name: "YaleIMs",
          text: "Schedules, scores and standings for intramural sports.",
          fact: "Covers all 14 residential colleges",
          image: "/experience/ycs/yaleims.webp",
          href: "https://yaleims.com",
          link: "Open YaleIMs",
        },
        {
          name: "YaleClubs",
          text: "Browse and follow clubs at Yale, and see what they have coming up.",
          fact: "1,400+ clubs",
          image: "/experience/ycs/yaleclubs.webp",
          href: "https://yaleclubs.io",
          link: "Open YaleClubs",
        },
        {
          name: "MajorAudit",
          text: "Plan four years of classes and see what you still need to graduate.",
          fact: "Still being built",
          image: "/experience/ycs/majoraudit.webp",
          href: "https://majoraudit.web.app",
          link: "See the preview",
        },
      ],
    },
  },
  {
    id: "bloomberg",
    company: "Bloomberg",
    title: "Software engineer intern",
    dates: "Jun to Aug 2025",
    year: "2025",
    summary:
      "Built a data pipeline that feeds the Bloomberg Terminal, with teams in San Francisco and London.",
  },
  {
    id: "ctrltrial",
    company: "CtrlTrial",
    title: "Software engineer intern",
    dates: "Oct 2024 to Jun 2025",
    year: "2025",
    summary:
      "Sorted messy clinical trial data so people could see where cancer research was heading.",
  },
  {
    id: "pariglo",
    company: "Pariglo",
    title: "Founder",
    dates: "Jun 2020 to Aug 2024",
    year: "2024",
    summary:
      "Taught myself Swift and put two apps on the App Store. They were downloaded 10,000 times.",
  },
  {
    id: "utah",
    company: "University of Utah",
    title: "Machine learning researcher",
    dates: "Aug 2022 to Jan 2024",
    year: "2024",
    summary:
      "Built a Python package for finding new materials, and gave a talk on it to 500 people.",
  },
];
