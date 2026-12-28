const PHOTOS = [
  { file: "Self_Photo_Studio_1791625420144_color.png", section: "newyear", caption: "Starting 2027 with you ♡" },
  { file: "IMG_20260927_162849.jpg", section: "newyear", caption: "wachu thinkinnhuh" },

  { file: "IMG20250416210509.jpg", section: "monthsary", caption: "Yum muscles" },
  { file: "PICA_20260912_194759_0000~2.jpg", section: "monthsary", caption: "ANG CUTE, more of this pls" },

  { file: "Messenger_creation_0CD0E3CC-1FB7-4E6A-B3FB-EE2B74E7DDE3.jpeg", section: "patience", caption: "jawcircle & jawline" },
  { file: "Messenger_creation_2C7C567A-A7BC-40D1-A200-980704CA0DA8.jpeg", section: "patience", caption: "You look pogi as always lablab kooo" },

  { file: "Messenger_creation_2DE8D6DF-E6FB-4D02-B724-261B3F4F74DD~2.jpeg", section: "goofy", caption: "RAHHH SO HAWTTTT" },
  { file: "Messenger_creation_5DFCDAFC-8A11-498C-A256-91158A2DF807.jpeg", section: "goofy", caption: "Pogi pogi talaga" },
  { file: "Messenger_creation_06FFB171-84A2-4965-A7B3-D87C5E839834.jpeg", section: "goofy", caption: "This ur fave makeface saken huh" },
  { file: "Messenger_creation_8C205921-BCF6-48C7-9089-4AAF980D460A.jpeg", section: "goofy", caption: "sniff armpi-" },
  { file: "Messenger_creation_9ADF5574-295C-4C03-A83E-D4F7B96A521A.jpeg", section: "goofy", caption: "LICKABLEEE" },
  { file: "Messenger_creation_9CBD172C-B181-4A03-AC5A-36BAB06220DB.jpeg", section: "goofy", caption: "*MWAHHH*" },
  { file: "Messenger_creation_27AF767F-27B8-4612-9965-9E1CC8B8B686~2.jpeg", section: "goofy", caption: "Performative raw..." },
  { file: "Messenger_creation_37A9BA96-8F3C-4763-B04B-E504C05C5F8B.jpeg", section: "goofy", caption: "Nak tayo ka dyan" },
  { file: "Messenger_creation_61D64C8C-7129-4A9B-91A6-217734674F12.jpeg", section: "goofy", caption: "Nak tayo ka dyan pt2" },
  { file: "Messenger_creation_62BC6E0E-C885-4F42-845D-4C31B17E5579.jpeg", section: "goofy", caption: "condo..." },
  { file: "Messenger_creation_97A8C788-BF66-4287-9045-5A2054525335.png", section: "goofy", caption: "Never chabe influenced by bad ppl lablabb ahh" },
  { file: "Messenger_creation_97DA55C2-F93F-4104-A993-C6F144F15685.jpeg", section: "goofy", caption: "Ano kaya iniisip neto..." },
  { file: "Messenger_creation_233A6CB8-A211-43E7-8788-87D081EF167C.jpeg", section: "goofy", caption: "Iconbiceps...ic" },
  { file: "Messenger_creation_484CEB84-03CD-41FC-8625-84E118210ED9.jpeg", section: "goofy", caption: "hayyy goofy mode...." },
  { file: "Messenger_creation_29277148-8D5E-47D4-B0B4-87268C0F36EA.jpeg", section: "goofy", caption: "tenkyu always sa libre lablab, and dates!!" },
  { file: "Messenger_creation_34368665-B6BE-4A48-8DB1-CA3C93B01EFC.jpeg", section: "goofy", caption: "meoooww~" },
  { file: "Messenger_creation_A60A90BC-3352-499C-B03E-71AA1AB03E95.png", section: "goofy", caption: "pov ng phone mo evrryday" },
  { file: "Messenger_creation_AB117AE6-14DA-4431-9EA7-6752A1B4CE8F.png", section: "goofy", caption: "pasilip..." },
  { file: "Messenger_creation_BE04B8BA-4623-4811-8224-D41CCC081AB1.jpeg", section: "goofy", caption: "SO SO TALINO TLGA LABLAB KOO SMORT MWAH" },
  { file: "Messenger_creation_CADF103E-3FB5-4358-9B8C-60020DB7A79A.jpeg", section: "goofy", caption: "Best partner ever ♡!!!!" }
];

const cover = document.getElementById("cover");
const app = document.getElementById("notebook-app");
const backBtn = document.getElementById("back-to-cover");
const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");

const unlockForm = document.getElementById("unlock-form");
const passInput = document.getElementById("pass-input");
const passError = document.getElementById("pass-error");
const bgm = document.getElementById("bgm");
const musicToggle = document.getElementById("music-toggle");
const confettiCanvas = document.getElementById("confetti-canvas");
const ctx = confettiCanvas.getContext("2d");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeLightbox = document.getElementById("close-lightbox");

let isMusicPlaying = false;

unlockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const answer = passInput.value.trim().toLowerCase();

  if (answer === "27th") {
    passError.classList.add("hidden");
    passInput.value = "";
    cover.classList.add("hidden");
    app.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });

    launchConfetti();
    startMusic();
  } else {
    passError.textContent =
      answer === "27"
        ? "Almost! Don't forget the 'th' >//<"
        : "Wrong answer lablabb! Try again ♡";
    passError.classList.remove("hidden");
    passInput.classList.remove("shake");
    void passInput.offsetWidth;
    passInput.classList.add("shake");
    passInput.focus();
  }
});

backBtn.addEventListener("click", () => {
  app.classList.add("hidden");
  cover.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function startMusic() {
  if (!bgm.getAttribute("src")) return;
  bgm.volume = 0.45;
  bgm.play()
    .then(() => {
      isMusicPlaying = true;
      musicToggle.textContent = "🔊 Mute";
    })
    .catch(() => {
      isMusicPlaying = false;
      musicToggle.textContent = "🔇 Play";
    });
}

musicToggle.addEventListener("click", () => {
  if (isMusicPlaying) {
    bgm.pause();
    isMusicPlaying = false;
    musicToggle.textContent = "🔇 Play";
  } else {
    startMusic();
  }
});

function launchConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const colors = ["#FADDEF", "#85B4D9", "#B6E0ED", "#FFFFFF", "#F4B6D2"];
  const particles = Array.from({ length: 110 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 7;
    return {
      x: confettiCanvas.width / 2,
      y: confettiCanvas.height * 0.42,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 12,
      alpha: 1
    };
  });

  function frame() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    let alive = false;

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.rotation += p.vRot;
      p.alpha -= 0.011;

      if (p.alpha > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    });

    if (alive) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  requestAnimationFrame(frame);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    tabs.forEach((t) => t.classList.remove("active"));
    pages.forEach((p) => p.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(`tab-${target}`).classList.add("active");
  });
});

function renderGalleries() {
  document.querySelectorAll("[data-section]").forEach((container) => {
    const sectionName = container.dataset.section;
    const items = PHOTOS.filter((p) => p.section === sectionName);

    items.forEach((item) => {
      const card = document.createElement("figure");
      card.className = "polaroid";
      const imgPath = encodeURI(`images/${item.file}`);
      card.innerHTML = `
        <img src="${imgPath}" alt="${item.caption}" loading="lazy" />
        <figcaption class="caption">${item.caption}</figcaption>
      `;
      card.addEventListener("click", () => openLightbox(imgPath, item.caption));
      container.appendChild(card);
    });
  });
}

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightbox.classList.remove("hidden");
}

closeLightbox.addEventListener("click", () => lightbox.classList.add("hidden"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.add("hidden");
});

renderGalleries();