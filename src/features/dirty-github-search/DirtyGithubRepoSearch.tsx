import { useEffect, useMemo, useState, type JSX } from "react";

type GithubRepoOwner = {
  login: string;
  avatar_url: string;
  html_url: string;
};

type GithubRepo = {
  id: number;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  owner: GithubRepoOwner;
};

export default function DirtyGithubRepoSearch(): JSX.Element {
  const [query, setQuery] = useState<string>("");
  const [debouncedQuery, setDebouncedQuery] = useState<string>("");
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Debounce (duplicated) + fetch
  useEffect(() => {
    if (!query.trim()) {
      setDebouncedQuery("");
      setRepos([]);
      setLoading(false);
      setError(null);
      return;
    }

    let timer = 0;
    const controller = new AbortController();

    timer = window.setTimeout(async () => {
      setDebouncedQuery(query);
      setLoading(true);
      setError(null);

      try {
        const url = new URL("https://api.github.com/search/repositories");
        url.searchParams.set("q", query);
        url.searchParams.set("sort", "stars");
        url.searchParams.set("order", "desc");
        url.searchParams.set("per_page", "10");

        const res = await fetch(url.toString(), { signal: controller.signal });
        if (!res.ok) throw new Error(`GitHub API error (HTTP ${res.status})`);

        const data = (await res.json()) as { items: GithubRepo[] } | null;
        setRepos(data?.items ?? []);
      } catch (err) {
        if (controller.signal.aborted) return;
        const msg = err instanceof Error ? err.message : String(err);
        setError(msg);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const isDebouncing = query.trim() !== "" && query !== debouncedQuery;

  const showEmpty = useMemo(
    () =>
      !loading && !error && debouncedQuery.trim() !== "" && repos.length === 0,
    [loading, error, debouncedQuery, repos.length],
  );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Panel header (duplicated) */}
      <header className="border-b border-slate-200 px-5 py-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="truncate text-xl font-semibold text-slate-800">
              Dirty GitHub Repo Search
            </div>
            <div className="mt-1 text-sm text-slate-500">Find your Repo.</div>
          </div>

          <button
            type="button"
            onClick={() => {
              setQuery("Paul");
            }}
            className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
          >
            Try “Paul”
          </button>
        </div>
      </header>

      {/* Panel body (duplicated) */}
      <div className="px-5 py-4">
        {/* Search input (duplicated) */}
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search repositories…"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        <div className="mt-3">
          {isDebouncing && (
            <div className="text-sm text-slate-400">Debouncing…</div>
          )}
          {!isDebouncing && loading && (
            <div className="text-sm text-slate-500">Loading…</div>
          )}
          {error && <div className="mt-2 text-sm text-red-600">{error}</div>}
        </div>

        {/* Results list rendering (duplicated) */}
        <div className="mt-4">
          {showEmpty && <div className="text-slate-500">No results.</div>}
          {/* Unique  */}
          {repos.map((repo) => (
            <div
              key={repo.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="block truncate text-lg font-semibold text-slate-800 hover:underline"
                    title={repo.full_name}
                  >
                    {repo.full_name}
                  </a>

                  {repo.description ? (
                    <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                      {repo.description}
                    </p>
                  ) : (
                    <p className="mt-1 text-sm italic text-slate-400">
                      No description.
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap gap-3">
                    <div className="flex items-center gap-1 text-xs text-slate-600">
                      <span className="font-medium">Stars:</span>
                      <span>{repo.stargazers_count.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-600">
                      <span className="font-medium">Forks:</span>
                      <span>{repo.forks_count.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <a
                  href={repo.owner.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-700 hover:bg-slate-50"
                  title={repo.owner.login}
                >
                  <img
                    src={repo.owner.avatar_url}
                    alt={repo.owner.login}
                    className="h-6 w-6 rounded-full"
                  />
                  <span className="max-w-[10rem] truncate">
                    {repo.owner.login}
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
