import type { GithubUser } from "../hooks/useGithubUsers";

type Props = {
  user: GithubUser;
};

export function UserCard({ user }: Props) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <img
        src={user.avatar_url}
        alt={user.login}
        className="h-14 w-14 rounded-full object-cover"
      />

      <div className="flex flex-col">
        <span className="text-lg font-semibold text-slate-800">
          {user.login}
        </span>

        <a
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-blue-600 hover:underline"
        >
          Goto profile
        </a>
      </div>
    </div>
  );
}
