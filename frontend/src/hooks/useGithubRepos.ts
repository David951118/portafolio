import { useEffect, useState } from 'react';
import { api, hasBackend, type GithubRepo } from '../lib/api';
import { cv } from '../data/cv';

export function useGithubRepos() {
  const [repos, setRepos] = useState<GithubRepo[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        if (hasBackend) {
          const data = await api.githubRepos();
          if (!cancelled) setRepos(data);
        } else {
          // Fallback directo a GitHub en desarrollo si no hay backend
          const res = await fetch(
            `https://api.github.com/users/${cv.githubUser}/repos?per_page=100&sort=updated`,
          );
          if (!res.ok) throw new Error(String(res.status));
          const data = (await res.json()) as GithubRepo[];
          if (!cancelled) setRepos(data);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'unknown');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { repos, loading, error };
}
