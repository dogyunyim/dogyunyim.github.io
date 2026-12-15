export type ProjectCategory = 'sim2real' | 'rag' | 'control';

export type InteractiveWidgetType =
  | 'sim2real'
  | 'cosmos-studio'
  | 'carla-openusd'
  | 'kdic-chatbot'
  | 'kdic-search'
  | 'kdic-admin'
  | 'control-lab';

export interface PipelineStep {
  step: string;
  title: string;
  detail: string;
}

export interface GlossaryTerm {
  term: string;
  description: string;
}

export interface MetricItem {
  label: string;
  value: string;
  note?: string;
}

export interface MediaVideo {
  src: string;
  title: string;
  caption: string;
}

export interface MediaImage {
  src: string;
  title: string;
  caption: string;
}

export interface Project {
  id: string;
  order: number;
  category: ProjectCategory;
  categoryLabel: string;
  badgeText: string;
  title: string;
  subtitle: string;
  period: string;
  organization: string;
  roleSummary: string;
  thumbnail: string;
  thumbnailAlt: string;
  miniPipeline: string[];
  cardMetrics: MetricItem[];
  problem: string;
  solution: string[];
  metrics: MetricItem[];
  pipeline: PipelineStep[];
  glossary: GlossaryTerm[];
  interactiveType: InteractiveWidgetType;
  videos: MediaVideo[];
  images: MediaImage[];
  techStack: string[];
  roleBoundary: string;
  caveat: string;
}

export interface ProfileThesisItem {
  domain: string;
  period: string;
  lesson: string;
  summary: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  kind: '연구' | '학회' | '교육' | '인턴' | '학력' | '동아리';
  detail: string;
  relatedProjectId?: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}
