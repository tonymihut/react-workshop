import { useEffect, useState } from "react";

export type GithubUser = {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
};

type GithubUserSearchResponse = {
  items: GithubUser[];
};

type GithubUsersState = {
  users: GithubUser[];
  loading: boolean;
  error: string | null;
};

export function useGithubUsers(query: string): GithubUsersState {
  const [state, setState] = useState<GithubUsersState>({
    users: [],
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!query.trim()) {
      setState({ users: [], loading: false, error: null });
      return;
    }

    const controller = new AbortController();

    const fetchUsers = async () => {
      setState((s) => ({ ...s, loading: true, error: null }));

      try {
        const url = new URL("https://api.github.com/search/users");
        url.searchParams.set("q", query);

        const res = await fetch(url.toString(), {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`GitHub API error (HTTP ${res.status})`);
        }

        const data = (await res.json()) as GithubUserSearchResponse;

        setState({
          users: data.items ?? [],
          loading: false,
          error: null,
        });
      } catch (err) {
        if (controller.signal.aborted) return;

        const message =
          err instanceof Error ? err.message : "Unknown error";

        setState((s) => ({
          ...s,
          loading: false,
          error: message,
        }));
      }
    };

    fetchUsers();

    return () => controller.abort();
  }, [query]);

  return state;
}