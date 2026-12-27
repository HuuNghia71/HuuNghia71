export interface NavItem {
  id: string;
  label: string;
}

export interface PersonalInfo {
  brandName: string;
  greeting: string;
  firstNameLine: string;
  lastNameLine: string;
  fullName: string;
  rolePrefix: string;
  roleHighlight: string;
  roleSecondary: string;
  dob: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  githubDisplay: string;
  portraitUrl: string;
  portraitAlt: string;
  cvUrl: string;
  cvFileName: string;
  availabilityLabel: string;
  heroSummary: string;
}

export interface CodeProfileEntry {
  line: string;
  key: string;
  value: string;
  hasComma: boolean;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SkillCard {
  icon: string;
  title: string;
  subtitle: string;
}

export interface ProjectRepoLink {
  label: string;
  url: string;
}

export type ProjectArchitectureId = 'cinema' | 'pet-care' | 'project-mgr';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectChallenge {
  title: string;
  solution: string;
}

export interface ProjectScreenshot {
  url: string;
  caption: string;
}

export interface ProjectItem {
  number: string;
  architectureId: ProjectArchitectureId;
  architectureLabel: string;
  title: string;
  subtitle: string;
  repoName: string;
  repos: ProjectRepoLink[];
  tags: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  challenges: ProjectChallenge[];
  roles: {
    user: string[];
    admin: string[];
  };
  /** Optional real screenshots captured from the running app (drop into public/images/) */
  screenshots?: ProjectScreenshot[];
}

export interface ProfileData {
  navItems: NavItem[];
  personal: PersonalInfo;
  aboutTagline: string;
  codeProfile: CodeProfileEntry[];
  aboutParagraphs: {
    introPrefix: string;
    introName: string;
    introDobPrefix: string;
    introDob: string;
    introSuffix: string;
    longTerm: string;
  };
  stats: StatItem[];
  skills: SkillCard[];
  softSkills: string[];
  projects: ProjectItem[];
}
