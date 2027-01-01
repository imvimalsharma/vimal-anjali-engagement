(function () {
  "use strict";

  const cfg = window.INVITE_CONFIG || {};
  const i18n = window.INVITE_TRANSLATIONS || {};
  const LANG_KEY = "va_invite_lang";
  let currentLang = "en";
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang && i18n[savedLang]) currentLang = savedLang;
  } catch {}

  function t(key) {
    return (i18n[currentLang] && i18n[currentLang][key]) || (i18n.en && i18n.en[key]) || cfg[key] || "";
  }

  function applyLanguage(lang) {
    if (!i18n[lang]) return;
    currentLang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {}
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key);
      if (val) el.innerHTML = val;
    });

    setSoundUi(musicPlaying);
    renderSchedule();
  }

  // ------------------------------------------------------------------------
  // 1. Hydrate Text & Links from INVITE_CONFIG
  // ------------------------------------------------------------------------
  function bindConfigValues() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (cfg[key]) {
        el.textContent = cfg[key];
      }
    });

    const photoEl = document.getElementById("couple-photo-img");
    const lightboxImg = document.getElementById("lightbox-img");
    if (cfg.couplePhoto) {
      if (photoEl) photoEl.src = cfg.couplePhoto;
      if (lightboxImg) lightboxImg.src = cfg.couplePhoto;
    }
    if (cfg.couplePhotoAlt) {
      if (photoEl) photoEl.alt = cfg.couplePhotoAlt;
      if (lightboxImg) lightboxImg.alt = cfg.couplePhotoAlt;
    }

    const mapsLink = document.getElementById("maps-link");
    if (mapsLink && cfg.mapsUrl) {
      mapsLink.href = cfg.mapsUrl;
    }

    const gcalLink = document.getElementById("gcal-link");
    if (gcalLink) {
      gcalLink.href = buildGoogleCalendarUrl();
    }
  }

  function toUtcCalendarStamp(isoStr) {
    const d = new Date(isoStr);
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function buildGoogleCalendarUrl() {
    const title = `${cfg.partnerOne} & ${cfg.partnerTwo} — ${cfg.eventTitle}`;
    const start = toUtcCalendarStamp(cfg.isoStart);
    const end = toUtcCalendarStamp(cfg.isoEnd);
    const details = `${cfg.hostsLine} invite you to their ${cfg.eventTitle}.\nTimings: ${cfg.timeRangeDisplay} (Lunch at 1:00 PM).\nGoogle Maps: ${cfg.mapsUrl}`;
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: `${start}/${end}`,
      details,
      location: cfg.venueAddress
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  // ------------------------------------------------------------------------
  // 2. Toast Helper
  // ------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // ------------------------------------------------------------------------
  // 3. Celebration Particle Canvas (Gold Dust & Petals)
  // ------------------------------------------------------------------------
  const canvas = document.getElementById("celebration-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let animRunning = false;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function launchConfettiBurst(count = 48) {
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    resizeCanvas();
    const colors = ["#D4AF37", "#E7CF93", "#8E283F", "#F6E8C6", "#C69A3F"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * 0.38,
        vx: (Math.random() - 0.5) * 7,
        vy: -Math.random() * 8 - 2,
        size: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16
      });
    }
    if (!animRunning) {
      animRunning = true;
      requestAnimationFrame(tickParticles);
    }
  }

  function tickParticles() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.alpha > 0.02 && p.y < canvas.height + 24);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.alpha -= 0.011;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      ctx.restore();
    }
    if (particles.length > 0) {
      requestAnimationFrame(tickParticles);
    } else {
      animRunning = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // ------------------------------------------------------------------------
  // 4. YouTube Background Song + Web Audio Chime Fallback
  // ------------------------------------------------------------------------
  let audioCtx = null;
  let musicPlaying = false;
  let melodyTimer = null;
  let ytPlayer = null;
  let ytReady = false;
  let pendingPlay = true;

  function setSoundUi(isOn) {
    const btn = document.getElementById("sound-toggle-btn");
    const label = document.getElementById("sound-label");
    if (btn) btn.setAttribute("aria-pressed", String(isOn));
    if (label) label.textContent = isOn ? t("musicOn") : t("musicOff");
  }

  function createYouTubePlayer() {
    if (ytPlayer || !cfg.youtubeVideoId || !window.YT || !window.YT.Player) return;
    ytPlayer = new window.YT.Player("yt-music-player", {
      height: "1",
      width: "1",
      videoId: cfg.youtubeVideoId,
      playerVars: {
        autoplay: 1,
        controls: 0,
        loop: 1,
        playlist: cfg.youtubeVideoId,
        playsinline: 1,
        rel: 0
      },
      events: {
        onReady: () => {
          ytReady = true;
          startYouTubeMusic(false);
        },
        onStateChange: (e) => {
          if (e.data === window.YT.PlayerState.PLAYING) {
            musicPlaying = true;
            setSoundUi(true);
          } else if (e.data === window.YT.PlayerState.PAUSED) {
            musicPlaying = false;
            setSoundUi(false);
          }
        }
      }
    });
  }

  window.onYouTubeIframeAPIReady = createYouTubePlayer;

  // Unmute & play on the very first user tap anywhere if browser blocked autoplay
  function unlockMusicOnFirstGesture() {
    if (pendingPlay && ytReady && ytPlayer) {
      startYouTubeMusic(false);
    }
  }
  document.addEventListener("pointerdown", unlockMusicOnFirstGesture, { once: true, passive: true });

  function startYouTubeMusic(showNotice = true) {
    if (cfg.youtubeVideoId && ytReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
      try {
        ytPlayer.unMute();
        ytPlayer.setVolume(70);
        ytPlayer.playVideo();
        musicPlaying = true;
        setSoundUi(true);
        if (showNotice) showToast("Playing engagement song");
        return true;
      } catch {
        return false;
      }
    }
    if (cfg.youtubeVideoId) {
      pendingPlay = true;
    }
    return false;
  }

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playNote(freq, duration = 1.4, volume = 0.035) {
    const ctxAudio = ensureAudioCtx();
    if (!ctxAudio) return;
    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function playUnlockChime() {
    const notes = [261.63, 329.63, 392.0, 523.25];
    notes.forEach((n, idx) => {
      setTimeout(() => playNote(n, 1.3, 0.03), idx * 110);
    });
  }

  function toggleAmbientMusic() {
    if (ytReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
      if (musicPlaying) {
        ytPlayer.pauseVideo();
        musicPlaying = false;
        setSoundUi(false);
        showToast("Music paused");
      } else {
        startYouTubeMusic(true);
      }
      return;
    }

    if (musicPlaying) {
      musicPlaying = false;
      clearInterval(melodyTimer);
      setSoundUi(false);
      showToast("Music paused");
      return;
    }

    if (cfg.youtubeVideoId) {
      createYouTubePlayer();
      pendingPlay = true;
    }

    ensureAudioCtx();
    musicPlaying = true;
    setSoundUi(true);
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let step = 0;
    playNote(scale[0], 1.8, 0.028);
    melodyTimer = setInterval(() => {
      if (!musicPlaying || (ytReady && ytPlayer)) return;
      const freq = scale[(step * 2 + (step % 3)) % scale.length];
      playNote(freq, 2.0, 0.025);
      step++;
    }, 1150);
    showToast(cfg.youtubeVideoId ? "Starting music..." : "Playing soft celebratory chimes");
  }

  // ------------------------------------------------------------------------
  // 5. Language Gate (Step 1) & Outer Card Cover Gate (Step 2)
  // ------------------------------------------------------------------------
  function initLanguageGate() {
    const langGate = document.getElementById("lang-gate");
    const choiceBtns = document.querySelectorAll(".cover-choice-btn");
    if (!langGate || !choiceBtns.length) return;

    document.body.classList.add("cover-locked");

    choiceBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang) applyLanguage(lang);
        if (!startYouTubeMusic(false)) {
          playUnlockChime();
        }
        langGate.classList.add("is-opening");
        setTimeout(() => {
          langGate.hidden = true;
        }, 600);
      });
    });
  }

  function initCoverGate() {
    const gate = document.getElementById("cover-gate");
    const openBtn = document.getElementById("open-invite-btn");
    if (!gate || !openBtn) return;

    document.body.classList.add("cover-locked");

    openBtn.addEventListener("click", () => {
      gate.classList.add("is-opening");
      document.body.classList.remove("cover-locked");
      if (!musicPlaying) {
        if (!startYouTubeMusic(false)) {
          playUnlockChime();
        }
      } else {
        playUnlockChime();
      }
      launchConfettiBurst(55);
      setTimeout(() => {
        gate.hidden = true;
      }, 700);
    });
  }

  // ------------------------------------------------------------------------
  // 6. Countdown Timer
  // ------------------------------------------------------------------------
  function initCountdown() {
    const targetMs = new Date(cfg.isoStart).getTime();
    const endMs = new Date(cfg.isoEnd).getTime();
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-mins");
    const secsEl = document.getElementById("cd-secs");
    const headingEl = document.getElementById("countdown-heading");

    function update() {
      const now = Date.now();
      if (now >= targetMs && now <= endMs) {
        if (headingEl) headingEl.textContent = "The Celebration Is Today!";
        [daysEl, hoursEl, minsEl, secsEl].forEach((el) => el && (el.textContent = "00"));
        return;
      }
      if (now > endMs) {
        if (headingEl) headingEl.textContent = "Happily Engaged Forever";
        [daysEl, hoursEl, minsEl, secsEl].forEach((el) => el && (el.textContent = "00"));
        return;
      }
      const diff = targetMs - now;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
      if (minsEl) minsEl.textContent = String(mins).padStart(2, "0");
      if (secsEl) secsEl.textContent = String(secs).padStart(2, "0");
    }

    update();
    setInterval(update, 1000);
  }

  // ------------------------------------------------------------------------
  // 7. Render Schedule
  // ------------------------------------------------------------------------
  function renderSchedule() {
    const container = document.getElementById("timeline-list");
    const items = t("schedule");
    if (!container || !Array.isArray(items)) return;

    container.innerHTML = items
      .map(
        (item) => `
      <article class="timeline-item ${item.highlight ? "is-highlight" : ""}">
        <div class="timeline-top">
          <span class="timeline-time">${escapeHtml(item.time)}</span>
          <span class="timeline-badge">${escapeHtml(item.badge)}</span>
        </div>
        <h4 class="timeline-title">${escapeHtml(item.title)}</h4>
        <p class="timeline-detail">${escapeHtml(item.detail)}</p>
      </article>
    `
      )
      .join("");
  }

  // ------------------------------------------------------------------------
  // 8. Calendar (.ics) & Sharing Actions
  // ------------------------------------------------------------------------
  function downloadIcsFile() {
    const uid = `vimal-anjali-engagement-${Date.now()}@invite`;
    const dtStart = toUtcCalendarStamp(cfg.isoStart);
    const dtEnd = toUtcCalendarStamp(cfg.isoEnd);
    const dtStamp = toUtcCalendarStamp(new Date().toISOString());

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Vimal & Anjali//Engagement Invite//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${cfg.partnerOne} & ${cfg.partnerTwo} — ${cfg.eventTitle}`,
      `LOCATION:${cfg.venueAddress}`,
      `DESCRIPTION:${cfg.hostsLine} invite you to celebrate the Engagement Ceremony (${cfg.timeRangeDisplay}, Lunch at 1:00 PM). Maps: ${cfg.mapsUrl}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Vimal-Anjali-Engagement-31Jan2027.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Calendar invite (.ics) downloaded");
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      showToast(successMsg);
    } catch {
      showToast("Copy unavailable on this browser");
    }
  }

  async function shareInvite() {
    const shareData = {
      title: `${cfg.partnerOne} & ${cfg.partnerTwo} — ${cfg.eventTitle}`,
      text: `You're invited to ${cfg.partnerOne} & ${cfg.partnerTwo}'s Engagement on ${cfg.dateDisplay} (${cfg.timeRangeDisplay}) at ${cfg.venueAddress}!`,
      url: window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share unsupported for file://
      }
    }
    copyText(window.location.href, "Invite link copied to clipboard");
  }

  // ------------------------------------------------------------------------
  // 9. Couple Portrait Lightbox & Blessings Burst
  // ------------------------------------------------------------------------
  function initPortraitInteractions() {
    const openBtn = document.getElementById("portrait-open-btn");
    const sendLoveBtn = document.getElementById("send-love-btn");
    const lightbox = document.getElementById("photo-lightbox");
    const closeBtn = document.getElementById("lightbox-close-btn");

    if (openBtn && lightbox) {
      openBtn.addEventListener("click", () => {
        lightbox.hidden = false;
      });
    }

    function closeLightbox() {
      if (lightbox) lightbox.hidden = true;
    }

    closeBtn?.addEventListener("click", closeLightbox);
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox && !lightbox.hidden) {
        closeLightbox();
      }
    });

    sendLoveBtn?.addEventListener("click", () => {
      playUnlockChime();
      launchConfettiBurst(42);
      showToast(`Blessings sent to ${cfg.partnerOne} & ${cfg.partnerTwo}!`);
    });
  }

  // ------------------------------------------------------------------------
  // 10. Scroll Reveal & Bottom Nav Scroll-Spy
  // ------------------------------------------------------------------------
  function initScrollBehaviors() {
    const cards = document.querySelectorAll(".reveal-on-scroll");
    const navLinks = document.querySelectorAll(".nav-pill");

    if ("IntersectionObserver" in window) {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      cards.forEach((card) => revealObs.observe(card));

      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("data-nav") === id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px" }
      );
      document.querySelectorAll("section[id]").forEach((sec) => spyObs.observe(sec));
    } else {
      cards.forEach((card) => card.classList.add("is-visible"));
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ------------------------------------------------------------------------
  // Boot
  // ------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    bindConfigValues();
    applyLanguage(currentLang);
    initLanguageGate();
    initCoverGate();
    initCountdown();
    initPortraitInteractions();
    initScrollBehaviors();
    createYouTubePlayer();

    const toggleLang = () => applyLanguage(currentLang === "en" ? "hi" : "en");
    document.getElementById("lang-toggle-btn")?.addEventListener("click", toggleLang);

    document.getElementById("add-calendar-btn")?.addEventListener("click", downloadIcsFile);
    document.getElementById("copy-address-btn")?.addEventListener("click", () => {
      copyText(cfg.venueAddress, "Venue address copied");
    });
    document.getElementById("hashtag-btn")?.addEventListener("click", () => {
      copyText(cfg.hashtag, `Copied ${cfg.hashtag}`);
    });
    document.getElementById("sound-toggle-btn")?.addEventListener("click", toggleAmbientMusic);
    document.getElementById("share-btn")?.addEventListener("click", shareInvite);

    window.addEventListener("resize", resizeCanvas);
  });
})();
