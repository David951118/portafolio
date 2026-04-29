import axios from 'axios';
import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 60 * 30 }); // 30 min
const GITHUB_USER = process.env.GITHUB_USER ?? 'David951118';
const TOKEN = process.env.GITHUB_TOKEN;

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

export async function getUserRepos(): Promise<GithubRepo[]> {
  const key = `repos:${GITHUB_USER}`;
  const cached = cache.get<GithubRepo[]>(key);
  if (cached) return cached;

  const res = await axios.get<GithubRepo[]>(
    `https://api.github.com/users/${GITHUB_USER}/repos`,
    {
      params: { per_page: 100, sort: 'updated' },
      headers: {
        Accept: 'application/vnd.github+json',
        ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
      },
      timeout: 10_000,
    },
  );

  const data = res.data.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    html_url: r.html_url,
    language: r.language,
    stargazers_count: r.stargazers_count,
    forks_count: r.forks_count,
    updated_at: r.updated_at,
  }));

  cache.set(key, data);
  return data;
}
