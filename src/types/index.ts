// Career 관련 타입
export interface EducationItem {
  period: string;
  school: string;
  major: string;
}

export interface WorkItem {
  period: string;
  company: string;
  desc: string;
  tags?: string[];
}

// Project 관련 타입
export interface ProjectItem {
  title: string;
  /** 스크린샷이 없으면 이름으로 만든 커버를 대신 보여준다 */
  image?: string;
  period?: string;
  role?: string;
  tags: string[];
  link: string;
  description: string;
}

// Skills 관련 타입
export interface SkillItem {
  name: string;
  icon: string;
  description: string;
}

// QnA 관련 타입
export interface QnAItem {
  question: string;
  highlight: string;
  answer: string;
}

// Navigation 관련 타입
export interface NavItem {
  href: string;
  label: string;
}
