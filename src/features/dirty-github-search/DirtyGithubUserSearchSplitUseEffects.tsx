import { useEffect, useMemo, useState, type JSX } from "react";

type GithubUser = {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
};

export default function DirtyGithubUserSearchSplitUseEffects(): JSX.Element {
  const [query, setQuery] = useState<string>("");
  const [debouncedQuery, setDebouncedQuery] = useState<string>("");
  const [users, setUsers] = useState<GithubUser[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  
  // Effect A: debounce — update debouncedQuery after a delay
  useEffect(() => {
    if (!query.trim()) {
      setDebouncedQuery("");
      return;
    }

    const timer = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => {
      window.clearTimeout(timer);
    };
  }, [query]);

  // Effect B: fetch — run whenever debouncedQuery changes
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setUsers([]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const run = async () => {
      setLoading(true);
      setError(null);

      try {
        const url = new URL("https://api.github.com/search/users");
        url.searchParams.set("q", debouncedQuery);
        url.searchParams.set("per_page", "10");

        const res = await fetch(url.toString(), { signal: controller.signal });
        if (!res.ok) throw new Error(`GitHub API (HTTP ${res.status})`);

        const data = (await res.json()) as { items?: GithubUser[] } | null;
        setUsers(data?.items ?? []);
      } catch (err) {
        if (controller.signal.aborted) return;
        const msg = err instanceof Error ? err.message : String(err);
        setError(msg);
      } finally {
        setLoading(false);
      }
    };

    run();

    return () => {
      controller.abort();
    };
  }, [debouncedQuery]);

  const isDebouncing = query.trim() !== "" && query !== debouncedQuery;

  const showEmpty = useMemo(
    () =>
      !loading && !error && debouncedQuery.trim() !== "" && users.length === 0,
    [loading, error, debouncedQuery, users.length],
  );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* "Panel header" (duplicated) */}
      <header className="border-b border-slate-200 px-5 py-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="truncate text-xl font-semibold text-slate-800">
              Dirty GitHub User Search
            </div>
            <div className="mt-1 text-sm text-slate-500">
              Try to find yourself.
            </div>
          </div>

          <button
            type="button"
            onClick={() => setQuery("")}
            className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
          >
            Clear
          </button>
        </div>
      </header>

      {/* "Panel body" (duplicated) */}
      <div className="px-5 py-4">
        {/* Search input (duplicated) */}
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search GitHub users…"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        {/* Load state */}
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
          {showEmpty ? (
            /* Unique */ 
            <p className="text-slate-500">No users found.</p>
          ) : (
            <div className="flex flex-col gap-4">
              {/* Unique  */}
              {users.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                >
                  <img
                    src={u.avatar_url}
                    alt={u.login}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div className="flex flex-col">
                    <span className="text-lg font-semibold text-slate-800">
                      {u.login}
                    </span>
                    <a
                      href={u.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      View profile
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* "Panel footer" (duplicated) */}
      <footer className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
        Tip: Unauthenticated GitHub API requests can be rate-limited.
      </footer>
    </section>
  );
}
