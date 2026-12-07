console.log("script.js loaded");

// ===============================
// PLAYLIST DATA
// ===============================

const playlists = {
  prayer: [
    {
      title: "Amazing Grace",
      artist: "Prayer",
      url: "assets/audio/Amazing_Grace.mp3",
      albumArt: "assets/images/Amazing_Grace.png",
      lyrics: null
    },
    {
      title: "Furusato",
      artist: "Prayer",
      url: "assets/audio/Furusato.mp3",
      albumArt: "assets/images/Furusato.png",
      lyrics: null
    }
  ],
  yiruma: [
    {
      title: "River Flows in You",
      artist: "Yiruma",
      url: "assets/audio/River_Flows_in_You.mp3",
      albumArt: "assets/images/River_Flows_in_You.png",
       lyrics: null
    },
    {
      title: "Kiss the Rain",
      artist: "Yiruma",
      url: "assets/audio/Kiss_the_Rain.mp3",
      albumArt: "assets/images/Kiss_the_Rain.png",
       lyrics: null
    },
    {
      title: "Maybe",
      artist: "Yiruma",
      url: "assets/audio/Maybe.mp3",
      albumArt: "assets/images/Maybe.jpg",
       lyrics: null
    },
     {
      title: "Do You",
      artist: "Yiruma",
      url: "assets/audio/Do_You.mp3",
      albumArt: "assets/images/Do_You.jpg",
       lyrics: null
    },
    {
      title: "When the Love Falls",
      artist: "Yiruma",
      url: "assets/audio/When_the_Love_Falls.mp3",
      albumArt: "assets/images/When_the_Love_Falls.png",
       lyrics: null
    }
  ],
  scott: [
    {
      title: "The Entertainer",
      artist: "Scott Joplin",
      url: "assets/audio/entertainer.mp3",
      albumArt: "assets/images/entertainer.png",
       lyrics: null
    },
    {
      title: "Maple Leaf Rag",
      artist: "Scott Joplin",
      url: "assets/audio/maple_leaf_rag.mp3",
      albumArt: "assets/images/maple_leaf_rag.png",
       lyrics: null
    },
    {
      title: "The Easy Winners",
      artist: "Scott Joplin",
      url: "assets/audio/easy_winners.mp3",
      albumArt: "assets/images/easy_winners.png",
       lyrics: null
    },
    {
      title: "Pineapple Rag",
      artist: "Scott Joplin",
      url: "assets/audio/pineapple_rag.mp3",
      albumArt: "assets/images/pineapple_rag.png",
       lyrics: null
    },
    {
      title: "Elite Syncopations",
      artist: "Scott Joplin",
      url: "assets/audio/elite_syncopations.mp3",
      albumArt: "assets/images/elite_syncopations.png",
       lyrics: null
    },
    {
      title: "Searchlight Rag",
      artist: "Scott Joplin",
      url: "assets/audio/Searchlight_Rag.mp3",
      albumArt: "assets/images/maple_leaf_rag.png",
       lyrics: null
    },
    {
      title: "Original Rags",
      artist: "Scott Joplin",
      url: "assets/audio/Original_Rags.mp3",
      albumArt: "assets/images/pineapple_rag.png",
       lyrics: null
    }
  ],
     xiangfei: [
  {
    title: "很久以前",
    artist: "黃慧雯",
    url: "assets/audio/很久以前.mp3",
    albumArt: "assets/images/很久以前.png",
    lyrics: `忘了是多久以前
我们像这张泛黄照片
你可知我的情 有点腼腆
眼泪悄悄湿了双眼
感情沉默的靠边
爱可以相处得像睁眼
从零到正在消失一瞬间
也不过是一眨眼
很久以前
我们沿着
同一条感情线
说要走到海角天边
去看一看有否风景叫永远
很久以前
我独自守住我们的房间
感觉已经过了一光年
你没有再出现
我也断不了 对你的思念
忘了是多久以前
我们像这张泛黄照片
你靠着我的肩 有点腼腆
眼泪悄悄湿了双眼
感情沉默的靠边
爱可以像触电像睁眼
从零到正在消失一瞬间
也不过是一眨眼
很久以前
我们沿着同一条感情线
说要走到海角天边
去看一看有否风景叫永远
很久以前
我独自守住我们的房间
感觉已经过了一光年
你没有再出现
我也断不了
对你的思念
世界失去了平衡点
我的时间只剩下昨天
一个个数不完的昨天
很久以前
我们沿着同一条感情线
说要走到海角天边
去看一看有否风景叫永远
很久很久以前
我独自守住我们的房间
感觉已经过了一光年
你没有再出现
我也断不了对你的思念`
  },
 { title: "等待",
    artist: "王熙強",
    url: "assets/audio/等待.mp3",
    albumArt: "assets/images/等待.png",
    lyrics: `總在夜深的時候
獨自想你的溫柔
心裡有多么愛你
卻又不曾說出口
我努力暗示著你
你卻又裝作不懂
我對你的關心
難道你從來都不懂
想對你開口
卻又怕你離開我
請你教我教我該怎么做
等待怎樣才等到你的愛
告訴我怎么做怎么說了你才懂
才能夠換來你的溫柔
我怎樣才能握你的手
告訴我怎么說怎么做了你才懂
你才會了解我的感受
總在夜深的時候
獨自想你的溫柔
心裡有多么愛你
卻又不曾說出口
我努力暗示著你
你卻又裝作不懂
我對你的關心
難道你從來都不懂
想對你開口
卻又怕你離開我
請你教我教我該怎么做
愛愛請你給我你的愛
怎么做怎么說
怎樣才讓你感動
才能讓你真正屬於我
我決定不要再沉默
你的笑你的美
你的溫柔你的嘴
不想失去才懂得後悔
我永遠都不放棄
我的心全都交給你
這樣做到底是行還不行
請你讓我更接近你
愛愛請你給我你的愛
怎么做怎么說
怎樣才讓你感動
才能讓你真正屬於我
我決定不要再沉默
你的笑你的美
你的溫柔你的嘴
不想失去才懂得後悔
愛只想愛只想要讓你明白
等待你的愛怎么你還沒回來
說愛說了出口卻又害怕你離開
你愛我請你也說出來
愛只想愛只想要讓你明白
等待你的愛怎么你還沒回來
說愛說了出口卻又害怕你離開
你愛我請你也說出來`
  }

]
};

const allSongs = [
  ...playlists.prayer,
  ...playlists.yiruma,
  ...playlists.scott,
  ...playlists.xiangfei
];

// ===============================
// PLAYER STATE
// ===============================

// viewingPlaylist = playlist currently shown on playlist page
// playingPlaylist = playlist currently playing in audio player
let viewingPlaylist = "prayer";
let playingPlaylist = "prayer";

let currentSongIndex = null;
let shuffleEnabled = false;
let repeatMode = "off";

// ===============================
// SHORTCUT
// ===============================

function $(id) {
  return document.getElementById(id);
}

function getActiveList() {
  if (playingPlaylist === "all") {
    return allSongs;
  }

  return playlists[playingPlaylist];
}

function getCurrentSong() {
  if (currentSongIndex === null) {
    return null;
  }

  return getActiveList()[currentSongIndex];
}

// ===============================
// PAGE NAVIGATION
// ===============================

function showPage(pageName) {
  $("menuPage").classList.remove("active");
  $("playlistPage").classList.remove("active");
  $("playerPage").classList.remove("active");

  if (pageName === "menu") {
    $("menuPage").classList.add("active");
  }

  if (pageName === "playlist") {
    $("playlistPage").classList.add("active");
  }

  if (pageName === "player") {
    $("playerPage").classList.add("active");
  }

  updateMiniPlayer();
}

// ===============================
// PLAYLIST PAGE
// ===============================

function openPlaylist(playlistName) {
  viewingPlaylist = playlistName;

  $("playlistMenu").style.display = "none";
  $("playlistSongs").style.display = "block";

 if (playlistName === "prayer") {
    $("playlistTitle").textContent = "🙏 Prayer Playlist";
  } 
  else if (playlistName === "yiruma") {
    $("playlistTitle").textContent = "🎹 Yiruma Playlist";
  } 
  else if (playlistName === "scott") {
    $("playlistTitle").textContent = "🎹 Scott Joplin Playlist";
  }
   else if (playlistName === "xiangfei") {
    $("playlistTitle").textContent = "📺 想飞电视原声带";
  }

  loadPlaylistSongs();
}

function backToPlaylists() {
  $("playlistSongs").style.display = "none";
  $("playlistMenu").style.display = "flex";
}

function loadPlaylistSongs() {
  const playlistBox = $("playlist");
  playlistBox.innerHTML = "";

  playlists[viewingPlaylist].forEach(function (song, index) {
    const songButton = document.createElement("button");
    songButton.type = "button";
    songButton.className = "song";

    songButton.innerHTML = `
      <img src="${song.albumArt}" alt="${song.title}">
      <div class="song-info">
        <h2>${song.title}</h2>
        <p>${song.artist}</p>
      </div>
    `;

    songButton.addEventListener("click", function () {
      playingPlaylist = viewingPlaylist;
      playSong(index);
      showPage("player");
    });

    playlistBox.appendChild(songButton);
  });
}

// ===============================
// LYRICS DISPLAY
// ===============================

function displayLyrics(song) {
  const lyricsElement = $("lyrics");

  if (!lyricsElement) return;

  if (song.lyrics && song.lyrics.trim() !== "") {
    lyricsElement.textContent = song.lyrics;
  } else {
    lyricsElement.textContent = "No lyrics available.";
  }
}

// ===============================
// PLAYER FUNCTIONS
// ===============================

function playSong(index) {
  currentSongIndex = index;

  const song = getCurrentSong();
  const audio = $("audio");

  if (!song) {
    showNoSongSelected();
    return;
  }

  audio.src = song.url;
  audio.currentTime = 0;

  audio.play().catch(function () {
    console.log("Audio play blocked until user interaction.");
  });

  updatePlayerDisplay(song, true);
  saveState();
  updateMiniPlayer();
}

function playAllSong(index) {
  playingPlaylist = "all";
  currentSongIndex = index;
  playSong(currentSongIndex);
}

function togglePlay() {
  const audio = $("audio");

  if (currentSongIndex === null) {
    playAllSong(0);
    return;
  }

  if (audio.paused) {
    audio.play().catch(function () {
      console.log("Audio play blocked.");
    });

    $("playBtn").textContent = "⏸";
    $("miniPlayBtn").textContent = "⏸";
  } else {
    audio.pause();

    $("playBtn").textContent = "▶";
    $("miniPlayBtn").textContent = "▶";
  }

  saveState();
  updateMiniPlayer();
}

function previousSong() {
  const list = getActiveList();

  if (currentSongIndex === null) {
    playAllSong(0);
    return;
  }

  currentSongIndex--;

  if (currentSongIndex < 0) {
    currentSongIndex = list.length - 1;
  }

  playSong(currentSongIndex);
}

function nextSong() {
  const list = getActiveList();

  if (currentSongIndex === null) {
    playAllSong(0);
    return;
  }

  if (shuffleEnabled) {
    currentSongIndex = getRandomSongIndex();
  } else {
    currentSongIndex++;

    if (currentSongIndex >= list.length) {
      currentSongIndex = 0;
    }
  }

  playSong(currentSongIndex);
}

function stopSong() {
  const audio = $("audio");

  audio.pause();
  audio.currentTime = 0;
  audio.removeAttribute("src");
  audio.load();

  currentSongIndex = null;

  localStorage.removeItem("playingPlaylist");
  localStorage.removeItem("viewingPlaylist");
  localStorage.removeItem("selectedSong");
  localStorage.removeItem("currentTime");
  localStorage.removeItem("isPlaying");

  showNoSongSelected();
  updateMiniPlayer();
}

function updatePlayerDisplay(song, playing) {
  $("albumArt").src = song.albumArt;
  $("albumArt").alt = song.title;
  $("albumArt").style.display = "block";

  $("title").textContent = song.title;
  $("artist").textContent = song.artist;

  // Display lyrics for the selected song
  displayLyrics(song);

  $("playBtn").textContent = playing ? "⏸" : "▶";
  $("miniPlayBtn").textContent = playing ? "⏸" : "▶";
}

function showNoSongSelected() {
  $("albumArt").style.display = "none";
  $("title").textContent = "No song selected";
  $("artist").textContent = "Select a song to start listening";

  // Display default lyrics message
  $("lyrics").textContent = "No lyrics available.";

  $("currentTime").textContent = "0:00";
  $("duration").textContent = "0:00";
  $("progress").value = 0;

  $("playBtn").textContent = "▶";
  $("miniPlayBtn").textContent = "▶";
}

// ===============================
// SHUFFLE AND REPEAT
// ===============================

function toggleShuffle() {
  shuffleEnabled = !shuffleEnabled;
  $("shuffleBtn").style.opacity = shuffleEnabled ? "1" : "0.4";
}

function cycleRepeat() {
  const repeatBtn = $("repeatBtn");

  if (repeatMode === "off") {
    repeatMode = "one";
    repeatBtn.textContent = "🔂";
    repeatBtn.style.opacity = "1";
  } else if (repeatMode === "one") {
    repeatMode = "all";
    repeatBtn.textContent = "🔁";
    repeatBtn.style.opacity = "1";
  } else {
    repeatMode = "off";
    repeatBtn.textContent = "🔁";
    repeatBtn.style.opacity = "0.4";
  }
}

// ===============================
// MINI PLAYER
// ===============================

function updateMiniPlayer() {
  const song = getCurrentSong();

  if (!song) {
    $("miniPlayer").style.display = "none";
    return;
  }

  const audio = $("audio");

  $("miniTitle").textContent = `🎵 ${song.title}`;
  $("miniArtist").textContent = song.artist;
  $("miniPlayBtn").textContent = audio.paused ? "▶" : "⏸";

  if (
    $("menuPage").classList.contains("active") ||
    $("playlistPage").classList.contains("active")
  ) {
    $("miniPlayer").style.display = "flex";
  } else {
    $("miniPlayer").style.display = "none";
  }
}

// ===============================
// TIME AND PROGRESS
// ===============================

function updateTimeDisplay() {
  const audio = $("audio");
  const progress = $("progress");

  progress.max = audio.duration || 0;
  progress.value = audio.currentTime || 0;

  $("currentTime").textContent = formatTime(audio.currentTime);
  $("duration").textContent = formatTime(audio.duration);
}

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) {
    return "00:00";
  }

  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

function getRandomSongIndex() {
  const list = getActiveList();

  if (list.length <= 1) {
    return currentSongIndex;
  }

  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * list.length);
  } while (randomIndex === currentSongIndex);

  return randomIndex;
}

// ===============================
// SAVE AND RESTORE
// ===============================

function saveState() {
  if (currentSongIndex === null) return;

  const audio = $("audio");

  localStorage.setItem("playingPlaylist", playingPlaylist);
  localStorage.setItem("viewingPlaylist", viewingPlaylist);
  localStorage.setItem("selectedSong", currentSongIndex);
  localStorage.setItem("currentTime", audio.currentTime || 0);
  localStorage.setItem("isPlaying", audio.paused ? "false" : "true");
}

function restoreState() {
  const savedPlayingPlaylist = localStorage.getItem("playingPlaylist");
  const savedViewingPlaylist = localStorage.getItem("viewingPlaylist");
  const savedSong = localStorage.getItem("selectedSong");

  if (savedPlayingPlaylist === null || savedSong === null) {
    showNoSongSelected();
    return;
  }

  playingPlaylist = savedPlayingPlaylist;
  viewingPlaylist = savedViewingPlaylist || "prayer";
  currentSongIndex = Number(savedSong);

  const song = getCurrentSong();

  if (!song) {
    showNoSongSelected();
    return;
  }

  $("audio").src = song.url;
  updatePlayerDisplay(song, false);

  $("audio").addEventListener(
    "loadedmetadata",
    function () {
      const savedTime = Number(localStorage.getItem("currentTime")) || 0;

      if (savedTime < $("audio").duration) {
        $("audio").currentTime = savedTime;
      }

      updateTimeDisplay();
    },
    { once: true }
  );
}

// ===============================
// BUTTON EVENTS
// ===============================

function attachEvents() {
  $("playlistButton").addEventListener("click", function () {
    showPage("playlist");
  });

  $("nowPlayingButton").addEventListener("click", function () {
    showPage("player");
  });

  $("backMenuBtn").addEventListener("click", function () {
    showPage("menu");
  });

  $("backPlaylistBtn").addEventListener("click", backToPlaylists);

  $("backToPlaylistBtn").addEventListener("click", function () {
    showPage("playlist");
  });

  document.querySelectorAll(".playlist-card").forEach(function (card) {
    card.addEventListener("click", function () {
      openPlaylist(card.dataset.playlist);
    });
  });

  $("prevBtn").addEventListener("click", previousSong);
  $("playBtn").addEventListener("click", togglePlay);
  $("nextBtn").addEventListener("click", nextSong);
  $("shuffleBtn").addEventListener("click", toggleShuffle);
  $("repeatBtn").addEventListener("click", cycleRepeat);
  $("stopBtn").addEventListener("click", stopSong);

  $("miniPlayBtn").addEventListener("click", togglePlay);
  $("miniNowPlayingBtn").addEventListener("click", function () {
    showPage("player");
  });

  $("audio").addEventListener("timeupdate", function () {
    updateTimeDisplay();
    saveState();
  });

  $("audio").addEventListener("loadedmetadata", updateTimeDisplay);

  $("audio").addEventListener("ended", function () {
    if (currentSongIndex === null) return;

    if (repeatMode === "one") {
      playSong(currentSongIndex);
    } else if (shuffleEnabled) {
      playSong(getRandomSongIndex());
    } else if (repeatMode === "all") {
      nextSong();
    } else {
      stopSong();
    }
  });

  $("progress").addEventListener("input", function () {
    if (currentSongIndex !== null) {
      $("audio").currentTime = $("progress").value;
    }
  });
}

// ===============================
// START APP
// ===============================

document.addEventListener("DOMContentLoaded", function () {
  attachEvents();

  $("shuffleBtn").style.opacity = "0.4";
  $("repeatBtn").style.opacity = "0.4";

  restoreState();
  showPage("menu");
});
