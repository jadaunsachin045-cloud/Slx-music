const playlists = [
  {title:"Playlist 01", id:"RDidxwX-nSAmQ", kind:"YouTube mix"},
  {title:"Playlist 02", id:"RDb6b-0dHYKaM", kind:"YouTube mix"},
  {title:"Playlist 03", id:"RD1DGNn0GslLQ", kind:"YouTube mix"},
  {title:"Playlist 04", id:"RDeM8Mjuq4MwQ", kind:"YouTube mix"},
  {title:"Playlist 05", id:"PLX6CwjmDZdQVFuVdlllDSda7eGzKCh2NV", kind:"Playlist"},
  {title:"Playlist 06", id:"RDJTOXKc5mUGU", kind:"YouTube mix"},
  {title:"Playlist 07", id:"RDQwnJJXyrZhw", kind:"YouTube mix"},
  {title:"Playlist 08", id:"RDOyw1Eo21q5k", kind:"YouTube mix"}
];
const featuredVideo = "FuTlj8C7WEw";
const grid = document.getElementById("playlistGrid");
const frame = document.getElementById("youtubePlayer");
const placeholder = document.getElementById("playerPlaceholder");
const nowTitle = document.getElementById("nowTitle");
const openYoutube = document.getElementById("openYoutube");
const searchInput = document.getElementById("searchInput");
let activeId = null;

function playPlaylist(item) {
  activeId = item.id;
  nowTitle.textContent = item.title;
  frame.src = `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(item.id)}`;
  frame.hidden = false;
  placeholder.hidden = true;
  openYoutube.href = `https://www.youtube.com/playlist?list=${encodeURIComponent(item.id)}`;
  openYoutube.hidden = false;
  renderPlaylists(searchInput.value);
  document.getElementById("player").scrollIntoView({behavior:"smooth", block:"start"});
}
function playFeatured() {
  activeId = "featured";
  nowTitle.textContent = "Featured video";
  frame.src = `https://www.youtube.com/embed/${featuredVideo}`;
  frame.hidden = false;
  placeholder.hidden = true;
  openYoutube.href = `https://youtu.be/${featuredVideo}`;
  openYoutube.hidden = false;
  renderPlaylists(searchInput.value);
  document.getElementById("player").scrollIntoView({behavior:"smooth", block:"start"});
}
function renderPlaylists(query="") {
  const filtered = playlists.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));
  grid.innerHTML = "";
  filtered.forEach((item) => {
    const button = document.createElement("button");
    button.className = "playlist-card" + (activeId === item.id ? " active" : "");
    button.type = "button";
    button.innerHTML = `<div class="card-top"><span class="cover">♫</span><span class="card-number">SLX / ${String(playlists.indexOf(item)+1).padStart(2,"0")}</span></div><div><div class="card-title">${item.title}</div><div class="card-type">${item.kind} · Tap to play</div></div>`;
    button.addEventListener("click", () => playPlaylist(item));
    grid.appendChild(button);
  });
  document.getElementById("emptyState").hidden = filtered.length !== 0;
}
searchInput.addEventListener("input", e => renderPlaylists(e.target.value));
document.getElementById("featuredBtn").addEventListener("click", playFeatured);
renderPlaylists();

let deferredPrompt;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(console.error));
}
