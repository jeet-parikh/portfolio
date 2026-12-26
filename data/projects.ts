export interface Project {
  id: "ymeets" | "plantvision" | "kare";
  title: string;
  // One line, for the homepage.
  line: string;
  // The product page: a line at the top, three steps, and a few words on my part.
  intro: string;
  steps: { name: string; text: string }[];
  about: string;
  liveUrl?: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    id: "ymeets",
    title: "ymeets",
    line: "Finds a time everyone can meet. Ten of us built it at Yale.",
    intro:
      "Finding a time that works for everyone, without the back and forth. 2,500 people have used it.",
    steps: [
      {
        name: "Pick some days",
        text: "Name it, choose the days, and send everyone the link.",
      },
      {
        name: "Everyone adds their times",
        text: "Drag across when you’re free, or bring in Google Calendar.",
      },
      {
        name: "Take the best one",
        text: "The time most people can make stands out. Add it to your calendar.",
      },
    ],
    about:
      "I led the ten of us who worked on it. We put it out, listened to what people asked for, and kept going. It’s built with React, TypeScript and Firebase.",
    liveUrl: "https://ymeets.com",
    githubUrl: "https://github.com/YaleComputerSociety/ymeets",
  },
  {
    id: "plantvision",
    title: "PlantVision",
    line: "Take a photo of a sick leaf and it tells you what’s wrong.",
    intro:
      "An iPhone app that looks at a sick leaf and tells you what’s wrong with it.",
    steps: [
      {
        name: "Pick the plant",
        text: "It knows six. If you’re not sure which one you have, it can work that out too.",
      },
      {
        name: "Take a photo",
        text: "The check runs on the phone, so it works without a signal.",
      },
      {
        name: "See what’s wrong",
        text: "You get the name of the disease, what causes it, and what to do about it.",
      },
    ],
    about:
      "I taught myself Swift to make this, and trained the model on more than 20,000 photos of leaves. It runs on the phone with CoreML.",
    githubUrl: "https://github.com/jeet-parikh/PlantVision-AI",
  },
  {
    id: "kare",
    title: "Kare",
    line: "Helps older adults share how they’re doing with family.",
    intro:
      "An iPhone app for older adults to keep track of their health, and let family see how they’re doing.",
    steps: [
      {
        name: "Choose what to track",
        text: "Medicine, blood pressure, a daily walk. Set how often, and when to be reminded.",
      },
      {
        name: "Check in each day",
        text: "Tap yes or no, or type in a number.",
      },
      {
        name: "Let family see",
        text: "They ask, you say yes, and they can follow how it’s going.",
      },
    ],
    about:
      "I built it in Swift, with Firebase behind it to keep everyone’s data in one place.",
    githubUrl: "https://github.com/jeet-parikh/Kare",
  },
];

export const deepdoc = "https://deep-doc.vercel.app/";
