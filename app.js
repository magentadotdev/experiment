const OWNER = "magentadotdev";
const REPO = "experiment";
const API = `https://api.github.com/repos/${OWNER}/${REPO}/issues?state=open&per_page=30`;
const queue = document.querySelector("#queue");
const refresh = document.querySelector("#refresh");
const newRequest = document.querySelector("#new-request");

newRequest.href = `https://github.com/${OWNER}/${REPO}/issues/new?title=Request%3A%20&body=${encodeURIComponent("## What would you like checked?\n\n## Extra context\n")}`;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}
function render(items) {
  const requests = items.filter(item => !item.pull_request);
  if (!requests.length) {
    queue.innerHTML = '<p class="muted">No open requests yet. Create the first one!</p>';
    return;
  }
  queue.innerHTML = requests.map(item => {
    const title = escapeHTML(item.title);
    const state = escapeHTML(item.state);
    const date = new Date(item.created_at).toLocaleString();
    return `<article class="request"><div><a href="${escapeHTML(item.html_url)}" target="_blank" rel="noopener">#${item.number} · ${title}</a><div class="meta">Opened ${escapeHTML(date)} by ${escapeHTML(item.user.login)}</div></div><span class="pill">${state}</span></article>`;
  }).join("");
}
async function loadQueue() {
  refresh.disabled = true;
  queue.innerHTML = '<p class="muted">Checking GitHub…</p>';
  try {
    const response = await fetch(API, {headers: {"Accept":"application/vnd.github+json"}});
    if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
    render(await response.json());
  } catch (error) {
    queue.innerHTML = `<p class="muted">Could not load requests: ${escapeHTML(error.message)}. You can still <a href="https://github.com/${OWNER}/${REPO}/issues" target="_blank" rel="noopener">view the GitHub issue queue</a>.</p>`;
  } finally {
    refresh.disabled = false;
  }
}
refresh.addEventListener("click", loadQueue);
loadQueue();