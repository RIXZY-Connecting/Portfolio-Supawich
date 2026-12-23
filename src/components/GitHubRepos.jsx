import React, { useState, useEffect, useCallback } from "react";
import { Github, ExternalLink, Star, GitFork } from "lucide-react";

const langColors = {
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  HTML: "#E34F26",
  CSS: "#1572B6",
  Python: "#3776AB",
  "C#": "#239120",
  PHP: "#777BB4",
  Java: "#B07219",
  Vue: "#4FC08D",
  SCSS: "#C6538C",
};

const GitHubRepos = ({ reposConfig }) => {
  const [repoList, setRepoList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRepos = useCallback(async () => {
    try {
      const res = await fetch(
        `https://api.github.com/users/${reposConfig.gitHubUsername}/repos?sort=updated&per_page=30`
      );
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        const own = data.filter((r) => !r.fork);
        const described = own.filter((r) => r.description);
        setRepoList(
          (described.length ? described : own).slice(
            0,
            reposConfig.reposLength || 4
          )
        );
      }
    } catch (err) {
      console.warn("GitHub API fetch fallback:", err.message);
      setRepoList([
        {
          id: 1,
          name: "Portfolio-Supawich",
          description:
            "Personal developer portfolio built with React and modern UI tokens.",
          language: "JavaScript",
          stargazers_count: 2,
          forks_count: 0,
          html_url: `https://github.com/${reposConfig.gitHubUsername}/Portfolio-Supawich`,
        },
        {
          id: 2,
          name: "react-exam-system",
          description:
            "Online quiz & examination client interface with real-time feedback.",
          language: "JavaScript",
          stargazers_count: 1,
          forks_count: 0,
          html_url: `https://github.com/${reposConfig.gitHubUsername}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, [reposConfig]);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  if (!reposConfig.show) return null;

  return (
    <div className="win-card-content">
      <div className="win-repos-bar">
        <a
          href={`https://github.com/${reposConfig.gitHubUsername}`}
          target="_blank"
          rel="noreferrer noopener"
          className="win-badge win-badge-accent win-repos-profile-link"
        >
          <Github size={12} aria-hidden="true" />
          <span>@{reposConfig.gitHubUsername}</span>
          <ExternalLink size={11} aria-hidden="true" />
        </a>
      </div>

      {loading ? (
        <div className="repos-container" aria-busy="true">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="repo-skeleton-card" />
          ))}
        </div>
      ) : (
        <div className="repos-container">
          {repoList.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer noopener"
              className="repo-mini-card"
            >
              <div className="repo-name-row">
                <span className="repo-name">{repo.name}</span>
                <ExternalLink
                  size={13}
                  className="repo-ext-icon"
                  aria-hidden="true"
                />
              </div>
              {repo.description && <p className="repo-desc">{repo.description}</p>}
              <div className="repo-meta">
                {repo.language && (
                  <span className="repo-meta-item">
                    <span
                      className="repo-lang-dot"
                      style={{
                        background:
                          langColors[repo.language] || "var(--win-accent)",
                      }}
                      aria-hidden="true"
                    />
                    {repo.language}
                  </span>
                )}
                <span className="repo-meta-item">
                  <Star size={13} aria-hidden="true" />
                  {repo.stargazers_count || 0}
                </span>
                <span className="repo-meta-item">
                  <GitFork size={13} aria-hidden="true" />
                  {repo.forks_count || 0}
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default GitHubRepos;
