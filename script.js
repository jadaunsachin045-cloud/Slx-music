const playlists = [
  "b6b-0dHYKaM",
  "Oyw1Eo21q5k"
];

function playPlaylist(id) {
  const player = document.getElementById("music-player");
  player.innerHTML = `
    <iframe
      width="100%"
      height="250"
      src="https://www.youtube.com/embed/videoseries?list=RD${id}"
      title="SLX MUSIC Player"
      allow="autoplay; encrypted-media"
      allowfullscreen>
    </iframe>
  `;
}
