import * as THREE from "three";

function finalizeTexture(canvas, { repeatX = 1, repeatY = 1, isColor = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  return tex;
}

export function createWoodFloorTexture() {
  // Rich herringbone walnut parquet
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#3B2314";
  ctx.fillRect(0, 0, 512, 512);

  const shades = ["#5E3B23", "#4E301C", "#6B452B", "#472A18", "#633D25", "#54341F"];
  const step = 64;

  for (let row = -2; row < 12; row++) {
    for (let col = -2; col < 12; col++) {
      const x = col * step;
      const y = row * (step * 0.5);
      const isRight = (col + row) % 2 === 0;

      ctx.save();
      ctx.translate(x + (row % 2) * (step * 0.5), y);
      ctx.rotate(isRight ? Math.PI / 4 : -Math.PI / 4);

      const shade = shades[Math.abs(row * 7 + col * 3) % shades.length];
      ctx.fillStyle = shade;
      ctx.fillRect(-4, -2, step * 0.92, step * 0.42);

      // Fine wood grain lines
      ctx.strokeStyle = "rgba(20, 10, 4, 0.25)";
      ctx.lineWidth = 1;
      for (let g = 3; g < step * 0.4; g += 5) {
        ctx.beginPath();
        ctx.moveTo(-2, g);
        ctx.lineTo(step * 0.88, g + ((row + col) % 3) - 1);
        ctx.stroke();
      }

      // Subtle bevel edge
      ctx.strokeStyle = "rgba(18, 9, 4, 0.46)";
      ctx.strokeRect(-4, -2, step * 0.92, step * 0.42);
      ctx.restore();
    }
  }

  return finalizeTexture(c, { repeatX: 4, repeatY: 3.5 });
}

export function createWalnutTexture(dark = false) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (dark) {
    grad.addColorStop(0, "#3A2316");
    grad.addColorStop(0.5, "#2C1A10");
    grad.addColorStop(1, "#3C2517");
  } else {
    grad.addColorStop(0, "#754C30");
    grad.addColorStop(0.5, "#5E3A22");
    grad.addColorStop(1, "#744B2F");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 150; i++) {
    const y = (i / 150) * 512;
    ctx.strokeStyle = i % 5 === 0 ? "rgba(20, 10, 4, 0.28)" : "rgba(165, 114, 72, 0.11)";
    ctx.lineWidth = i % 7 === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      170, y + Math.sin(i * 0.35) * 14,
      340, y - Math.cos(i * 0.25) * 12,
      512, y + Math.sin(i * 0.5) * 6
    );
    ctx.stroke();
  }

  return finalizeTexture(c, { repeatX: 1, repeatY: 1 });
}

export function createFlutedWallTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#2E1E14";
  ctx.fillRect(0, 0, 512, 512);

  const slatW = 16;
  for (let x = 0; x < 512; x += slatW) {
    const g = ctx.createLinearGradient(x, 0, x + slatW, 0);
    g.addColorStop(0, "#1C110A");
    g.addColorStop(0.28, "#4E3321");
    g.addColorStop(0.55, "#61402A");
    g.addColorStop(0.85, "#342116");
    g.addColorStop(1, "#180E08");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, slatW, 512);

    ctx.fillStyle = "rgba(0,0,0,0.12)";
    ctx.fillRect(x + 6 + (x % 3), 0, 1, 512);
  }

  return finalizeTexture(c, { repeatX: 6, repeatY: 2 });
}

export function createStripedRugTexture() {
  // Vintage Persian medallion rug (deep crimson, navy, antique gold, cream)
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 640;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#5C201F";
  ctx.fillRect(0, 0, 1024, 640);

  // Outer borders
  ctx.strokeStyle = "#1D283A";
  ctx.lineWidth = 42;
  ctx.strokeRect(24, 24, 976, 592);

  ctx.strokeStyle = "#C8A464";
  ctx.lineWidth = 6;
  ctx.strokeRect(52, 52, 920, 536);

  ctx.strokeStyle = "#E8D9BE";
  ctx.lineWidth = 18;
  ctx.strokeRect(72, 72, 880, 496);

  ctx.strokeStyle = "#223147";
  ctx.lineWidth = 4;
  ctx.strokeRect(92, 92, 840, 456);

  // Geometric border motifs
  ctx.fillStyle = "#8C332D";
  for (let x = 108; x < 916; x += 48) {
    ctx.fillRect(x, 65, 16, 14);
    ctx.fillRect(x, 561, 16, 14);
  }
  for (let y = 108; y < 532; y += 48) {
    ctx.fillRect(65, y, 14, 16);
    ctx.fillRect(945, y, 14, 16);
  }

  // Subtle corner spandrels
  ctx.fillStyle = "#1C293D";
  const corners = [
    [94, 94], [930, 94], [94, 546], [930, 546],
  ];
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 95, 0, Math.PI * 2);
    ctx.fill();
  });

  // Central diamond medallion
  ctx.save();
  ctx.translate(512, 320);
  ctx.fillStyle = "#1B293D";
  ctx.beginPath();
  ctx.moveTo(0, -145);
  ctx.lineTo(240, 0);
  ctx.lineTo(0, 145);
  ctx.lineTo(-240, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#D4AF6A";
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.fillStyle = "#E8D9BE";
  ctx.beginPath();
  ctx.moveTo(0, -86);
  ctx.lineTo(145, 0);
  ctx.lineTo(0, 86);
  ctx.lineTo(-145, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#7D2A27";
  ctx.beginPath();
  ctx.moveTo(0, -48);
  ctx.lineTo(78, 0);
  ctx.lineTo(0, 48);
  ctx.lineTo(-78, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#D4AF6A";
  ctx.beginPath();
  ctx.arc(0, 0, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle inner floral diamond scatter
  ctx.fillStyle = "rgba(216, 182, 114, 0.24)";
  for (let x = 180; x <= 844; x += 166) {
    for (let y = 165; y <= 475; y += 155) {
      if (Math.abs(x - 512) < 160 && Math.abs(y - 320) < 120) continue;
      ctx.beginPath();
      ctx.moveTo(x, y - 18);
      ctx.lineTo(x + 14, y);
      ctx.lineTo(x, y + 18);
      ctx.lineTo(x - 14, y);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Woven patina grain
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  for (let y = 0; y < 640; y += 4) {
    ctx.fillRect(0, y, 1024, 1);
  }
  ctx.fillStyle = "rgba(255,240,210,0.05)";
  for (let x = 0; x < 1024; x += 6) {
    ctx.fillRect(x, 0, 1, 640);
  }

  return finalizeTexture(c);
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
  c.width = 480;
  c.height = 620;
  const ctx = c.getContext("2d");

  const grad = ctx.createRadialGradient(240, 230, 30, 240, 310, 380);
  grad.addColorStop(0, "#243C61");
  grad.addColorStop(0.55, "#15253E");
  grad.addColorStop(1, "#0B1526");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 480, 620);

  // Double gold fillet frame
  ctx.strokeStyle = "#C9A561";
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 432, 572);
  ctx.strokeStyle = "rgba(212, 175, 106, 0.5)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, 408, 548);

  // Concentric crest rings
  ctx.strokeStyle = "rgba(212, 175, 106, 0.88)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(240, 245, 128, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([4, 6]);
  ctx.strokeStyle = "rgba(212, 175, 106, 0.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(240, 245, 114, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "rgba(212, 175, 106, 0.14)";
  ctx.beginPath();
  ctx.arc(240, 245, 96, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#DFBA73";
  ctx.font = "italic 700 156px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("K", 240, 250);

  // Divider line
  ctx.strokeStyle = "rgba(212, 175, 106, 0.72)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(140, 425);
  ctx.lineTo(340, 425);
  ctx.stroke();

  ctx.fillStyle = "#F4EBD6";
  ctx.font = "600 22px Georgia, serif";
  ctx.fillText("KRUSHI AMRUTIYA", 240, 466);

  ctx.fillStyle = "rgba(212, 175, 106, 0.88)";
  ctx.font = "500 13px monospace";
  ctx.fillText("STUDIO • B.TECH CSE", 240, 502);

  return finalizeTexture(c);
}

export function createGlobeTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");

  const ocean = ctx.createLinearGradient(0, 0, 0, 256);
  ocean.addColorStop(0, "#1D3B5E");
  ocean.addColorStop(0.5, "#194066");
  ocean.addColorStop(1, "#122B46");
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, 512, 256);

  // Graticule grid lines in faint brass
  ctx.strokeStyle = "rgba(212, 175, 106, 0.22)";
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Stylized antique gold landmasses
  ctx.fillStyle = "#BE9F6A";
  const blobs = [
    [95, 78, 52, 34], [125, 145, 28, 48],
    [260, 74, 62, 32], [255, 138, 36, 42],
    [352, 92, 68, 38], [412, 168, 32, 22],
    [160, 62, 24, 16], [312, 64, 34, 18],
  ];
  blobs.forEach(([x, y, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Equator highlight
  ctx.strokeStyle = "rgba(223, 186, 115, 0.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.lineTo(512, 128);
  ctx.stroke();

  return finalizeTexture(c);
}

export function createChessboardTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  const size = 512 / 8;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? "#EAE0CA" : "#2B1E16";
      ctx.fillRect(x * size, y * size, size, size);
    }
  }
  ctx.strokeStyle = "#C9A561";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 506, 506);
  return finalizeTexture(c);
}

export function createLeatherMatTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#19191B";
  ctx.fillRect(0, 0, 512, 256);

  // Deterministic subtle leather pebble texture
  for (let i = 0; i < 2400; i++) {
    const px = (i * 73) % 512;
    const py = (i * 41 + Math.floor(i / 512) * 19) % 256;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.028)" : "rgba(0,0,0,0.22)";
    ctx.fillRect(px, py, 2, 2);
  }

  // Gold saddle-stitch border
  ctx.strokeStyle = "rgba(201, 165, 97, 0.58)";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 5]);
  ctx.strokeRect(10, 10, 492, 236);
  ctx.setLineDash([]);

  return finalizeTexture(c);
}

export function createSketchbookTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 360;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#F5ECDB";
  ctx.fillRect(0, 0, 512, 360);

  // Center crease shadow
  const crease = ctx.createLinearGradient(236, 0, 276, 0);
  crease.addColorStop(0, "rgba(0,0,0,0)");
  crease.addColorStop(0.5, "rgba(50,35,20,0.3)");
  crease.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = crease;
  ctx.fillRect(236, 0, 40, 360);

  // Architectural wireframe sketch on left
  ctx.strokeStyle = "rgba(70, 55, 42, 0.62)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(42, 58, 164, 108);
  ctx.strokeRect(58, 74, 62, 74);
  ctx.beginPath();
  ctx.moveTo(42, 198);
  ctx.lineTo(190, 198);
  ctx.moveTo(42, 218);
  ctx.lineTo(160, 218);
  ctx.moveTo(42, 238);
  ctx.lineTo(175, 238);
  ctx.stroke();

  // Notes & wireframe on right
  ctx.strokeStyle = "rgba(70, 55, 42, 0.45)";
  for (let y = 66; y < 290; y += 22) {
    ctx.beginPath();
    ctx.moveTo(290, y);
    ctx.lineTo(458 - (y % 44), y);
    ctx.stroke();
  }

  return finalizeTexture(c);
}

export function createBookCoverTexture() {
  const c = document.createElement("canvas");
  c.width = 480;
  c.height = 620;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 480, 620);
  grad.addColorStop(0, "#832025");
  grad.addColorStop(0.5, "#67171B");
  grad.addColorStop(1, "#4E1013");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 480, 620);

  // Embossed gold double border
  ctx.strokeStyle = "#D4AF6A";
  ctx.lineWidth = 6;
  ctx.strokeRect(26, 26, 428, 568);
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, 400, 540);

  // Corner ornaments
  const pts = [
    [40, 40], [440, 40], [40, 580], [440, 580],
  ];
  ctx.fillStyle = "#D4AF6A";
  pts.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "#D4AF6A";
  ctx.font = "600 17px monospace";
  ctx.textAlign = "center";
  ctx.fillText("VOLUME I", 240, 128);

  ctx.fillStyle = "#F5E9CE";
  ctx.font = "700 50px Georgia, serif";
  ctx.fillText("JOURNEY", 240, 260);
  ctx.fillText("& SKILLS", 240, 322);

  ctx.fillStyle = "#D4AF6A";
  ctx.font = "italic 26px Georgia, serif";
  ctx.fillText("Krushi Amrutiya", 240, 415);

  ctx.fillStyle = "rgba(245, 233, 206, 0.72)";
  ctx.font = "13px monospace";
  ctx.fillText("CLICK TO OPEN / TURN", 240, 520);

  return finalizeTexture(c);
}

export function createBookPageTexture(pageData) {
  const c = document.createElement("canvas");
  c.width = 480;
  c.height = 600;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#F7EEDB";
  ctx.fillRect(0, 0, 480, 600);

  ctx.strokeStyle = "rgba(160, 125, 78, 0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, 436, 556);

  ctx.fillStyle = "#7D2126";
  ctx.font = "600 13px monospace";
  ctx.fillText(`PAGE ${pageData.pageNum}  •  ${pageData.chapter}`, 46, 70);

  ctx.fillStyle = "#221A14";
  ctx.font = "700 32px Georgia, serif";
  ctx.fillText(pageData.title, 46, 124);

  ctx.fillStyle = "#C9A561";
  ctx.fillRect(46, 144, 92, 3);

  ctx.fillStyle = "#3A3028";
  ctx.font = "500 18px sans-serif";
  let y = 204;
  pageData.bullets.forEach((b) => {
    const words = b.split(" ");
    let line = "";
    words.forEach((w) => {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 370) {
        ctx.fillText(line, 46, y);
        line = w;
        y += 28;
      } else {
        line = test;
      }
    });
    if (line) {
      ctx.fillText(line, 46, y);
      y += 46;
    }
  });

  ctx.fillStyle = "#8C7658";
  ctx.font = "italic 16px Georgia, serif";
  ctx.fillText(pageData.note, 46, 536);

  return finalizeTexture(c);
}

export function drawTypewriterPaper(canvas, text) {
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#F5ECD8";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(100, 82, 58, 0.16)";
  ctx.lineWidth = 1;
  for (let y = 68; y < canvas.height - 20; y += 28) {
    ctx.beginPath();
    ctx.moveTo(30, y);
    ctx.lineTo(canvas.width - 30, y);
    ctx.stroke();
  }

  ctx.fillStyle = "#7D2126";
  ctx.font = "600 14px monospace";
  ctx.fillText("TO: amrutiyakrushi@gmail.com", 32, 38);

  const display =
    text && text.trim().length > 0
      ? text
      : "Hello Krushi! I just explored your 3D portfolio...";

  ctx.fillStyle = "#1E1915";
  ctx.font = "500 20px monospace";

  const paragraphs = display.split("\n");
  let y = 92;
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

  ctx.fillStyle = "#7D2126";
  ctx.fillRect(32, Math.min(y + 4, canvas.height - 40), 12, 4);
}
