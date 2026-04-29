const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

export type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};

async function getJSON<T>(path: string): Promise<T> {
  if (!API_URL) throw new Error('VITE_API_URL not configured');
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (await res.json()) as T;
}

export const api = {
  health: () => getJSON<{ ok: boolean; uptime: number }>('/api/health'),
  githubRepos: () => getJSON<GithubRepo[]>('/api/github/repos'),
  projects: () => getJSON<unknown[]>('/api/projects'),
};

export const hasBackend = Boolean(API_URL);
