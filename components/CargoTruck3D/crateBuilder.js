import * as THREE from "three";

/**
 * Creates clean, razor-sharp textures for 3D cargo crates.
 * Contains ONLY large, crisp main titles (no small blurred texts or cluttered stamps).
 */
function createCrateTexture({
  title,
  isCrimson = false,
  isTop = false,
}) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // 1. Base Rich Wood Planks Background
  const baseColor = isCrimson ? "#801B1B" : "#D4BF94";
  const plankColor = isCrimson ? "#6D1414" : "#C5AE80";
  const darkWood = isCrimson ? "#480909" : "#947648";

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 512);

  // 2. Horizontal Wooden Slats (3 large, clean planks)
  const plankHeight = 512 / 3;
  for (let i = 0; i < 3; i++) {
    const y = i * plankHeight;
    ctx.fillStyle = i % 2 === 0 ? baseColor : plankColor;
    ctx.fillRect(0, y, 512, plankHeight);

    // Subtle natural wood grain lines
    ctx.strokeStyle = darkWood;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.2;
    for (let g = 0; g < 4; g++) {
      const gy = y + 25 + g * 35;
      ctx.beginPath();
      ctx.moveTo(10, gy);
      ctx.bezierCurveTo(150, gy + 10, 350, gy - 10, 500, gy);
      ctx.stroke();
    }
    ctx.globalAlpha = 1.0;

    // Dark seam line between planks
    ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
    ctx.fillRect(0, y + plankHeight - 4, 512, 4);
    // Subtle bevel highlight
    ctx.fillStyle = isCrimson ? "rgba(255, 200, 200, 0.18)" : "rgba(255, 255, 255, 0.3)";
    ctx.fillRect(0, y, 512, 2.5);
  }

  // 3. Diagonal Structural Packing Slats
  ctx.save();
  ctx.strokeStyle = darkWood;
  ctx.lineWidth = 22;
  ctx.globalAlpha = 0.35;
  ctx.beginPath();
  ctx.moveTo(35, 35);
  ctx.lineTo(477, 477);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(477, 35);
  ctx.lineTo(35, 477);
  ctx.stroke();
  ctx.restore();

  // 4. Heavy Brass/Iron Corner Brackets with Rivets
  const bracketSize = 85;
  const bracketColor = isCrimson ? "#E0B55E" : "#8C6A2E";
  const rivetColor = "#262626";

  const drawBracket = (x, y, rotation) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.fillStyle = bracketColor;
    ctx.strokeStyle = "#4D3613";
    ctx.lineWidth = 3;

    // L-shaped reinforcement bracket
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(bracketSize, 0);
    ctx.lineTo(bracketSize, 26);
    ctx.lineTo(26, 26);
    ctx.lineTo(26, bracketSize);
    ctx.lineTo(0, bracketSize);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rivets / Screws
    const drawRivet = (rx, ry) => {
      ctx.beginPath();
      ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fillStyle = rivetColor;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rx, ry, 2, 0, Math.PI * 2);
      ctx.fillStyle = "#E5E7EB";
      ctx.fill();
    };

    drawRivet(bracketSize - 14, 13);
    drawRivet(13, bracketSize - 14);
    drawRivet(13, 13);
    ctx.restore();
  };

  drawBracket(8, 8, 0);
  drawBracket(504, 8, Math.PI / 2);
  drawBracket(504, 504, Math.PI);
  drawBracket(8, 504, -Math.PI / 2);

  // 5. Outer Perimeter Frame
  ctx.strokeStyle = isCrimson ? "rgba(224, 181, 94, 0.5)" : "rgba(100, 70, 30, 0.55)";
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 492, 492);

  // 6. Recessed Stencil Nameplate Plate (High contrast, crystal-clear readability)
  if (!isTop) {
    ctx.save();
    
    // Nameplate background panel (centered)
    const plateX = 38;
    const plateY = 165;
    const plateW = 436;
    const plateH = 182;

    ctx.fillStyle = isCrimson ? "#5A0F0F" : "#FBF6E9";
    ctx.strokeStyle = isCrimson ? "#E0B55E" : "#785826";
    ctx.lineWidth = 4;
    ctx.fillRect(plateX, plateY, plateW, plateH);
    ctx.strokeRect(plateX, plateY, plateW, plateH);

    // Brass corner studs on nameplate
    const studColor = isCrimson ? "#E0B55E" : "#523C1A";
    const drawStud = (sx, sy) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 4, 0, Math.PI * 2);
      ctx.fillStyle = studColor;
      ctx.fill();
    };
    drawStud(plateX + 12, plateY + 12);
    drawStud(plateX + plateW - 12, plateY + 12);
    drawStud(plateX + 12, plateY + plateH - 12);
    drawStud(plateX + plateW - 12, plateY + plateH - 12);

    // Big Bold Crisp Title
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isCrimson ? "#FFFDF8" : "#111827";

    const fontSize = title.length > 9 ? 60 : 68;
    ctx.font = `900 ${fontSize}px 'Georgia', serif`;

    const words = title.split(" ");
    if (words.length === 2 && title.length > 8) {
      ctx.fillText(words[0].toUpperCase(), 256, plateY + 55);
      ctx.fillText(words[1].toUpperCase(), 256, plateY + 125);
    } else {
      ctx.fillText(title.toUpperCase(), 256, plateY + (plateH / 2));
    }

    ctx.restore();
  } else {
    // Top face: clean wood texture with subtle central star
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isCrimson ? "rgba(224, 181, 94, 0.4)" : "rgba(140, 106, 46, 0.4)";
    ctx.font = "bold 56px 'Georgia', serif";
    ctx.fillText("★", 256, 256);
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * 2-2-1 Stacked Crate Configuration:
 * - Stack 1 (Left): About Me (bottom) + Projects (top)
 * - Stack 2 (Center): Tech Skills (bottom) + Blogs (top)
 * - Stack 3 (Right): Contact (single ground crate)
 */
export const CRATE_CONFIGS = [
  // Stack 1 (Left, X = -3.4)
  {
    id: "about",
    title: "About Me",
    isCrimson: false,
    stackCol: 0,
    stackLevel: 0, // bottom
    dockX: -3.4,
    dockY: 0.75,
    dockZ: 0.0,
  },
  {
    id: "projects",
    title: "Projects",
    isCrimson: true,
    stackCol: 0,
    stackLevel: 1, // top of Stack 1
    dockX: -3.4,
    dockY: 2.25,
    dockZ: 0.0,
  },
  // Stack 2 (Center, X = 0.0)
  {
    id: "skills",
    title: "Tech Skills",
    isCrimson: false,
    stackCol: 1,
    stackLevel: 0, // bottom
    dockX: 0.0,
    dockY: 0.75,
    dockZ: 0.0,
  },
  {
    id: "blogs",
    title: "Blogs",
    isCrimson: true,
    stackCol: 1,
    stackLevel: 1, // top of Stack 2
    dockX: 0.0,
    dockY: 2.25,
    dockZ: 0.0,
  },
  // Stack 3 (Right, X = +3.4)
  {
    id: "contact",
    title: "Contact",
    isCrimson: false,
    stackCol: 2,
    stackLevel: 0, // single ground crate
    dockX: 3.4,
    dockY: 0.75,
    dockZ: 0.0,
  },
];

/**
 * Builds a single 3D wooden cargo crate mesh.
 */
export function buildCrateMesh(config) {
  const width = 2.8;
  const height = 1.5;
  const depth = 1.8;

  const geometry = new THREE.BoxGeometry(width, height, depth);

  // Generate face textures (ONLY large crisp titles)
  const frontTex = createCrateTexture({
    title: config.title,
    isCrimson: config.isCrimson,
    isTop: false,
  });

  const topTex = createCrateTexture({
    title: config.title,
    isCrimson: config.isCrimson,
    isTop: true,
  });

  const sideTex = createCrateTexture({
    title: config.title,
    isCrimson: config.isCrimson,
    isTop: true,
  });

  // Materials array for BoxGeometry faces: [+X, -X, +Y, -Y, +Z, -Z]
  const sideMat = new THREE.MeshStandardMaterial({
    map: sideTex,
    roughness: 0.75,
    metalness: 0.15,
  });
  const topMat = new THREE.MeshStandardMaterial({
    map: topTex,
    roughness: 0.75,
    metalness: 0.15,
  });
  const frontMat = new THREE.MeshStandardMaterial({
    map: frontTex,
    roughness: 0.65,
    metalness: 0.15,
  });

  const materials = [
    sideMat,  // +X right
    sideMat,  // -X left
    topMat,   // +Y top
    sideMat,  // -Y bottom
    frontMat, // +Z front facing viewer
    sideMat,  // -Z back
  ];

  const mesh = new THREE.Mesh(geometry, materials);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  // Metadata for interactions & animation
  mesh.userData = {
    isCrate: true,
    id: config.id,
    title: config.title,
    stackCol: config.stackCol,
    stackLevel: config.stackLevel,
    dockX: config.dockX,
    dockY: config.dockY,
    dockZ: config.dockZ,
    defaultY: config.dockY,
    isHovered: false,
  };

  return { mesh, textures: [frontTex, topTex, sideTex], materials };
}
