document.addEventListener("DOMContentLoaded", () => {

  /* ================= DOM ELEMENTS ================= */
  const churchName = document.getElementById("churchName");
  const loginScreen = document.getElementById("loginScreen");
  const app = document.getElementById("app");

  const enterBtn = document.getElementById("enterBtn");

  const timerEl = document.getElementById("timer");
  const playlistText = document.getElementById("playlistText");
  const playlistDiv = document.getElementById("playlistDiv");
  const display = document.getElementById("display");

  const songTitle = document.getElementById("songTitle");
  const songLyrics = document.getElementById("songLyrics");
  const songList = document.getElementById("songList");

  const projectImage = document.getElementById("projectImage");

  /* ================= LOGIN ================= */
  function enterAppFn() {
    if (!churchName || !churchName.value.trim()) {
      alert("Please enter church name");
      return;
    }

    loginScreen.style.display = "none";
    app.style.display = "block";
  }

  if (enterBtn) {
    enterBtn.addEventListener("click", enterAppFn);
  }

  if (churchName) {
    churchName.addEventListener("keydown", (e) => {
      if (e.key === "Enter") enterAppFn();
    });
  }

  /* ================= STATE ================= */
  let timerSeconds = 0;
  let timerInterval = null;

  let playlist = [];
  let currentIndex = 0;

  /* ================= TIMER ================= */
  function renderTimer() {
    const m = Math.floor(timerSeconds / 60);
    const s = timerSeconds % 60;

    if (timerEl) {
      timerEl.innerText =
        `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    syncAudience();
  }

  function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        renderTimer();
      }
    }, 1000);
  }

  function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  function resetTimer() {
    pauseTimer();
    timerSeconds = 0;
    renderTimer();
  }

  /* ================= PLAYLIST ================= */
  function addToPlaylist() {
    if (!playlistText || !playlistText.value.trim()) return;

    playlist.push({
      type: "text",
      value: playlistText.value.trim()
    });

    playlistText.value = "";
    renderPlaylist();
  }

  function renderPlaylist() {
    if (!playlistDiv) return;

    playlistDiv.innerHTML = "";

    playlist.forEach((item, i) => {
      const div = document.createElement("div");
      div.className = "play-item";
      div.innerText = item.value;

      div.onclick = () => loadItem(i);

      playlistDiv.appendChild(div);
    });
  }

  function loadItem(i) {
    currentIndex = i;

    const item = playlist[i];
    if (!item) return;

    if (display) display.innerText = item.value;

    syncAudience();
  }

  function nextItem() {
    if (currentIndex < playlist.length - 1) {
      loadItem(currentIndex + 1);
    }
  }

  function clearPlaylist() {
    playlist = [];
    currentIndex = 0;

    renderPlaylist();

    if (display) display.innerText = "";

    syncAudience();
  }

  /* ================= SONGS ================= */
  function saveSong() {
    let songs = JSON.parse(localStorage.getItem("songs") || "[]");

    songs.push({
      title: songTitle?.value || "",
      lyrics: songLyrics?.value || ""
    });

    localStorage.setItem("songs", JSON.stringify(songs));
    renderSongs();
  }

  function renderSongs() {
    let songs = JSON.parse(localStorage.getItem("songs") || "[]");

    if (!songList) return;

    songList.innerHTML = "";

    songs.forEach((s) => {
      const div = document.createElement("div");
      div.className = "song-item";
      div.innerText = s.title;

      div.onclick = () => {
        playlist.push({
          type: "text",
          value: s.lyrics
        });

        renderPlaylist();
      };

      songList.appendChild(div);
    });
  }

  /* ================= IMAGE ================= */
  function showImage(file) {
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      if (display) display.innerText = "";

      if (projectImage) {
        projectImage.src = e.target.result;
        projectImage.style.display = "block";
      }

      syncAudienceImage(e.target.result);
    };

    reader.readAsDataURL(file);
  }

  /* ================= AUDIENCE WINDOW ================= */
  let audience = null;

  function openAudience() {
    audience = window.open("", "_blank");

    if (!audience) return;

    audience.document.body.innerHTML = `
      <style>
        body {
          margin: 0;
          background: black;
          color: white;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          text-align: center;
          flex-direction: column;
        }
        #display { font-size: 6vw; width: 90%; }
        img { max-width: 100%; max-height: 70vh; display:none; }
        #timer { font-size: 10vw; font-weight: bold; }
      </style>

      <div id="display"></div>
      <img id="aImage" />
      <div id="timer"></div>
    `;
  }

  /* ================= SYNC ================= */
  function syncAudience() {
    if (!audience || audience.closed) return;

    const aDisplay = audience.document.getElementById("display");
    const aTimer = audience.document.getElementById("timer");

    if (aDisplay && display) {
      aDisplay.innerText = display.innerText;
    }

    if (aTimer && timerEl) {
      aTimer.innerText = timerEl.innerText;
    }
  }

  function syncAudienceImage(src) {
    if (!audience || audience.closed) return;

    const img = audience.document.getElementById("aImage");

    if (img) {
      img.src = src;
      img.style.display = "block";
    }
  }

  /* ================= INIT ================= */
  renderPlaylist();
  renderTimer();
  renderSongs();

  /* ================= MAKE FUNCTIONS GLOBAL (for HTML buttons) ================= */
  window.enterApp = enterAppFn;
  window.startTimer = startTimer;
  window.pauseTimer = pauseTimer;
  window.resetTimer = resetTimer;
  window.addToPlaylist = addToPlaylist;
  window.nextItem = nextItem;
  window.clearPlaylist = clearPlaylist;
  window.saveSong = saveSong;
  window.openAudience = openAudience;
  window.showImage = showImage;

});