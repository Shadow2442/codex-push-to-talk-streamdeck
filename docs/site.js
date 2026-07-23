const repo = "Shadow2442/codex-push-to-talk-streamdeck";
const repoApi = `https://api.github.com/repos/${repo}`;
const visitorBadgeUrl = "https://visitor-badge.laobi.icu/badge?page_id=Shadow2442.codex-push-to-talk-streamdeck&left_text=views&left_color=10211f&right_color=37d6e8";

function setCounter(name, value) {
  document.querySelectorAll(`[data-counter="${name}"]`).forEach((el) => {
    el.textContent = value;
  });
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

async function loadCounters() {
  try {
    const [repoResponse, releasesResponse] = await Promise.all([
      fetch(repoApi, { headers: { Accept: "application/vnd.github+json" } }),
      fetch(`${repoApi}/releases`, { headers: { Accept: "application/vnd.github+json" } }),
    ]);

    if (repoResponse.ok) {
      const repoData = await repoResponse.json();
      setCounter("stars", formatNumber(repoData.stargazers_count || 0));
    }

    if (releasesResponse.ok) {
      const releases = await releasesResponse.json();
      const latest = releases[0];
      const downloads = releases.reduce((total, release) => {
        return total + (release.assets || []).reduce((sum, asset) => sum + (asset.download_count || 0), 0);
      }, 0);

      setCounter("downloads", formatNumber(downloads));
      if (latest && latest.tag_name) setCounter("release", latest.tag_name);
    }

    const feedbackResponse = await fetch(
      `https://api.github.com/search/issues?q=${encodeURIComponent(`repo:${repo} is:issue is:open`)}`,
      { headers: { Accept: "application/vnd.github+json" } },
    );

    if (feedbackResponse.ok) {
      const feedbackData = await feedbackResponse.json();
      setCounter("feedback", formatNumber(feedbackData.total_count || 0));
    }

    const visitorResponse = await fetch(visitorBadgeUrl);
    if (visitorResponse.ok) {
      const visitorSvg = await visitorResponse.text();
      const visitorMatches = [...visitorSvg.matchAll(/>([\d,]+)<\/text>/g)];
      const latestVisitorMatch = visitorMatches.at(-1);
      if (latestVisitorMatch) setCounter("visitors", latestVisitorMatch[1]);
    }
  } catch {
    setCounter("stars", "n/a");
    setCounter("downloads", "n/a");
    setCounter("feedback", "n/a");
    setCounter("visitors", "--");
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
