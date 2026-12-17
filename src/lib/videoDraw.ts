import { CHANNELS } from '../content';
import { activeCaption, captionCues } from './videoTimeline';
import type { ChannelId, ScriptSection } from '../types';

export const FRAME_WIDTH = 1280;
export const FRAME_HEIGHT = 720;

export interface DrawFrameInput {
  channelId: ChannelId;
  section: ScriptSection;
  sectionTime: number;
  sectionDuration: number;
  image: CanvasImageSource | null;
  captionsOn: boolean;
  captionSize: 'medium' | 'large';
  chapterIndex: number;
  chapterCount: number;
}

let grain: HTMLCanvasElement | null = null;

function grainCanvas(): HTMLCanvasElement {
  if (grain) return grain;
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 160;
  const context = canvas.getContext('2d');
  if (!context) return canvas;
  const pixels = context.createImageData(160, 160);
  for (let index = 0; index < pixels.data.length; index += 4) {
    const shade = Math.floor(Math.random() * 255);
    pixels.data[index] = shade;
    pixels.data[index + 1] = shade;
    pixels.data[index + 2] = shade;
    pixels.data[index + 3] = 255;
  }
  context.putImageData(pixels, 0, 0);
  grain = canvas;
  return canvas;
}

function roundedRect(context: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

function wrapLines(context: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (context.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

function paintBackdrop(context: CanvasRenderingContext2D, channelId: ChannelId, time: number) {
  const width = FRAME_WIDTH;
  const height = FRAME_HEIGHT;
  if (channelId === 'history') {
    const gradient = context.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#2a1a0c');
    gradient.addColorStop(0.45, '#6b3a1f');
    gradient.addColorStop(1, '#120c09');
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
    context.fillStyle = 'rgba(226, 161, 74, 0.16)';
    context.beginPath();
    context.ellipse(280 + Math.sin(time * 0.15) * 40, 180, 340, 180, 0, 0, Math.PI * 2);
    context.fill();
    context.save();
    context.globalAlpha = 0.12;
    context.drawImage(grainCanvas(), (time * 18) % 160, 0, width, height);
    context.restore();
    const vignette = context.createRadialGradient(width / 2, height / 2, 180, width / 2, height / 2, 760);
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, 'rgba(0,0,0,0.55)');
    context.fillStyle = vignette;
    context.fillRect(0, 0, width, height);
    return;
  }
  if (channelId === 'politics') {
    const gradient = context.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#151c27');
    gradient.addColorStop(1, '#07090d');
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
    context.strokeStyle = 'rgba(255,255,255,0.06)';
    context.lineWidth = 1;
    const shift = (time * 16) % 72;
    for (let x = -72 + shift; x < width; x += 72) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x, height);
      context.stroke();
    }
    for (let y = 0; y < height; y += 72) {
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(width, y);
      context.stroke();
    }
    context.fillStyle = '#ef5d6c';
    context.fillRect(0, 0, 10, height);
    return;
  }
  if (channelId === 'kids') {
    const gradient = context.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#67e8f9');
    gradient.addColorStop(0.48, '#fde68a');
    gradient.addColorStop(1, '#86efac');
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
    const colors = ['#f9a8d4', '#ffffff', '#22d3ee', '#facc15'];
    for (let index = 0; index < 8; index += 1) {
      const x = ((index * 190 + time * 28) % (width + 120)) - 60;
      const y = 90 + Math.sin(time * 0.7 + index) * 36 + (index % 3) * 160;
      context.globalAlpha = 0.55;
      context.fillStyle = colors[index % colors.length] ?? '#fff';
      context.beginPath();
      context.arc(x, y, 26 + (index % 3) * 12, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
    return;
  }
  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#14081f');
  gradient.addColorStop(1, '#07010f');
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
  const horizon = height * 0.46;
  for (let index = 0; index < 14; index += 1) {
    const y = horizon + (index / 14) ** 1.7 * (height - horizon);
    context.strokeStyle = index % 2 === 0 ? 'rgba(34,211,238,0.35)' : 'rgba(244,114,182,0.4)';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(0, y + Math.sin(time + index) * 3);
    context.lineTo(width, y);
    context.stroke();
  }
  context.strokeStyle = 'rgba(167,139,250,0.45)';
  const drift = (time * 40) % 80;
  for (let x = drift; x < width; x += 80) {
    context.beginPath();
    context.moveTo(x, horizon);
    context.lineTo(width / 2 + (x - width / 2) * 3.2, height);
    context.stroke();
  }
}

function paintImage(context: CanvasRenderingContext2D, image: CanvasImageSource, time: number, duration: number) {
  const progress = duration > 0 ? Math.min(1, Math.max(0, time / duration)) : 0;
  const scale = 1.08 + progress * 0.08;
  const bitmapWidth = 'width' in image ? Number(image.width) : FRAME_WIDTH;
  const bitmapHeight = 'height' in image ? Number(image.height) : FRAME_HEIGHT;
  const cover = Math.max(FRAME_WIDTH / bitmapWidth, FRAME_HEIGHT / bitmapHeight) * scale;
  const drawWidth = bitmapWidth * cover;
  const drawHeight = bitmapHeight * cover;
  const dx = (FRAME_WIDTH - drawWidth) / 2 + Math.sin(progress * Math.PI) * 24;
  const dy = (FRAME_HEIGHT - drawHeight) / 2 + (progress - 0.5) * 30;
  context.drawImage(image, dx, dy, drawWidth, drawHeight);
}

export function drawFrame(context: CanvasRenderingContext2D, input: DrawFrameInput) {
  const { channelId, section, sectionTime, sectionDuration, image, captionsOn, captionSize, chapterIndex, chapterCount } = input;
  const accent = CHANNELS[channelId].accent;
  context.clearRect(0, 0, FRAME_WIDTH, FRAME_HEIGHT);
  if (image) paintImage(context, image, sectionTime, sectionDuration);
  else paintBackdrop(context, channelId, sectionTime);
  const shade = context.createLinearGradient(0, 0, 0, FRAME_HEIGHT);
  shade.addColorStop(0, 'rgba(0,0,0,0.5)');
  shade.addColorStop(0.22, 'rgba(0,0,0,0)');
  shade.addColorStop(0.68, 'rgba(0,0,0,0)');
  shade.addColorStop(1, 'rgba(0,0,0,0.72)');
  context.fillStyle = shade;
  context.fillRect(0, 0, FRAME_WIDTH, FRAME_HEIGHT);

  context.fillStyle = accent;
  context.fillRect(64, 58, 42, 6);
  context.font = '600 22px "Outfit Variable", sans-serif';
  context.fillStyle = 'white';
  context.fillText(`${section.kind.toUpperCase()}  ·  ${chapterIndex + 1}/${chapterCount}`, 64, 96);
  context.font = '560 54px "Fraunces Variable", Georgia, serif';
  context.fillText(section.title.slice(0, 52), 64, 158);

  if (section.visual.trim()) {
    const badge = section.visual.trim().slice(0, 86);
    context.font = '500 22px "Outfit Variable", sans-serif';
    const badgeWidth = Math.min(980, context.measureText(badge).width + 36);
    context.fillStyle = 'rgba(0,0,0,0.45)';
    roundedRect(context, 64, 184, badgeWidth, 42, 12);
    context.fill();
    context.fillStyle = 'rgba(255,255,255,0.92)';
    context.fillText(badge, 82, 212);
  }

  if (captionsOn) {
    const cue = activeCaption(captionCues(section.voiceover, sectionDuration), sectionTime);
    if (cue) {
      const fontSize = captionSize === 'large' ? 46 : 34;
      context.font = `650 ${fontSize}px "Outfit Variable", sans-serif`;
      const lines = wrapLines(context, cue, 1040);
      const lineHeight = fontSize + 10;
      const blockHeight = lines.length * lineHeight + 28;
      const blockWidth = Math.max(...lines.map((line) => context.measureText(line).width), 80) + 48;
      const x = (FRAME_WIDTH - blockWidth) / 2;
      const y = FRAME_HEIGHT - 118 - blockHeight;
      context.fillStyle = 'rgba(0,0,0,0.62)';
      roundedRect(context, x, y, blockWidth, blockHeight, 16);
      context.fill();
      context.fillStyle = 'white';
      context.textAlign = 'center';
      lines.forEach((line, index) => {
        context.fillText(line, FRAME_WIDTH / 2, y + 36 + index * lineHeight);
      });
      context.textAlign = 'left';
    }
  }

  const progress = sectionDuration > 0 ? Math.min(1, sectionTime / sectionDuration) : 0;
  context.fillStyle = 'rgba(255,255,255,0.2)';
  context.fillRect(0, FRAME_HEIGHT - 8, FRAME_WIDTH, 8);
  context.fillStyle = accent;
  context.fillRect(0, FRAME_HEIGHT - 8, FRAME_WIDTH * progress, 8);
}
