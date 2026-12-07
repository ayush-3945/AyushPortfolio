import { portfolioData } from '../data/portfolioData';

/**
 * Fetches real commit entries (first-line message, repo info, SHA, date)
 * from the GitHub commits API across the portfolio's repositories, sorted newest first.
 */
export async function fetchPortfolioRepoCommits(perRepoLimit = 10, maxTotal = null) {
  const repos = portfolioData.projects
    .filter((p) => p.githubUrl?.includes('github.com/'))
    .map((p) => {
      const slug = p.githubUrl.split('github.com/')[1].replace(/\/+$/, '');
      return {
        slug,
        label: p.id === 'coal-darpan' ? 'CoalDarpan' : slug.split('/').pop(),
        repoUrl: p.githubUrl
      };
    });

  const responses = await Promise.all(
    repos.map(async (repo) => {
      const res = await fetch(
        `https://api.github.com/repos/${repo.slug}/commits?per_page=${perRepoLimit}`
      );
      if (res.status === 403 || res.status === 429) {
        throw new Error('rate_limited');
      }
      if (!res.ok) {
        throw new Error(`Failed to fetch commits for ${repo.slug}`);
      }
      const items = await res.json();
      if (!Array.isArray(items)) return [];

      return items
        .map((item) => {
          const firstLine = (item.commit?.message || '').split('\n')[0].trim();
          const rawDate = item.commit?.author?.date || item.commit?.committer?.date;
          const date = rawDate ? new Date(rawDate) : null;
          if (!firstLine || !date || Number.isNaN(date.getTime())) {
            return null;
          }
          return {
            id: item.sha,
            message: firstLine,
            repoName: repo.label,
            repoUrl: repo.repoUrl,
            commitUrl: item.html_url || `${repo.repoUrl}/commit/${item.sha}`,
            date
          };
        })
        .filter(Boolean);
    })
  );

  const merged = responses
    .flat()
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  return typeof maxTotal === 'number' ? merged.slice(0, maxTotal) : merged;
}
