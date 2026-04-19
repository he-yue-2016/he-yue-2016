export interface Label {
  id: number;
  name: string;
  color: string;
}

export interface GitHubIssue {
  number: number;
  title: string;
  body: string | null;
  labels: Label[];
  created_at: string;
  state: "open" | "closed";
  html_url: string;
  pull_request?: {
    url: string;
  };
  user: {
    login: string;
    avatar_url: string;
  } | null;
}

export interface Post {
  number: number;
  title: string;
  body: string;
  labels: Label[];
  createdAt: string;
  htmlUrl: string;
  excerpt: string;
}

export interface ApiResult<T> {
  data: T;
  error: string | null;
}
