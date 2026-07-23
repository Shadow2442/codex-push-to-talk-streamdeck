const repo = "Shadow2442/codex-push-to-talk-streamdeck";
const repoApi = `https://api.github.com/repos/${repo}`;

function setCounter(name, value) {
  document.querySelectorAll(`[data-counter="${name}"]`).forEach((el) => {
    el.textContent = value;
  });
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

async function loadCounters() {
  const repoResponse = await fetch(repoApi, { headers: { Accept: "application/vnd.github+json" } }).catch(() => null);
  if (repoResponse?.ok) {
    try {
      const repoData = await repoResponse.json();
      setCounter("stars", formatNumber(repoData.stargazers_count || 0));
    } catch {
      setCounter("stars", "n/a");
    }
  } else {
    setCounter("stars", "n/a");
  }

  const releasesResponse = await fetch(`${repoApi}/releases`, { headers: { Accept: "application/vnd.github+json" } }).catch(() => null);
  if (releasesResponse?.ok) {
    try {
      const releases = await releasesResponse.json();
      const latest = releases[0];
      const downloads = releases.reduce((total, release) => {
        return total + (release.assets || []).reduce((sum, asset) => sum + (asset.download_count || 0), 0);
      }, 0);

      setCounter("downloads", formatNumber(downloads));
      if (latest && latest.tag_name) setCounter("release", latest.tag_name);
    } catch {
      setCounter("downloads", "n/a");
    }
  } else {
    setCounter("downloads", "n/a");
  }

  const feedbackResponse = await fetch(
    `https://api.github.com/search/issues?q=${encodeURIComponent(`repo:${repo} is:issue is:open`)}`,
    { headers: { Accept: "application/vnd.github+json" } },
  ).catch(() => null);

  if (feedbackResponse?.ok) {
    try {
      const feedbackData = await feedbackResponse.json();
      setCounter("feedback", formatNumber(feedbackData.total_count || 0));
    } catch {
      setCounter("feedback", "n/a");
    }
  } else {
    setCounter("feedback", "n/a");
  }
}

function wireFeedbackForm() {
  const form = document.querySelector("#feedback-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const type = document.querySelector("#feedback-type").value.trim();
    const title = document.querySelector("#feedback-title").value.trim();
    const details = document.querySelector("#feedback-details").value.trim();
    const issueTitle = `[${type}] ${title}`;
    const body = [
      "## Feedback",
      details,
      "",
      "## Environment",
      "- Windows version:",
      "- ChatGPT/Codex desktop version:",
      "- AutoHotkey version:",
      "- Stream Deck model/plugin version:",
    ].join("\n");

    const url = new URL(`https://github.com/${repo}/issues/new`);
    url.searchParams.set("title", issueTitle);
    url.searchParams.set("body", body);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  });
}

loadCounters();
wireFeedbackForm();
