// Both the website and resume use the published CV content.
import type { Lang, Text } from "../i18n/lang";
import content from "./cv-content.json";

const images = (modules: Record<string, string>) =>
  Object.keys(modules)
    .sort()
    .map((key) => modules[key]);

const toyImages = images(
  import.meta.glob("../assets/projects/web_do_choi/*.png", { eager: true, import: "default" }),
);
const pharmacyImages = images(
  import.meta.glob("../assets/projects/phamercy/*.png", { eager: true, import: "default" }),
);
const trueTissueImages = images(
  import.meta.glob("../assets/projects/truetissue/*.jpg", { eager: true, import: "default" }),
);
const hospitalImages = images(
  import.meta.glob("../assets/projects/hospital/*.jpg", { eager: true, import: "default" }),
);
const ticketBookingImages = images(
  import.meta.glob("../assets/projects/ticket-booking/*.jpg", { eager: true, import: "default" }),
);
const speechImages = images(
  import.meta.glob("../assets/projects/speech-translator/*.jpg", { eager: true, import: "default" }),
);

export interface Profile {
  name: string;
  title: Text;
  location: Text;
  phone: string;
  email: string;
  github: string;
  summary: Text;
}

export interface Education {
  school: Text;
  major: Text;
  period: string;
  gpa: string;
  toeic: string;
  details: Text[];
}

export interface SkillGroup {
  label: Text;
  items: string;
}

export interface Project {
  id: string;
  title: Text;
  /** Short name for the "projects in the CV" checklist; defaults to the title before ":". */
  shortTitle?: Text;
  role: Text;
  /** "MM/YYYY - MM/YYYY"; use { en, vi } for an ongoing project ("Present" / "nay"). */
  period: Text;
  /** One sentence shown on the website above the bullets. */
  summary: Text;
  bullets: Text[];
  tech: string[];
  source?: string;
  demo?: string;
  images: string[];
  /** Included in the PDF resume by default (visitors can change the selection on the website). */
  inPdf: boolean;
}

export interface OtherProject {
  title: Text;
  summary: Text;
  tech: string;
  link?: string;
}

const galleries: Readonly<Record<string, string[]>> = {
  "ticket-booking": ticketBookingImages,
  truetissue: trueTissueImages,
  "speech-translator": speechImages,
  hospital: hospitalImages,
  phamercy: pharmacyImages,
  web_do_choi: toyImages,
};

export const profile: Profile = content.profile;
export const education: Education = content.education;
export const skills: SkillGroup[] = content.skills;
export const otherProjects: OtherProject[] = content.otherProjects;
export const showSourceLinks = content.showSourceLinks;

const projectContent: (Omit<Project, "images"> & { gallery?: string })[] = content.projects;
export const projects: Project[] = projectContent.map(({ gallery, ...project }) => ({
  ...project,
  images: gallery && Object.prototype.hasOwnProperty.call(galleries, gallery) ? galleries[gallery] : [],
}));

export const pdfFileNames: Record<Lang, string> = {
  en: "Ly-Tri-Khai-CV.pdf",
  vi: "Ly-Tri-Khai-CV-VI.pdf",
};
