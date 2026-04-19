import { GitHubIssue, Post, ApiResult } from "./types";

interface FetchOptions extends RequestInit {
  next?: { revalidate?: number };
}

declare const process: {
  env: {
    GITHUB_TOKEN?: string;
    GITHUB_REPO?: string;
    [key: string]: string | undefined;
  };
};

const GITHUB_TOKEN = process.env.GITHUB_TOKEN ?? "";
const GITHUB_REPO = process.env.GITHUB_REPO ?? "";

const BASE_URL = `https://api.github.com/repos/${GITHUB_REPO}/issues`;

const headers: Record<string, string> = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
};

if (GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
}

function generateExcerpt(body: string, maxLength: number = 100): string {
  if (!body) return "";
  const plainText = body
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]*)\]\(.*?\)/g, "$1")
    .replace(/#{1,6}\s+/g, "")
    .replace(/`{1,3}[^`]*`{1,3}/g, "")
    .replace(/[*_~]+/g, "")
    .replace(/\n+/g, " ")
    .trim();
  return plainText.length > maxLength
    ? plainText.slice(0, maxLength) + "…"
    : plainText;
}

function toPost(issue: GitHubIssue): Post {
  return {
    number: issue.number,
    title: issue.title,
    body: issue.body ?? "",
    labels: issue.labels,
    createdAt: issue.created_at,
    htmlUrl: issue.html_url,
    excerpt: generateExcerpt(issue.body ?? ""),
  };
}

export async function getPublishedIssues(): Promise<ApiResult<Post[]>> {
  try {
    const params = new URLSearchParams({
      labels: "published",
      sort: "created",
      direction: "desc",
      per_page: "100",
    });

    const fetchOptions: FetchOptions = {
      headers,
      next: { revalidate: 60 },
    };

    const response = await fetch(`${BASE_URL}?${params.toString()}`, fetchOptions);

    if (!response.ok) {
      const errorMsg = `GitHub API error: ${response.status} ${response.statusText}`;
      console.error(errorMsg);
      return { data: [], error: errorMsg };
    }

    const issues: GitHubIssue[] = await response.json();
    return {
      data: issues.filter((issue) => !issue.pull_request).map(toPost),
      error: null,
    };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : "Unknown error";
    console.error("Failed to fetch published issues:", error);
    return { data: [], error: errorMsg };
  }
}

export async function getIssueBySlug(slug: number): Promise<ApiResult<Post | null>> {
  try {
    const fetchOptions: FetchOptions = {
      headers,
      next: { revalidate: 60 },
    };

    const response = await fetch(`${BASE_URL}/${slug}`, fetchOptions);

    if (!response.ok) {
      const errorMsg = `GitHub API error: ${response.status} ${response.statusText}`;
      console.error(errorMsg);
      return { data: null, error: errorMsg };
    }

    const issue: GitHubIssue = await response.json();

    const hasPublishedLabel = issue.labels.some(
      (label) => label.name.toLowerCase() === "published"
    );
    if (!hasPublishedLabel) {
      return { data: null, error: "文章未发布" };
    }

    return { data: toPost(issue), error: null };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : "Unknown error";
    console.error(`Failed to fetch issue #${slug}:`, error);
    return { data: null, error: errorMsg };
  }
}
