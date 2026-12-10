export type AdminUser = {
  githubId: number;
  login: string;
  avatarUrl: string | null;
};

export type WorkImage = {
  src: string;
  alt: string;
};

export type WorkInput = {
  title: string;
  description: string | null;
  period: string;
  tech: string[];
  github: string | null;
  url: string | null;
  order: number | null;
  images: WorkImage[];
  body: string;
};

export type Work = WorkInput & {
  slug: string;
  createdAt: string;
  updatedAt: string;
};

export type TimelineInput = {
  start: string;
  end: string | null;
  title: string;
  src: string | null;
};

export type TimelineItem = TimelineInput & {
  id: number;
};

export type StoredImage = {
  name: string;
  size: number;
  uploadedAt: string;
};

export type DeployRun = {
  id: number;
  status: string;
  conclusion: string | null;
  event: string;
  createdAt: string;
  url: string;
};

export type ArticleInput = {
  title: string;
  url: string;
  date: string;
  tags: string[];
};

export type Article = ArticleInput & {
  id: number;
};

export type SlideInput = {
  title: string;
  url: string;
  eventName: string;
  eventUrl: string | null;
  date: string;
  coverImage: string;
  tags: string[];
};

export type Slide = SlideInput & {
  id: number;
};

export type DocswellSlide = {
  title: string;
  url: string;
  date: string;
  thumbnail: string;
};
