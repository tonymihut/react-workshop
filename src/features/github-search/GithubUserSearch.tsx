import { useMemo, useState } from "react";
import { useDebouncedValue } from "../../shared/hooks/useDebouncedValue";
import { Panel } from "./components/Panel";
import { SearchInput } from "./components/SearchInput";
import { Results } from "./components/Results";
import { useGithubUsers } from "./hooks/useGithubUsers";
import { UserCard } from "./components/UserCard";

export default function GithubUserSearch() {
  const [query, setQuery] = useState("");

  // Query when I finish typing, not on every keystroke
  const debouncedQuery = useDebouncedValue(query, 500);

  // Encapsulates all the GitHub API logic (fetching, loading, error handling)
  const { users, loading, error } = useGithubUsers(debouncedQuery);

  const showEmpty = useMemo(
    () =>
      !loading && !error && debouncedQuery.trim() !== "" && users.length === 0,
    [loading, error, debouncedQuery, users.length],
  );

  return (
    <Panel
      title="GitHub User Search"
      description="Try to find yourself."
      actions={
        <button
          type="button"
          onClick={() => setQuery("")}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
        >
          Clear
        </button>
      }
      footer={
        <span>
          Tip: Unauthenticated GitHub API requests can be rate-limited.
        </span>
      }
    >
      <div className="space-y-4">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search GitHub users…"
        />

        {debouncedQuery !== query && query.trim() !== "" && (
          <p className="text-sm text-slate-400">Debouncing…</p>
        )}

        <Results
          loading={loading}
          error={error}
          isEmpty={showEmpty}
          empty="No users found."
        >
          <div className="flex flex-col gap-4">
            {users.map((u) => (
              <UserCard key={u.id} user={u} />
            ))}
          </div>
        </Results>
      </div>
    </Panel>
  );
}
