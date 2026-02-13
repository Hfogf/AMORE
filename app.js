const CONFIG = {
  fromName: "AMORE",
  defaultCrush: "JADE",
  yesRedirect: "yes.html",
  photos: [
    { src: "WhatsApp%20Image%202026-02-11%20at%205.26.50%20PM.jpeg", cap: "Un moment magique 💫" },
    { src: "WhatsApp%20Image%202026-02-11%20at%205.26.53%20PM.jpeg", cap: "Toi et moi 💕" },
    { src: "photo.jpeg", cap: "Pour l'éternité ✨" },
    { src: "WhatsApp%20Image%202026-02-11%20at%205.27.05%20PM.jpeg", cap: "Notre histoire ❤️" },
    { src: "WhatsApp%20Image%202026-02-11%20at%205.27.08%20PM.jpeg", cap: "À jamais ensemble 🌹" },
    { src: "WhatsApp%20Image%202026-02-11%20at%205.27.10%20PM.jpeg", cap: "Mon amour éternel 💝" },
  ],
  letter: (name) => `Salut ${name},

Depuis que je t’ai dans ma vie, j’aime mieux les petits détails:
un regard, une présence, une conversation, un silence confortable.
Je me rends compte que ce n’est pas “un jour” que je veux réussir…
c’est toi, au quotidien, que je veux chérir.

Alors aujourd’hui, je te demande simplement:
est-ce que tu veux être ma Valentine ? ❤️

Signé,
${CONFIG?.fromName ?? "Moi"}`
};

/* =========================
   UTILS
========================= */
const $ = (s) => document.querySelector(s);

function getName(){
  return localStorage.getItem("valentine_name") || CONFIG.defaultCrush;
}
function setName(v){
  localStorage.setItem("valentine_name", v.trim() || CONFIG.defaultCrush);
}
function safeText(el, text){
  if (el) el.textContent = text;
}
function go(url){ window.location.href = url; }

/* =========================
   PAGE INIT
========================= */
document.addEventListener("DOMContentLoaded", () => {
  // Bind name field if exists (index.html)
  const nameInput = $("#nameInput");
  const namePreview = $("#namePreview");
  const startBtn = $("#startBtn");

  if (nameInput){
    nameInput.value = getName();
    nameInput.addEventListener("input", () => {
      setName(nameInput.value);
      if (namePreview) namePreview.textContent = getName();
    });
    if (namePreview) namePreview.textContent = getName();
  }

  if (startBtn){
    startBtn.addEventListener("click", () => {
      const inputValue = nameInput?.value?.trim() || "";
      
      if (inputValue.toLowerCase() === "manmie") {
        setName(inputValue);
        go("question.html");
      } else {
        // Message d'erreur
        alert("❌ Oh non... Ce n'est pas le bon nom. Réessaie encore Manmie...");
        nameInput.value = "";
        nameInput.focus();
      }
    });
  }

  // Question page hooks
  initQuestionPage();

  // Yes page
  initYesPage();

  // Memories page
  initMemories();

  // Date page
  initDatePage();
});

/* =========================
   QUESTION PAGE (NO bouge)
========================= */
function initQuestionPage(){
  const qName = $("#qName");
  if (qName) qName.textContent = getName();

  const yesBtn = $("#yesBtn");
  const noBtn = $("#noBtn");
  const noZone = $("#noZone");
  const hint = $("#hint");

  if (!yesBtn || !noBtn || !noZone) return;

  let moves = 0;
  let movable = false;

  function clamp(n,min,max){ return Math.max(min, Math.min(max, n)); }

  function moveNo(){
    if (!movable){
      movable = true;
      noBtn.classList.add("movable");
    }

    const zoneRect = noZone.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const maxX = zoneRect.width - btnRect.width;
    const maxY = zoneRect.height - btnRect.height;

    const x = Math.random() * clamp(maxX, 0, 9999);
    const y = Math.random() * clamp(maxY, 0, 9999);

    noBtn.style.left = `${x}px`;
    noBtn.style.top  = `${y}px`;

    moves++;

    // Messages réalistes (pas farfelus)
    if (hint){
      // Messages optionnels
    }
  }

  noBtn.addEventListener("click", (e) => { e.preventDefault(); moveNo(); });

  // Desktop hover (optionnel, propre)
  noBtn.addEventListener("mouseenter", () => {
    if (window.matchMedia("(hover:hover)").matches) moveNo();
  });

  yesBtn.addEventListener("click", () => {
    localStorage.setItem("valentine_yes", "true");
    go(CONFIG.yesRedirect);
  });

  // Bouton retour
  const backToIndex = $("#backToIndex");
  if (backToIndex){
    backToIndex.addEventListener("click", () => go("index.html"));
  }
}

/* =========================
   YES PAGE (lettre + hearts)
========================= */
function initYesPage(){
  const yesName = $("#yesName");
  const letterBox = $("#letterBox");
  const nextMem = $("#nextMem");
  const nextDate = $("#nextDate");
  const modal = $("#modal");
  const modalClose = $("#modalClose");
  const playBtn = $("#playBtn");
  const playModal = $("#playModal");
  const playModalClose = $("#playModalClose");
  const backToQuestion = $("#backToQuestion");
  const bgm = $("#bgm");

  if (yesName) yesName.textContent = getName();

  if (letterBox){
    letterBox.textContent = CONFIG.letter(getName());
  }

  if (nextMem) nextMem.addEventListener("click", () => go("memories.html"));
  if (nextDate) nextDate.addEventListener("click", () => go("date.html"));

  // Petite modal “merci” au chargement si oui
  if (modal){
    const didYes = localStorage.getItem("valentine_yes") === "true";
    if (didYes){
      modal.classList.add("show");
      modal.setAttribute("aria-hidden","false");
      burstHearts(60);
      setTimeout(()=>{ /* laisser respirer */ }, 250);
    }
  }
  if (modalClose){
    modalClose.addEventListener("click", () => {
      modal?.classList.remove("show");
      modal?.setAttribute("aria-hidden","true");
    });
  }
  if (modal){
    modal.addEventListener("click", (e) => {
      if (e.target === modal){
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden","true");
      }
    });
  }

  // Audio optionnel
  if (playBtn){
    playBtn.addEventListener("click", () => {
      if (playModal){
        playModal.classList.add("show");
        playModal.setAttribute("aria-hidden","false");
        burstHearts(40);
      }
    });
  }

  // Fermeture modal Play
  if (playModalClose){
    playModalClose.addEventListener("click", () => {
      playModal?.classList.remove("show");
      playModal?.setAttribute("aria-hidden","true");
    });
  }
  if (playModal){
    playModal.addEventListener("click", (e) => {
      if (e.target === playModal){
        playModal.classList.remove("show");
        playModal.setAttribute("aria-hidden","true");
      }
    });
  }

  // Bouton retour
  if (backToQuestion){
    backToQuestion.addEventListener("click", () => go("question.html"));
  }
}

/* =========================
   MEMORIES PAGE
========================= */
function initMemories(){
  const memName = $("#memName");
  const grid = $("#photoGrid");
  const next = $("#toDate");
  const backToLetter = $("#backToLetter");

  if (memName) memName.textContent = getName();

  if (grid){
    grid.innerHTML = CONFIG.photos.map(p => `
      <div class="photo">
        <img src="${p.src}" alt="Souvenir" />
        <div class="cap">${p.cap}</div>
      </div>
    `).join("");

    // Lightbox functionality
    const lightbox = $("#lightbox");
    const lightboxImage = $("#lightboxImage");
    const lightboxClose = $("#lightboxClose");

    grid.querySelectorAll(".photo img").forEach(img => {
      img.addEventListener("click", () => {
        lightboxImage.src = img.src;
        lightbox.classList.add("show");
      });
    });

    if (lightboxClose){
      lightboxClose.addEventListener("click", () => {
        lightbox.classList.remove("show");
      });
    }

    if (lightbox){
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox){
          lightbox.classList.remove("show");
        }
      });
    }
  }

  if (next) next.addEventListener("click", () => go("date.html"));
  if (backToLetter) backToLetter.addEventListener("click", () => go("yes.html"));
}

/* =========================
   DATE PAGE (invitation + coupon)
========================= */
function initDatePage(){
  const dateName = $("#dateName");
  const copyBtn = $("#copyBtn");
  const couponText = $("#couponText");

  if (!dateName && !copyBtn && !couponText) return;

  if (dateName) dateName.textContent = getName();

  const message = `💘 Invitation Valentine 💘
Pour: ${getName()}
De: ${CONFIG.fromName}

A l'occasion  de cette saint-valentin,
Je veux t’inviter chez moi à un moment simple et vrai:
- un temps pour nous
- une discussion sans stress
- et un souvenir à créer

Dis-moi juste: "Oui, on le fait." ❤️`;

  if (couponText) couponText.textContent = message;

  if (copyBtn){
    copyBtn.addEventListener("click", async () => {
      try{
        await navigator.clipboard.writeText(message);
        copyBtn.textContent = "✅ Copié";
        setTimeout(()=> copyBtn.textContent = "📋 Copier le message", 1200);
      }catch(_){
        alert(message);
      }
    });
  }

  const backBtn = $("#backBtn");
  if (backBtn){
    backBtn.addEventListener("click", () => go("memories.html"));
  }
}

/* =========================
   HEART CONFETTIS (Canvas)
========================= */
let canvas, ctx, animId = null;
const hearts = [];

function setupCanvas(){
  canvas = document.createElement("canvas");
  canvas.className = "hearts";
  document.body.appendChild(canvas);
  ctx = canvas.getContext("2d");
  resize();
  window.addEventListener("resize", resize);
}
function resize(){
  if (!canvas) return;
  const dpr = devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
function rand(min,max){ return Math.random()*(max-min)+min; }

function heartPath(x,y,s){
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - s, y - s, x - 2*s, y + s/2, x, y + 2*s);
  ctx.bezierCurveTo(x + 2*s, y + s/2, x + s, y - s, x, y);
  ctx.closePath();
}

function burstHearts(count=50){
  if (!canvas) setupCanvas();
  const cx = innerWidth/2, cy = innerHeight/2;

  for (let i=0; i<count; i++){
    hearts.push({
      x: cx + rand(-50,50),
      y: cy + rand(-30,30),
      vx: rand(-3.2, 3.2),
      vy: rand(-6.8, -2.2),
      g: rand(0.09, 0.18),
      rot: rand(0, Math.PI*2),
      r: rand(-0.12, 0.12),
      s: rand(7, 14),
      life: rand(55, 95),
      pick: Math.random()
    });
  }
  if (!animId) animate();
}

function animate(){
  animId = requestAnimationFrame(animate);
  ctx.clearRect(0,0,innerWidth, innerHeight);

  for (let i=hearts.length-1; i>=0; i--){
    const p = hearts[i];
    p.vy += p.g;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.r;
    p.life -= 1;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);

    let fill = "rgba(244,114,182,.9)";
    if (p.pick < 0.33) fill = "rgba(167,139,250,.9)";
    else if (p.pick < 0.66) fill = "rgba(34,211,238,.9)";
    ctx.fillStyle = fill;

    heartPath(0,0,p.s);
    ctx.fill();
    ctx.restore();

    if (p.life <= 0 || p.y > innerHeight + 40) hearts.splice(i,1);
  }

  if (hearts.length === 0){
    cancelAnimationFrame(animId);
    animId = null;
    ctx.clearRect(0,0,innerWidth, innerHeight);
  }
}
