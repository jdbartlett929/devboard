"use client";

import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState<any>(null);
  const [repos, setRepos] = useState<any[]>([]);
  const [languageData, setLanguageData] = useState<any[]>([]);

  async function fetchGitHubData() {
    const userRes = await fetch(
      `https://api.github.com/users/${username}`
    );
    const userData = await userRes.json();

    const repoRes = await fetch(
      `https://api.github.com/users/${username}/repos`
    );
    const repoData = await repoRes.json();

    setUser(userData);
    setRepos(repoData);

    const languages: Record<string, number> = {};

    repoData.forEach((repo: any) => {
      if (repo.language) {
        languages[repo.language] =
          (languages[repo.language] || 0) + 1;
      }
    });

    const chartData = Object.keys(languages).map((lang) => ({
      name: lang,
      value: languages[lang],
    }));

    setLanguageData(chartData);
  }

  const colors = [
    "#22d3ee",
    "#e879f9",
    "#facc15",
    "#34d399",
    "#fb7185",
    "#a78bfa",
  ];

  const totalStars = repos.reduce(
    (sum, repo) => sum + repo.stargazers_count,
    0
  );

  const topRepo =
    repos.length > 0
      ? repos.reduce((a, b) =>
          a.stargazers_count > b.stargazers_count ? a : b
        )
      : null;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#7c3aed_0%,#111827_35%,#020617_100%)] text-white">
      <nav className="px-10 py-6">
        <h1 className="text-3xl font-black">
          DevBoard
          <span className="text-cyan-300">.</span>
        </h1>
      </nav>

      <section className="px-10 py-20">
        <p className="mb-3 text-sm font-bold tracking-[0.4em] text-cyan-300">
          DEVELOPER INTELLIGENCE
        </p>

        <h2 className="text-6xl font-light">
          Turn GitHub data into
          <br />
          developer insights.
        </h2>

        <div className="mt-10 flex gap-4">
          <input
            className="rounded-lg bg-zinc-900 border border-zinc-700 p-4 text-white w-96"
            placeholder="GitHub Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <button
            onClick={fetchGitHubData}
            className="rounded-lg bg-emerald-400 px-8 font-bold text-black"
          >
            Analyze
          </button>
        </div>

        {user && (
          <>
            <div className="mt-16 rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
              <p className="text-zinc-400">Profile</p>
              <h3 className="text-3xl font-bold">{user.name}</h3>
              <p className="mt-2 text-zinc-400">{user.bio}</p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-4">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
                <p className="text-zinc-400">Total Stars</p>
                <h3 className="text-4xl font-bold">{totalStars}</h3>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
                <p className="text-zinc-400">Top Repo</p>
                <h3 className="text-4xl font-bold">
                  {topRepo?.name || "—"}
                </h3>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
                <p className="text-zinc-400">Languages</p>
                <h3 className="text-4xl font-bold">{languageData.length}</h3>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
                <p className="text-zinc-400">Repositories</p>
                <h3 className="text-4xl font-bold">{user.public_repos}</h3>
              </div>
            </div>

            <div className="mt-16 grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
                <h3 className="mb-6 text-2xl font-bold">
                  Language Breakdown
                </h3>

                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={languageData}
                        dataKey="value"
                        nameKey="name"
                      >
                        {languageData.map((_, index) => (
                          <Cell
                            key={index}
                            fill={colors[index % colors.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
                <h3 className="mb-6 text-2xl font-bold">
                  Repository List
                </h3>

                <div className="space-y-4">
                  {repos.slice(0, 8).map((repo) => (
                    <div
                      key={repo.id}
                      className="rounded-lg border border-zinc-800 p-4"
                    >
                      <h4 className="font-bold">{repo.name}</h4>

                      <p className="text-sm text-zinc-400">
                        {repo.language || "Unknown"}
                      </p>

                      <p className="mt-2 text-yellow-400">
                        ⭐ {repo.stargazers_count}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
