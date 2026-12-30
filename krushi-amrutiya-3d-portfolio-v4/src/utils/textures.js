import * as THREE from "three";

export function createWoodFloorTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#8C623F";
  ctx.fillRect(0, 0, 512, 512);

  const rows = 8;
  const h = 512 / rows;
  const shades = ["#7C5535", "#8B613E", "#966B47", "#845B3A", "#754F32"];

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 128;
    for (let p = -1; p < 3; p++) {
      ctx.fillStyle = shades[(r + p + 4) % shades.length];
      ctx.fillRect(p * 256 + offset, r * h, 254, h - 2);
      ctx.strokeStyle = "rgba(42, 24, 10, 0.22)";
      ctx.lineWidth = 1;
      for (let g = 0; g < 6; g++) {
        ctx.beginPath();
        ctx.moveTo(p * 256 + offset, r * h + 8 + g * 9);
        ctx.lineTo(p * 256 + offset + 254, r * h + 10 + g * 9 + ((r % 3) - 1) * 2);
        ctx.stroke();
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export function createStripedRugTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext("2d");
  const bands = [
    "#E9DDC7", "#D96B43", "#1F4E5F", "#E8B960",
    "#E9DDC7", "#8B3E3E", "#2C5E4F", "#E8B960",
    "#D96B43", "#1F4E5F", "#E9DDC7", "#3D405B",
  ];
  const w = 512 / bands.length;
  bands.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(i * w, 0, w + 1, 320);
    ctx.fillStyle = "rgba(0,0,0,0.06)";
    for (let y = 0; y < 320; y += 6) {
      ctx.fillRect(i * w, y, w, 2);
    }
  });
  return new THREE.CanvasTexture(c);
}

export function createBuildingWindowTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#081226";
  ctx.fillRect(0, 0, 128, 256);

  for (let y = 10; y < 246; y += 16) {
    for (let x = 10; x < 118; x += 18) {
      const lit = Math.random();
      if (lit > 0.42) {
        ctx.fillStyle = lit > 0.85 ? "#FFE09E" : lit > 0.62 ? "#6BB4FF" : "#2D68C4";
        ctx.fillRect(x, y, 10, 8);
      } else {
        ctx.fillStyle = "#0E1D3B";
        ctx.fillRect(x, y, 10, 8);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createPortraitTexture() {
  const c = document.createElement("canvas");
  c.width = 360;
  c.height = 460;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 460);
  grad.addColorStop(0, "#1C2E4A");
  grad.addColorStop(1, "#0E182A");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 360, 460);

  // Subtle gold geometric sun & arch
  ctx.strokeStyle = "rgba(212, 175, 106, 0.55)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(180, 195, 108, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(212, 175, 106, 0.14)";
  ctx.beginPath();
  ctx.arc(180, 195, 86, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#F4EFE6";
  ctx.font = "italic 600 132px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("K", 180, 198);

  ctx.fillStyle = "#D4AF6A";
  ctx.font = "600 16px monospace";
  ctx.fillText("KRUSHI AMRUTIYA", 180, 360);
  ctx.fillStyle = "rgba(244, 239, 230, 0.65)";
  ctx.font = "12px monospace";
  ctx.fillText("B.TECH CSE • CHARUSAT", 180, 392);

  return new THREE.CanvasTexture(c);
}

export function createChessboardTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  const size = 512 / 8;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? "#F2E7D0" : "#241E1A";
      ctx.fillRect(x * size, y * size, size, size);
    }
  }
  return new THREE.CanvasTexture(c);
}

export function createBookCoverTexture() {
  const c = document.createElement("canvas");
  c.width = 400;
  c.height = 520;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#9E363A";
  ctx.fillRect(0, 0, 400, 520);

  ctx.strokeStyle = "#D4AF6A";
  ctx.lineWidth = 6;
  ctx.strokeRect(22, 22, 356, 476);
  ctx.lineWidth = 2;
  ctx.strokeRect(34, 34, 332, 452);

  ctx.fillStyle = "#D4AF6A";
  ctx.font = "600 16px monospace";
  ctx.textAlign = "center";
  ctx.fillText("VOLUME I", 200, 115);

  ctx.fillStyle = "#F9F1DF";
  ctx.font = "700 42px sans-serif";
  ctx.fillText("JOURNEY", 200, 225);
  ctx.fillText("& SKILLS", 200, 275);

  ctx.fillStyle = "#D4AF6A";
  ctx.font = "italic 24px Georgia, serif";
  ctx.fillText("Krushi Amrutiya", 200, 355);

  ctx.fillStyle = "rgba(249, 241, 223, 0.72)";
  ctx.font = "13px monospace";
  ctx.fillText("CLICK TO OPEN / TURN", 200, 435);

  return new THREE.CanvasTexture(c);
}

export function createBookPageTexture(pageData) {
  const c = document.createElement("canvas");
  c.width = 420;
  c.height = 520;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#FAF3E3";
  ctx.fillRect(0, 0, 420, 520);

  // Subtle paper margin line
  ctx.strokeStyle = "rgba(180, 150, 110, 0.25)";
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 380, 480);

  ctx.fillStyle = "#9E363A";
  ctx.font = "600 13px monospace";
  ctx.fillText(`PAGE ${pageData.pageNum}  •  ${pageData.chapter}`, 40, 62);

  ctx.fillStyle = "#1D1B18";
  ctx.font = "700 28px sans-serif";
  ctx.fillText(pageData.title, 40, 112);

  ctx.fillStyle = "#D4AF6A";
  ctx.fillRect(40, 130, 80, 3);

  ctx.fillStyle = "#3A352F";
  ctx.font = "500 16px sans-serif";
  let y = 186;
  pageData.bullets.forEach((b) => {
    const words = b.split(" ");
    let line = "";
    words.forEach((w) => {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 330) {
        ctx.fillText(line, 40, y);
        line = w;
        y += 24;
      } else {
        line = test;
      }
    });
    if (line) {
      ctx.fillText(line, 40, y);
      y += 42;
    }
  });

  ctx.fillStyle = "#8C7D6B";
  ctx.font = "italic 15px Georgia, serif";
  ctx.fillText(pageData.note, 40, 466);

  return new THREE.CanvasTexture(c);
}

export function drawTypewriterPaper(canvas, text) {
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#FAF6EC";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle horizontal ruled lines
  ctx.strokeStyle = "rgba(80, 100, 140, 0.14)";
  ctx.lineWidth = 1;
  for (let y = 64; y < canvas.height - 20; y += 28) {
    ctx.beginPath();
    ctx.moveTo(28, y);
    ctx.lineTo(canvas.width - 28, y);
    ctx.stroke();
  }

  ctx.fillStyle = "#B83B32";
  ctx.font = "600 14px monospace";
  ctx.fillText("TO: amrutiyakrushi@gmail.com", 32, 38);

  const display = text && text.trim().length > 0
    ? text
    : "Hello Krushi! I just explored your 3D portfolio...";

  ctx.fillStyle = "#1E1C1A";
  ctx.font = "500 20px monospace";

  const paragraphs = display.split("\n");
  let y = 90;
  paragraphs.forEach((para) => {
    const words = para.split(" ");
    let line = "";
    words.forEach((word) => {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > canvas.width - 64) {
        ctx.fillText(line, 32, y);
        line = word;
        y += 28;
      } else {
        line = test;
      }
    });
    if (line && y < canvas.height - 28) {
      ctx.fillText(line, 32, y);
      y += 28;
    }
  });

  // Blinking cursor bar
  ctx.fillStyle = "#D94F42";
  ctx.fillRect(32, Math.min(y + 4, canvas.height - 40), 12, 4);
}
