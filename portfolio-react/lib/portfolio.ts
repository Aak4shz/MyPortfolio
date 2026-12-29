export const profile = {
  name: "",
  bio: "",
  location: "",
  education: "",
  email: "",
  github: "",
  linkedin: "",
  resume: "",
};

export const portfolioName = profile.name || "Systems Portfolio";

export const projects = [
  {
    id: "umbrella-os",
    title: "Umbrella-Corporation_OS",
    summary:
      "A custom Arch Linux live ISO built with archiso, with development tools included in the image.",
    tools: ["Arch Linux", "archiso"],
    source: "",
    demo: "",
  },
  {
    id: "homelab",
    title: "Homelab Server",
    summary:
      "A self-hosted setup for home services, with storage and backups on personal hardware.",
    tools: ["Self-hosting", "Storage", "Backups"],
    source: "",
    demo: "",
  },
  {
    id: "local-ai",
    title: "AI Chatbot",
    summary: "A Python chat interface for experimenting with language models.",
    tools: ["Python"],
    source: "",
    demo: "",
  },
  {
    id: "java-archives",
    title: "Java Archives",
    summary: "A collection of Java exercises and practice programs.",
    tools: ["Java"],
    source: "",
    demo: "",
  },
];
