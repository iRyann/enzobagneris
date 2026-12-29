import type { ImageAsset } from './common.types';

/** Une ligne datee du CV (experience, diplome, certification). */
export interface CvEntry {
  title: string;
  /** Employeur, etablissement ou organisme. */
  organization?: string;
  location?: string;
  /** Periode affichee telle quelle, ex. "Mai – juil. 2023". */
  period: string;
  /** Points cles, affiches en liste. */
  highlights?: string[];
  link?: { label: string; to: string };
}

export interface CvSkillGroup {
  label: string;
  items: string[];
}

export interface CvData {
  profile: {
    name: string;
    title: string;
    intro: string;
    email: string;
    license: string;
    photo: ImageAsset;
  };
  experience: CvEntry[];
  education: CvEntry[];
  certifications: CvEntry[];
  skills: CvSkillGroup[];
  qualities: string[];
  interests: string[];
}
