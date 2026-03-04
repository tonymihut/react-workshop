import "./App.css";
import GithubRepoSearch from "../features/github-search/GithubRepoSearch";
import GithubUserSearch from "../features/github-search/GithubUserSearch";
import DirtyGithubUserSearch from "../features/dirty-github-search/DirtyGithubUserSearch";
import DirtyGithubRepoSearch from "../features/dirty-github-search/DirtyGithubRepoSearch";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-5xl px-4">
        <div className="grid gap-8 lg:grid-cols-2">
          <GithubUserSearch />
          <GithubRepoSearch />
          {/* <DirtyGithubUserSearch />
          <DirtyGithubRepoSearch /> */}
        </div>
      </div>
    </div>
  );
}

export default App;
