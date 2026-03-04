import { useMemo, useState } from "react";
import { useDebouncedValue } from "../../shared/hooks/useDebouncedValue";
import { useGithubRepos } from "./hooks/useGithubRepos";
import { Panel } from "./components/Panel";
import { SearchInput } from "./components/SearchInput";
import { Results } from "./components/Results";
import { RepoCard } from "./components/RepoCard";

export default function GithubRepoSearch() {
  const [query, setQuery] = useState("");

  // Query when I finish typing, not on every keystroke
  const debouncedQuery = useDebouncedValue(query, 500);

  // Encapsulates all the GitHub API logic (fetching, loading, error handling)
  const { repos, loading, error } = useGithubRepos(debouncedQuery);

  // Memoize so this logic is only re-evaluated when any of its dependencies change
  const showEmpty = useMemo(
    () =>
      !loading && !error && debouncedQuery.trim() !== "" && repos.length === 0,
    [loading, error, debouncedQuery, repos.length],
  );

  return (
    <Panel
      title="GitHub Repo Search"
      description="Find your Repo."
      actions={
        <button
          type="button"
          onClick={() => setQuery("Paul")}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
        >
          Try “Paul”
        </button>
      }
    >
      <div className="space-y-4">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search repositories…"
        />

        {debouncedQuery !== query && query.trim() !== "" && (
          <p className="text-sm text-slate-400">Debouncing…</p>
        )}

        <Results
          loading={loading}
          error={error}
          isEmpty={showEmpty}
          empty="No repos found."
        >
          <div className="flex flex-col gap-4">
            {repos.map((r) => (
              <RepoCard key={r.id} repo={r} />
            ))}
          </div>
        </Results>
      </div>
    </Panel>
  );
}
