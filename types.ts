
export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  salary?: string;
  datePosted: string;
}

export interface UserProfile {
  name: string;
  email: string;
  skills: string[];
  experience: string[];
  address?: string; // New field for home address
}

export interface WorkerProfile {
  id: string;
  name: string;
  profession: string;
  phone: string;
  experience: string;
  skills: string;
  city: string;
  datePosted: string;
}

export enum AppRoute {
  HOME = 'home',
  JOBS = 'jobs',
  JOB_BOARD = 'job-board', // New Route for Internal Job Board
  CV_BUILDER = 'cv-builder',
  INTERVIEW = 'interview',
  MAP = 'map',
  DOCS = 'docs',
  PROFILE = 'profile',
  SALARY = 'salary',
  SOCIAL_AID = 'social-aid',
  TRANSPORT = 'transport'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
  groundingUrls?: Array<{uri: string, title: string}>;
}

export interface ScannedDocument {
  id: string;
  title: string;
  type: string;
  dateScanned: string;
  extractedText: string;
  thumbnail?: string; // Base64
}
