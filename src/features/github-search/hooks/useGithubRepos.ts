import { useEffect, useState } from "react";

export type GithubRepoOwner = {
  login: string;
  avatar_url: string;
  html_url: string;
};

export type GithubRepo = {
  id: number;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  owner: GithubRepoOwner;
};

type GithubRepoSearchResponse = {
  items: GithubRepo[];
};

type GithubReposState = {
  repos: GithubRepo[];
  loading: boolean;
  error: string | null;
};

export function useGithubRepos(query: string): GithubReposState {
  const [state, setState] = useState<GithubReposState>({
    repos: [],
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!query.trim()) {
      setState({ repos: [], loading: false, error: null });
      return;
    }

    const controller = new AbortController();

    const fetchRepos = async () => {
      setState((s) => ({ ...s, loading: true, error: null }));

      try {
        const url = new URL("https://api.github.com/search/repositories");
        url.searchParams.set("q", query);
        url.searchParams.set("sort", "stars");
        url.searchParams.set("order", "desc");
        url.searchParams.set("per_page", "10");

        const res = await fetch(url.toString(), { signal: controller.signal });

        if (!res.ok) {
          throw new Error(`GitHub API error (HTTP ${res.status})`);
        }

        const data = (await res.json()) as GithubRepoSearchResponse;

        setState({
          repos: data.items ?? [],
          loading: false,
          error: null,
        });
      } catch (err) {
        if (controller.signal.aborted) return;

        const message = err instanceof Error ? err.message : "Unknown error";
        setState((s) => ({ ...s, loading: false, error: message }));
      }
    };

    fetchRepos();

    return () => controller.abort();
  }, [query]);

  return state;
}