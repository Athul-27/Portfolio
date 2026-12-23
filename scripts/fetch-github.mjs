import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const LOGIN = 'Athul-27';
const API = 'https://api.github.com';
const OUTPUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'github-stats.json');

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-github-stats',
  'X-GitHub-Api-Version': '2022-11-28',
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function getJSON(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} ${res.statusText} for ${url}`);
  }
  return res.json();
}

async function fetchAllRepos() {
  const repos = [];
  for (let page = 1; ; page++) {
    const batch = await getJSON(
      `${API}/users/${LOGIN}/repos?per_page=100&sort=updated&page=${page}`,
    );
    if (!Array.isArray(batch)) {
      throw new Error(`Unexpected response for user repos (page ${page})`);
    }
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos;
}

async function fetchLanguages(repo) {
  try {
    return await getJSON(`${API}/repos/${LOGIN}/${repo}/languages`);
  } catch (err) {
    console.warn(`  skipping languages for ${repo}: ${err.message}`);
    return null;
  }
}

async function main() {
  const repos = await fetchAllRepos();
  const repoCount = repos.length;
  const nonForks = repos.filter((r) => !r.fork);
  const sourceRepoCount = nonForks.length;

  const langBytes = new Map();
  for (const repo of nonForks) {
    const langs = await fetchLanguages(repo.name);
    if (!langs || Object.keys(langs).length === 0) continue;
    for (const [name, bytes] of Object.entries(langs)) {
      langBytes.set(name, (langBytes.get(name) || 0) + bytes);
    }
  }

  const totalBytes = [...langBytes.values()].reduce((a, b) => a + b, 0);
  const languages = [...langBytes.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, bytes]) => ({
      name,
      bytes,
      percent: totalBytes > 0 ? Math.round((bytes / totalBytes) * 1000) / 10 : 0,
    }));

  const snapshot = {
    generatedAt: new Date().toISOString(),
    login: LOGIN,
    repoCount,
    sourceRepoCount,
    languages,
  };

  await mkdir(dirname(OUTPUT), { recursive: true });
  await writeFile(OUTPUT, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');

  const top = languages.map((l) => `${l.name} ${l.percent}%`).join(', ') || 'none';
  console.log(`GitHub stats snapshot written to src/data/github-stats.json`);
  console.log(`  repos: ${repoCount} (source: ${sourceRepoCount})`);
  console.log(`  top languages: ${top}`);
}

try {
  await main();
} catch (err) {
  console.warn(
    `WARNING: failed to fetch GitHub stats (${err.message}). ` +
      'Keeping the existing snapshot; CI will not be broken.',
  );
  process.exit(0);
}