
const playlists = [
  {title:"Playlist 01", id:"RDidxwX-nSAmQ", kind:"YouTube mix", mix:true},
  {title:"Playlist 02", id:"RDb6b-0dHYKaM", kind:"YouTube mix", mix:true},
  {title:"Playlist 03", id:"RD1DGNn0GslLQ", kind:"YouTube mix", mix:true},
  {title:"Playlist 04", id:"RDeM8Mjuq4MwQ", kind:"YouTube mix", mix:true},
  {title:"Playlist 05", id:"PLX6CwjmDZdQVFuVdlllDSda7eGzKCh2NV", kind:"Playlist", mix:false},
  {title:"Playlist 06", id:"RDJTOXKc5mUGU", kind:"YouTube mix", mix:true},
  {title:"Playlist 07", id:"RDQwnJJXyrZhw", kind:"YouTube mix", mix:true},
  {title:"Playlist 08", id:"RDOyw1Eo21q5k", kind:"YouTube mix", mix:true}
];

const featuredVideo = "FuTlj8C7WEw";

const grid = document.getElementById("playlistGrid");
const frame = document.getElementById("youtubePlayer");
const placeholder = document.getElementById("playerPlaceholder");
const nowTitle = document.getElementById("nowTitle");
const openYoutube = document.getElementById("openYoutube");
const searchInput = document.getElementById("searchInput");

let activeId = null;

function loadPlayer(url, title, youtubeUrl) {
  nowTitle.textContent = title;
  frame.src = url;
  frame.hidden = false;
  placeholder.hidden = true;
  openYoutube.href = youtubeUrl;
  openYoutube.hidden = false;

  document.getElementById("player").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function playPlaylist(item) {
  activeId = item.id;

  const url = item.mix
    ? `https://www.youtube.com/embed/${encodeURIComponent(item.id)}`
    : `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(item.id)}`;

  const youtubeUrl = item.mix
    ? `https://www.youtube.com/watch?v=${encodeURIComponent(item.id)}`
    : `https://www.youtube.com/playlist?list=${encodeURIComponent(item.id)}`;

  loadPlayer(url, item.title, youtubeUrl);
  renderPlaylists(searchInput.value);
}

function playFeatured() {
  activeId = "featured";

  loadPlayer(
    `https://www.youtube.com/embed/${featuredVideo}`,
    "Featured video",
    `https://youtu.be/${featuredVideo}`
  );

  renderPlaylists(searchInput.value);
}

function renderPlaylists(query = "") {
  const filtered = playlists.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  grid.innerHTML = "";

  filtered.forEach((item, index) => {
    const button = document.createElement("button");

    button.className =
      "playlist-card" + (activeId === item.id ? " active" : "");

    button.type = "button";

    const number = String(playlists.indexOf(item) + 1).padStart(2, "0");

    button.innerHTML = `
      <div class="card-top">
        <span class="cover">♫</span>
        <span class="card-number">SLX / ${number}</span>
      </div>
      <div>
        <div class="card-title">${item.title}</div>
        <div class="card-type">${item.kind} · Tap to play</div>
      </div>
    `;

    button.addEventListener("click", () => playPlaylist(item));
    grid.appendChild(button);
  });

  document.getElementById("emptyState").hidden =
    filtered.length !== 0;
}

searchInput.addEventListener("input", event => {
  renderPlaylists(event.target.value);
});

document.getElementById("featuredBtn")
  .addEventListener("click", playFeatured);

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

  await deferredPrompt.prompt();
  await deferredPrompt.userChoice;

  deferredPrompt = null;
  installBtn.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .catch(console.error);
  });
}
