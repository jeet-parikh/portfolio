export interface Experience {
  id: "databricks" | "ycs" | "bloomberg" | "ctrltrial" | "pariglo" | "utah";
  company: string;
  title: string;
  dates: string;
  year: string;
  summary: string;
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
