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

export interface ProjectItem {
  number: string;
  title: string;
  repoName: string;
  repoUrl: string;
  imageUrl: string;
  imageAlt: string;
  tags: string[];
  highlights: string[];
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
