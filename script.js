const mainMenu = document.querySelector(".mainmenu");
const playBtn = document.querySelector(".play");
const optionsBtn = document.querySelector(".options");
const exitBtn = document.querySelector(".exit");
const dots = document.querySelectorAll(".dots");
const restartBtn = document.querySelector(".end");
var health = 100

playBtn.addEventListener("click", () => {
  mainMenu.style.display = "none";
});


optionsBtn.addEventListener("click", () => {
  alert("Options menu coming soon!");
});


exitBtn.addEventListener("click", () => {
  alert("Thanks for playing!");
  window.close()
});

playBtn.addEventListener("click", () => {
  mainMenu.style.display = "none";
  document.body.classList.add("playing");
});
const menuMusic = document.getElementById("menu-music");
menuMusic.volume = 0.4;

function startMenuMusic() {
  if (!mainMenu.classList.contains("hidden")) {
    menuMusic.play().catch(() => {});
  }
}


startMenuMusic();
window.addEventListener("pointerdown", startMenuMusic, { once: true });
window.addEventListener("keydown", startMenuMusic, { once: true });


playBtn.addEventListener("click", () => {
  mainMenu.classList.add("hidden");
  document.body.classList.add("playing");
  menuMusic.pause();
  menuMusic.currentTime = 0;
});

const player = document.querySelector(".player");
const keys = new Set();
let x = innerWidth / 2, y = innerHeight / 2, angle = 0;
let holding = false, holdX = x, holdY = y;

onkeydown = (e) => {
  if (["KeyW", "KeyA", "KeyS", "KeyD"].includes(e.code)) {
    e.preventDefault();
    keys.add(e.code);
  }
};
onkeyup = (e) => keys.delete(e.code);
window.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  holding = true;
  holdX = e.clientX;
  holdY = e.clientY;
});

window.addEventListener("pointermove", (e) => {
  if (!holding) return;
  holdX = e.clientX;
  holdY = e.clientY;
});

window.addEventListener("pointerup", () => {
  holding = false;
});

window.addEventListener("pointercancel", () => {
  holding = false;
});
 
onpointermove = (e) => {
  if (holding) {
    holdX = e.clientX;
    holdY = e.clientY;
  }
};
onpointerup = onpointercancel = () => {
  holding = false;
};
onblur = () => {
  keys.clear();
  holding = false;
};
document.onvisibilitychange = () => {
  if (document.hidden) {
    keys.clear();
    holding = false;
  }
};

(function loop() {
  if (document.body.classList.contains("playing")) {
    let dx = keys.has("KeyD") - keys.has("KeyA");
    let dy = keys.has("KeyS") - keys.has("KeyW");
    if (!dx && !dy && holding) {
      const tx = holdX - x;
      const ty = holdY - y;
      if (Math.hypot(tx, ty) > 5) {
        dx = tx;
        dy = ty;
      }
    }
    if (dx || dy) {
      const len = Math.hypot(dx, dy);
      x = Math.min(innerWidth - 32, Math.max(32, x + (dx / len) * 5));
      y = Math.min(innerHeight - 32, Math.max(32, y + (dy / len) * 5));
      angle = Math.atan2(dy, dx);
    }
  }
  player.style.transform = `translate(${x - 32}px, ${y - 32}px) rotate(${angle}rad)`;
  requestAnimationFrame(loop);
})();


const square = document.querySelector(".square");
const healthEl = document.getElementById("health-val");
const timeEl = document.getElementById("time-val");
let sx = 100, sy = 100, sAngle = 0, startX = sx, startY = sy, targetX = sx, targetY = sy, timer = 0, last = performance.now();
let hitCooldown = 0, elapsed = 0, time = 0;

function isTouching() {
  const half = 32;
  const closestX = Math.max(sx - half, Math.min(x, sx + half));
  const closestY = Math.max(sy - half, Math.min(y, sy + half));
  return Math.hypot(x - closestX, y - closestY) <= half;
}

(function squareLoop(now) {
  const dt = now - last;
  last = now;
  if (document.body.classList.contains("playing")) {
    elapsed += dt;
    time = Math.round(elapsed / 1000);
    timer += dt;
    if (timer >= 3000) {
      timer = 0;
      startX = sx;
      startY = sy;
      targetX = x;
      targetY = y;
      sAngle = Math.atan2(targetY - startY, targetX - startX);
    }
    const t = Math.min(1, timer / 2000);
    sx = startX + (targetX - startX) * t;
    sy = startY + (targetY - startY) * t;

    hitCooldown = Math.max(0, hitCooldown - dt);
    if (isTouching() && hitCooldown === 0) {
      health = Math.max(0, health - 3);
      hitCooldown = 500;
      if (health === 0) {
        healthEl.textContent = health;
        alert(`Game Over! Time: ${time}s`);
        location.reload();
        return;
      }
    }
    healthEl.textContent = health;
    timeEl.textContent = `${time}s`;
  }
  square.style.transform = `translate(${sx - 32}px, ${sy - 32}px) rotate(${sAngle}rad)`;
  requestAnimationFrame(squareLoop);
})(last);
