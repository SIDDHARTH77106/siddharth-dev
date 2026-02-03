// app/types/index.ts

import { JSX } from "react";

export interface PersonalInfo {
  name: string;
  role: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  resume: string;
  phone: string;
  about: string;
}

export interface Skill {
  name: string;
  icon: JSX.Element;
  items: string[];
}

export interface Education {
  institution: string;
  degree: string;
  year: string;
  grade: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  type: string;
  location: string;
  description: string[];
}

export interface Project {
  title: string;
  status: string;
  tech: string[];
  description: string;
  link: string;
  demo: string;
}