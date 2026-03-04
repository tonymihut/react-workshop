import type { GithubRepo } from "../hooks/useGithubRepos";
import { Stat } from "./RepoStat";

type Props = {
  repo: GithubRepo;
};


export function RepoCard({ repo }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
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
            <Stat label="Stars" value={repo.stargazers_count} />
            <Stat label="Forks" value={repo.forks_count} />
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
          <span className="max-w-[10rem] truncate">{repo.owner.login}</span>
        </a>
      </div>
    </div>
  );
}
