import * as THREE from 'three';

// Cached procedural CanvasTextures so zero external downloads & zero texture duplication occur.
const cache: Record<string, THREE.CanvasTexture> = {};

function makeRepeatingTexture(
  key: string,
  size: number,
  repeatX: number,
  repeatY: number,
  draw: (ctx: CanvasRenderingContext2D, s: number) => void,
  isColor = true
): THREE.CanvasTexture {
  if (cache[key]) return cache[key];
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cache[key] = tex;
  return tex;
}

export function getAsphaltTexture(repeatX = 2, repeatY = 18): THREE.CanvasTexture {
  return makeRepeatingTexture(`asphalt_${repeatX}_${repeatY}`, 256, repeatX, repeatY, (ctx, s) => {
    ctx.fillStyle = '#534b5c';
    ctx.fillRect(0, 0, s, s);
    // Subtle tarmac aggregate grain
    for (let i = 0; i < 3200; i++) {
      const x = (i * 73) % s;
      const y = (i * 137) % s;
      const shade = 65 + ((i * 29) % 38);
      ctx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade + 8})`;
      ctx.fillRect(x, y, 2, 2);
    }
    // Subtle tire-wear longitudinal tracks
    ctx.fillStyle = 'rgba(25, 20, 32, 0.14)';
    ctx.fillRect(s * 0.22, 0, s * 0.16, s);
    ctx.fillRect(s * 0.62, 0, s * 0.16, s);
  });
}

export function getSandstoneTileTexture(repeatX = 18, repeatY = 18): THREE.CanvasTexture {
  return makeRepeatingTexture(`sandstone_${repeatX}_${repeatY}`, 256, repeatX, repeatY, (ctx, s) => {
    ctx.fillStyle = '#e7c3a8';
    ctx.fillRect(0, 0, s, s);
    const step = 64;
    for (let y = 0; y < s; y += step) {
      for (let x = 0; x < s; x += step) {
        const offset = (y / step) % 2 === 0 ? 0 : step / 2;
        const shade = ((x + y) % 128 === 0) ? 'rgba(255,245,235,0.12)' : 'rgba(180,120,90,0.08)';
        ctx.fillStyle = shade;
        ctx.fillRect((x + offset) % s, y, step - 2, step - 2);
        ctx.strokeStyle = 'rgba(130, 88, 68, 0.18)';
        ctx.lineWidth = 2;
        ctx.strokeRect((x + offset) % s, y, step, step);
      }
    }
  });
}

export function getFacadeTexture(baseHex: string): THREE.CanvasTexture {
  return makeRepeatingTexture(`facade_${baseHex}`, 256, 2, 3, (ctx, s) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, s, s);
    // Subtle architectural horizontal masonry / cladding courses
    ctx.strokeStyle = 'rgba(255, 248, 238, 0.12)';
    ctx.lineWidth = 2;
    for (let y = 0; y < s; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(s, y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(20, 12, 28, 0.1)';
    for (let y = 0; y < s; y += 64) {
      for (let x = 0; x < s; x += 64) {
        ctx.strokeRect(x, y, 64, 64);
      }
    }
  });
}

export function getWaterBumpTexture(): THREE.CanvasTexture {
  return makeRepeatingTexture(
    'water_bump',
    256,
    8,
    2,
    (ctx, s) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 48; i++) {
        const y = (i * 19) % s;
        const x = (i * 53) % s;
        const grad = ctx.createRadialGradient(x, y, 2, x, y, 36);
        grad.addColorStop(0, 'rgba(255,255,255,0.45)');
        grad.addColorStop(0.5, 'rgba(160,160,160,0.2)');
        grad.addColorStop(1, 'rgba(128,128,128,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(x, y, 42, 12, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    false
  );
}
