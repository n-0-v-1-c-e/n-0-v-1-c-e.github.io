// Only include information intended for visitors. Empty fields hide their links.
export const profile = {
  name: "Baoyang Liu",
  nativeName: "刘宝杨",
  role: "PhD Student",
  institution: "Tongji University",
  field: "Computer Vision",
  bio: [
    "I joined Tongji University in 2026 as a PhD student advised by Prof. Kairui Feng. I work on portrait relighting with video diffusion models.",
    "At Cornell University, I earned an M.Eng. in Systems Engineering and worked on reconstructing and relighting 3D head avatars in the Gao Lab.",
    "As an undergraduate, I studied applied mathematics at Xi’an Jiaotong-Liverpool University and the University of Liverpool."
  ],
  email: { user: "byliu", domain: ["tongji", "edu", "cn"] },
  scholar: "",
  github: "https://github.com/n-0-v-1-c-e",
  cv: "",
  portrait: "/baoyang-liu.webp",
  preview: import.meta.env.SITE_RELEASE !== "1"
};
export const news: { date:string; text:string; url?:string }[] = [];
export const projects: { title:string; description:string; url:string }[] = [];
