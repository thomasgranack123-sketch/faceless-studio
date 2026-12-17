import { startBed } from './videoAudio';
import { drawFrame, FRAME_HEIGHT, FRAME_WIDTH } from './videoDraw';
import type { TimelineEntry } from './videoTimeline';
import type { ChannelId } from '../types';

export function pickRecorderMime(): { mime: string; ext: 'mp4' | 'webm' } {
  const options: { mime: string; ext: 'mp4' | 'webm' }[] = [
    { mime: 'video/mp4', ext: 'mp4' },
    { mime: 'video/webm;codecs=vp9,opus', ext: 'webm' },
    { mime: 'video/webm;codecs=vp8,opus', ext: 'webm' },
    { mime: 'video/webm', ext: 'webm' },
  ];
  try {
    const found = options.find((item) => MediaRecorder.isTypeSupported(item.mime));
    if (found) return found;
  } catch {
    /* use the generic webm type */
  }
  return { mime: 'video/webm', ext: 'webm' };
}

export interface RenderRequest {
  canvas: HTMLCanvasElement;
  entries: TimelineEntry[];
  channelId: ChannelId;
  captionsOn: boolean;
  captionSize: 'medium' | 'large';
  images: Record<string, CanvasImageSource | null>;
  audioBuffers: Record<string, AudioBuffer | null>;
  music: boolean;
  musicVolume: number;
  onProgress: (ratio: number) => void;
  signal: AbortSignal;
}

export async function renderTimeline(request: RenderRequest): Promise<{ blob: Blob; ext: 'mp4' | 'webm' }> {
  const { canvas, entries } = request;
  if (entries.length === 0) throw new Error('There is nothing to render.');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not open the video canvas.');
  if (typeof canvas.captureStream !== 'function') throw new Error('This browser cannot record a canvas.');
  const total = entries.reduce((sum, entry) => sum + entry.duration, 0);
  const audio = new AudioContext();
  await audio.resume();
  const destination = audio.createMediaStreamDestination();
  const { mime, ext } = pickRecorderMime();
  const silent = audio.createOscillator();
  const silentGain = audio.createGain();
  silentGain.gain.value = 0.0001;
  silent.connect(silentGain);
  silentGain.connect(destination);
  silent.start();

  const outputs: AudioNode[] = [destination];
  const bed = request.music ? startBed(audio, request.channelId, outputs, request.musicVolume) : null;
  const sources: AudioBufferSourceNode[] = [];
  const startAt = audio.currentTime + 0.12;
  let cursor = startAt;
  for (const entry of entries) {
    const buffer = request.audioBuffers[entry.section.id];
    if (buffer) {
      const source = audio.createBufferSource();
      source.buffer = buffer;
      const gain = audio.createGain();
      gain.gain.value = 1;
      source.connect(gain);
      gain.connect(destination);
      source.start(cursor);
      source.stop(cursor + Math.min(entry.duration, buffer.duration));
      sources.push(source);
    }
    cursor += entry.duration;
  }

  drawAt(context, request, entries, 0);
  const stream = canvas.captureStream(30);
  const mixed = new MediaStream([...stream.getVideoTracks(), ...destination.stream.getAudioTracks()]);
  const recorder = new MediaRecorder(mixed, { mimeType: mime, videoBitsPerSecond: 2_500_000 });
  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };
  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });
  recorder.start(200);

  let aborted = false;
  const onAbort = () => {
    aborted = true;
  };
  request.signal.addEventListener('abort', onAbort);

  await new Promise<void>((resolve) => {
    const loop = () => {
      const elapsed = audio.currentTime - startAt;
      const ratio = total > 0 ? Math.min(1, Math.max(0, elapsed / total)) : 1;
      drawAt(context, request, entries, Math.max(0, elapsed));
      request.onProgress(ratio);
      if (aborted || elapsed >= total) {
        resolve();
        return;
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });

  await new Promise((resolve) => window.setTimeout(resolve, 180));
  if (recorder.state !== 'inactive') recorder.stop();
  await stopped;
  bed?.stop();
  for (const source of sources) {
    try {
      source.stop();
    } catch {
      /* already ended */
    }
  }
  try {
    silent.stop();
  } catch {
    /* already stopped */
  }
  await audio.close();
  request.signal.removeEventListener('abort', onAbort);
  if (aborted) throw new Error('Render cancelled.');
  const blob = new Blob(chunks, { type: mime });
  if (blob.size < 800) throw new Error('The recording was empty. Try the chapter render again.');
  return { blob, ext };
}

function drawAt(context: CanvasRenderingContext2D, request: RenderRequest, entries: TimelineEntry[], elapsed: number) {
  let start = 0;
  let chosen = entries[entries.length - 1];
  let index = Math.max(0, entries.length - 1);
  for (let entryIndex = 0; entryIndex < entries.length; entryIndex += 1) {
    const entry = entries[entryIndex];
    if (!entry) continue;
    if (elapsed < start + entry.duration || entryIndex === entries.length - 1) {
      chosen = entry;
      index = entryIndex;
      break;
    }
    start += entry.duration;
  }
  if (!chosen) return;
  const sectionTime = Math.min(chosen.duration, Math.max(0, elapsed - start));
  drawFrame(context, {
    channelId: request.channelId,
    section: chosen.section,
    sectionTime,
    sectionDuration: chosen.duration,
    image: request.images[chosen.section.id] ?? null,
    captionsOn: request.captionsOn,
    captionSize: request.captionSize,
    chapterIndex: index,
    chapterCount: entries.length,
  });
}

export const RENDER_SIZE = { width: FRAME_WIDTH, height: FRAME_HEIGHT };
