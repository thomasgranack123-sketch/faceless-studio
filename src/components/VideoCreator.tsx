import { useEffect, useMemo, useRef, useState } from 'react';
import { CHANNELS } from '../content';
import { decodeDataUrl, blobToDataUrl, startBed, synthesizeSpeech } from '../lib/videoAudio';
import type { BedHandle } from '../lib/videoAudio';
import { drawFrame, FRAME_HEIGHT, FRAME_WIDTH } from '../lib/videoDraw';
import { renderTimeline } from '../lib/videoRender';
import { compressImage, slugify } from '../lib/script';
import { buildTimeline, entryAt, formatClock } from '../lib/videoTimeline';
import type { TimelineEntry } from '../lib/videoTimeline';
import { emptyClip, loadVideoSettings, saveVideoSettings } from '../lib/videoSettings';
import type { ChapterMedia, VideoSettings } from '../lib/videoSettings';
import type { Project } from '../types';

const BACKDROP: Record<Project['channelId'], string> = {
  history: 'linear-gradient(145deg, #2a1a0c, #6b3a1f 55%, #120c09)',
  politics: 'linear-gradient(180deg, #151c27, #07090d)',
  kids: 'linear-gradient(135deg, #67e8f9, #fde68a 50%, #86efac)',
  gaming: 'linear-gradient(160deg, #14081f, #07010f)',
};

export function VideoCreator({ project }: { project: Project }) {
  const [settings, setSettings] = useState<VideoSettings>(() => loadVideoSettings(project.id));
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [audioSeconds, setAudioSeconds] = useState<Record<string, number>>({});
  const [rendering, setRendering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [notice, setNotice] = useState('');
  const [output, setOutput] = useState<{ url: string; ext: 'mp4' | 'webm' } | null>(null);
  const [recording, setRecording] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const buffersRef = useRef<Record<string, AudioBuffer>>({});
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const timeRef = useRef(0);
  const playingRef = useRef(false);
  const tokenRef = useRef(0);
  const rafRef = useRef(0);
  const bedRef = useRef<BedHandle | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const renderingRef = useRef(false);
  const recorderRef = useRef<{ recorder: MediaRecorder; stream: MediaStream; chunks: Blob[] } | null>(null);
  const entriesRef = useRef<TimelineEntry[]>([]);

  const skipSave = useRef(true);

  useEffect(() => {
    skipSave.current = true;
    setSettings(loadVideoSettings(project.id));
    setTime(0);
    timeRef.current = 0;
    setOutput(null);
    setNotice('');
  }, [project.id]);

  useEffect(() => {
    if (skipSave.current) {
      skipSave.current = false;
      return;
    }
    const result = saveVideoSettings(project.id, settings);
    if (!result.ok) setNotice('This browser ran out of room for that media. It still works until you reload.');
  }, [project.id, settings]);

  useEffect(() => {
    const load = () => setVoices(window.speechSynthesis?.getVoices() ?? []);
    load();
    window.speechSynthesis?.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis?.removeEventListener('voiceschanged', load);
  }, []);

  const entries = useMemo(
    () => buildTimeline(project, settings.rate, audioSeconds),
    [project, settings.rate, audioSeconds],
  );
  const total = entries.reduce((sum, entry) => sum + entry.duration, 0);
  entriesRef.current = entries;
  const current = entryAt(entries, Math.min(time, Math.max(0, total - 0.001))) ?? entries[0] ?? null;

  useEffect(() => {
    const urls = project.sections
      .map((section) => ({ id: section.id, url: settings.clips[section.id]?.audioDataUrl ?? '' }))
      .filter((item) => item.url);
    if (urls.length === 0) {
      setAudioSeconds({});
      buffersRef.current = {};
      return;
    }
    let cancel = false;
    const context = new AudioContext();
    void (async () => {
      const durations: Record<string, number> = {};
      const buffers: Record<string, AudioBuffer> = {};
      for (const item of urls) {
        try {
          const buffer = await decodeDataUrl(context, item.url);
          if (cancel) return;
          durations[item.id] = buffer.duration;
          buffers[item.id] = buffer;
        } catch {
          /* skip undecodable audio */
        }
      }
      if (!cancel) {
        setAudioSeconds(durations);
        buffersRef.current = buffers;
      }
      await context.close().catch(() => undefined);
    })();
    return () => {
      cancel = true;
      void context.close().catch(() => undefined);
    };
  }, [project.sections, settings.clips]);

  useEffect(() => {
    for (const section of project.sections) {
      const url = settings.clips[section.id]?.imageDataUrl;
      if (!url) {
        delete imagesRef.current[section.id];
        continue;
      }
      if (imagesRef.current[section.id]?.src === url) continue;
      const image = new Image();
      image.onload = () => {
        imagesRef.current[section.id] = image;
        paint(timeRef.current);
      };
      image.src = url;
    }
  }, [project.sections, settings.clips]);

  const paint = (globalTime: number) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const timeline = entriesRef.current;
    const entry = entryAt(timeline, Math.min(globalTime, Math.max(0, timeline.reduce((sum, item) => sum + item.duration, 0) - 0.001)));
    if (!context || !entry) return;
    const index = timeline.indexOf(entry);
    drawFrame(context, {
      channelId: project.channelId,
      section: entry.section,
      sectionTime: Math.max(0, globalTime - entry.start),
      sectionDuration: entry.duration,
      image: imagesRef.current[entry.section.id] ?? null,
      captionsOn: settings.captions,
      captionSize: settings.captionSize,
      chapterIndex: Math.max(0, index),
      chapterCount: timeline.length,
    });
  };

  useEffect(() => {
    if (playingRef.current || renderingRef.current) return;
    paint(timeRef.current);
  });

  useEffect(() => {
    return () => {
      tokenRef.current += 1;
      window.speechSynthesis?.cancel();
      bedRef.current?.stop();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      abortRef.current?.abort();
    };
  }, []);

  const stopPlayback = () => {
    tokenRef.current += 1;
    playingRef.current = false;
    setPlaying(false);
    window.speechSynthesis?.cancel();
    bedRef.current?.stop();
    bedRef.current = null;
    try {
      sourceRef.current?.stop();
    } catch {
      /* already stopped */
    }
    sourceRef.current = null;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  };

  const ensureContext = async () => {
    if (!audioRef.current || audioRef.current.state === 'closed') audioRef.current = new AudioContext();
    if (audioRef.current.state === 'suspended') await audioRef.current.resume();
    return audioRef.current;
  };

  const runSection = async (globalTime: number, token: number) => {
    if (tokenRef.current !== token) return;
    const timeline = entriesRef.current;
    const timelineTotal = timeline.reduce((sum, entry) => sum + entry.duration, 0);
    const entry = entryAt(timeline, Math.min(globalTime, Math.max(0, timelineTotal - 0.001)));
    if (!entry) return;
    const offset = Math.max(0, Math.min(entry.duration - 0.05, globalTime - entry.start));
    const started = performance.now();
    let lastUi = 0;
    let finished = false;
    const buffer = buffersRef.current[entry.section.id];
    const finish = () => {
      if (finished || tokenRef.current !== token) return;
      finished = true;
      const nextStart = entry.start + entry.duration;
      if (nextStart >= timelineTotal - 0.05) {
        timeRef.current = timelineTotal;
        setTime(timelineTotal);
        paint(timelineTotal);
        stopPlayback();
        return;
      }
      void runSection(nextStart, token);
    };
    const tick = () => {
      if (tokenRef.current !== token) return;
      const elapsed = offset + (performance.now() - started) / 1000;
      const nextTime = entry.start + Math.min(entry.duration, elapsed);
      timeRef.current = nextTime;
      paint(nextTime);
      if (performance.now() - lastUi > 120) {
        lastUi = performance.now();
        setTime(nextTime);
      }
      if (!buffer && elapsed >= entry.duration && !window.speechSynthesis?.speaking) {
        finish();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    if (buffer) {
      const context = await ensureContext();
      if (tokenRef.current !== token) return;
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(context.destination);
      source.onended = () => {
        if (tokenRef.current === token) finish();
      };
      source.start(0, Math.min(offset, Math.max(0, buffer.duration - 0.05)));
      sourceRef.current = source;
    } else if (entry.section.voiceover.trim() && window.speechSynthesis) {
      const utterance = new SpeechSynthesisUtterance(entry.section.voiceover);
      utterance.rate = settings.rate;
      const voice = voices.find((item) => item.voiceURI === settings.voiceURI);
      if (voice) utterance.voice = voice;
      utterance.onend = () => {
        if (tokenRef.current === token) finish();
      };
      utterance.onerror = () => {
        if (tokenRef.current === token) finish();
      };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
    rafRef.current = requestAnimationFrame(tick);
  };

  const play = async () => {
    if (renderingRef.current) return;
    stopPlayback();
    const token = tokenRef.current;
    const context = await ensureContext();
    if (tokenRef.current !== token) return;
    if (settings.music) bedRef.current = startBed(context, project.channelId, [context.destination], settings.musicVolume);
    playingRef.current = true;
    setPlaying(true);
    const start = timeRef.current >= total - 0.08 ? 0 : timeRef.current;
    if (start === 0) {
      timeRef.current = 0;
      setTime(0);
    }
    await runSection(start, token);
  };

  const seek = (next: number) => {
    stopPlayback();
    const clamped = Math.max(0, Math.min(total, next));
    timeRef.current = clamped;
    setTime(clamped);
    paint(clamped);
  };

  const updateClip = (sectionId: string, patch: Partial<ChapterMedia>) => {
    setSettings((current) => {
      const previous = current.clips[sectionId] ?? emptyClip();
      return { ...current, clips: { ...current.clips, [sectionId]: { ...previous, ...patch } } };
    });
  };

  const render = async (scope: 'all' | 'chapter') => {
    if (renderingRef.current || !canvasRef.current) return;
    stopPlayback();
    const timeline = entriesRef.current;
    const chosen = scope === 'chapter' ? [entryAt(timeline, timeRef.current) ?? timeline[0]].filter((entry): entry is TimelineEntry => Boolean(entry)) : timeline;
    if (chosen.length === 0) return;
    const controller = new AbortController();
    abortRef.current = controller;
    renderingRef.current = true;
    setRendering(true);
    setProgress(0);
    setNotice('');
    try {
      const result = await renderTimeline({
        canvas: canvasRef.current,
        entries: chosen,
        channelId: project.channelId,
        captionsOn: settings.captions,
        captionSize: settings.captionSize,
        images: imagesRef.current,
        audioBuffers: buffersRef.current,
        music: settings.music,
        musicVolume: settings.musicVolume,
        onProgress: setProgress,
        signal: controller.signal,
      });
      const url = URL.createObjectURL(result.blob);
      setOutput({ url, ext: result.ext });
      const link = document.createElement('a');
      link.href = url;
      link.download = `${slugify(project.title)}.${result.ext}`;
      link.click();
      setNotice(`Downloaded ${link.download}.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not render the video.';
      if (message !== 'Render cancelled.') setNotice(message);
      else setNotice('Render cancelled.');
    } finally {
      renderingRef.current = false;
      setRendering(false);
      paint(timeRef.current);
    }
  };

  const section = current?.section;
  const clip = section ? (settings.clips[section.id] ?? emptyClip()) : emptyClip();

  return (
    <div data-testid="video-creator" className="grid min-h-0 flex-1 xl:grid-cols-[minmax(0,1fr)_340px] xl:overflow-hidden">
      <div className="min-h-0 space-y-3 overflow-y-auto px-4 py-4 md:px-6">
        <canvas
          ref={canvasRef}
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          data-testid="video-canvas"
          className="aspect-video w-full rounded-2xl bg-black"
          aria-label="Video preview"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="btn btn-sm btn-primary" data-testid="video-play" onClick={() => void play()} disabled={rendering}>
            Play Preview
          </button>
          <button type="button" className="btn btn-sm" data-testid="video-pause" onClick={stopPlayback} disabled={!playing}>
            Pause
          </button>
          <button type="button" className="btn btn-sm" data-testid="video-restart" onClick={() => seek(0)}>
            Restart
          </button>
          <span className="nums text-sm text-[var(--muted)]" data-testid="video-clock">
            {formatClock(time)} / {formatClock(total)}
          </span>
          <label className="ml-auto flex items-center gap-2 text-xs text-[var(--muted)]">
            <input
              type="checkbox"
              checked={settings.captions}
              data-testid="captions-toggle"
              onChange={(event) => setSettings((current) => ({ ...current, captions: event.target.checked }))}
            />
            Captions
          </label>
          <select
            className="control w-auto py-1 text-xs"
            data-testid="caption-size"
            aria-label="Caption size"
            value={settings.captionSize}
            onChange={(event) => setSettings((current) => ({ ...current, captionSize: event.target.value === 'large' ? 'large' : 'medium' }))}
          >
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </div>
        <input
          data-testid="video-scrubber"
          className="w-full"
          type="range"
          min={0}
          max={Math.max(total, 0.1)}
          step={0.1}
          value={Math.min(time, total)}
          aria-label="Timeline"
          onChange={(event) => seek(Number(event.target.value))}
        />
        <div className="flex gap-2 overflow-x-auto pb-2" data-testid="video-chapters">
          {entries.map((entry, index) => {
            const active = current?.section.id === entry.section.id;
            const image = settings.clips[entry.section.id]?.imageDataUrl;
            return (
              <button
                key={entry.section.id}
                type="button"
                data-testid={`chapter-jump-${entry.section.id}`}
                onClick={() => seek(entry.start)}
                className="w-36 shrink-0 rounded-xl border p-1 text-left"
                style={{ borderColor: active ? CHANNELS[project.channelId].accent : 'var(--line)' }}
              >
                <span
                  className="block aspect-video rounded-lg bg-cover bg-center"
                  style={{ background: image ? `center / cover no-repeat url("${image}")` : BACKDROP[project.channelId] }}
                />
                <span className="mt-1 block truncate text-xs font-semibold">{index + 1}. {entry.section.title}</span>
                <span className="nums text-[11px] text-[var(--muted)]">{formatClock(entry.duration)}</span>
              </button>
            );
          })}
        </div>
      </div>
      <aside className="min-h-0 space-y-4 overflow-y-auto border-[var(--line)] px-4 py-4 xl:border-l">
        <div>
          <p className="kicker">Preview voice</p>
          <h2 className="font-serif text-2xl">Watch and hear it</h2>
        </div>
        <label className="block">
          <span className="lbl">Browser voice</span>
          <select
            className="control fill"
            data-testid="preview-voice"
            value={settings.voiceURI}
            onChange={(event) => setSettings((current) => ({ ...current, voiceURI: event.target.value }))}
          >
            <option value="">Default voice</option>
            {voices.map((voice) => (
              <option key={voice.voiceURI} value={voice.voiceURI}>
                {voice.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs text-[var(--muted)]">
          Speed {settings.rate.toFixed(2)}x
          <input
            data-testid="speech-rate"
            className="mt-1 w-full"
            type="range"
            min={0.85}
            max={1.35}
            step={0.05}
            value={settings.rate}
            onChange={(event) => setSettings((current) => ({ ...current, rate: Number(event.target.value) }))}
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            data-testid="music-toggle"
            checked={settings.music}
            onChange={(event) => setSettings((current) => ({ ...current, music: event.target.checked }))}
          />
          Background music
        </label>
        <label className="block text-xs text-[var(--muted)]">
          Music volume
          <input
            className="mt-1 w-full"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={settings.musicVolume}
            onChange={(event) => setSettings((current) => ({ ...current, musicVolume: Number(event.target.value) }))}
          />
        </label>
        {section ? (
          <div className="space-y-2 rounded-xl border border-[var(--line)] p-3" data-testid="chapter-media">
            <p className="text-sm font-semibold">{section.title}</p>
            <label className="btn btn-sm cursor-pointer">
              Upload image
              <input
                className="hidden"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = '';
                  if (!file) return;
                  void compressImage(file)
                    .then((imageDataUrl) => updateClip(section.id, { imageDataUrl }))
                    .catch(() => setNotice('Could not read that image.'));
                }}
              />
            </label>
            <button
              type="button"
              className="btn btn-sm"
              disabled={!clip.imageDataUrl}
              onClick={() => {
                if (!clip.imageDataUrl) return;
                setSettings((current) => {
                  const clips = { ...current.clips };
                  for (const item of project.sections) {
                    const previous = clips[item.id] ?? emptyClip();
                    clips[item.id] = { ...previous, imageDataUrl: clip.imageDataUrl };
                  }
                  return { ...current, clips };
                });
              }}
            >
              Use image on every chapter
            </button>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-sm"
                data-testid="record-mic"
                onClick={() => {
                  if (recording) {
                    recorderRef.current?.recorder.stop();
                    return;
                  }
                  void navigator.mediaDevices
                    .getUserMedia({ audio: true })
                    .then((stream) => {
                      const chunks: Blob[] = [];
                      const recorder = new MediaRecorder(stream);
                      recorder.ondataavailable = (event) => {
                        if (event.data.size > 0) chunks.push(event.data);
                      };
                      recorder.onstop = () => {
                        stream.getTracks().forEach((track) => track.stop());
                        setRecording(false);
                        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
                        void blobToDataUrl(blob).then((audioDataUrl) => updateClip(section.id, { audioDataUrl, audioLabel: 'Mic recording' }));
                      };
                      recorderRef.current = { recorder, stream, chunks };
                      recorder.start();
                      setRecording(true);
                    })
                    .catch(() => setNotice('Microphone permission was blocked.'));
                }}
              >
                {recording ? 'Stop recording' : 'Record voiceover'}
              </button>
              <label className="btn btn-sm cursor-pointer">
                Upload audio
                <input
                  className="hidden"
                  data-testid="upload-audio"
                  type="file"
                  accept="audio/mpeg,audio/wav,audio/webm,audio/mp4,.mp3,.wav"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    event.target.value = '';
                    if (!file) return;
                    if (file.size > 8_000_000) {
                      setNotice('Keep audio under 8 MB so this browser can store it.');
                      return;
                    }
                    void blobToDataUrl(file).then((audioDataUrl) => updateClip(section.id, { audioDataUrl, audioLabel: file.name }));
                  }}
                />
              </label>
            </div>
            <p className="text-xs text-[var(--muted)]">{clip.audioLabel || 'No recorded or uploaded audio on this chapter yet.'}</p>
          </div>
        ) : null}
        <div className="space-y-2 rounded-xl border border-[var(--line)] p-3" data-testid="voice-settings">
          <p className="text-sm font-semibold">AI voiceover</p>
          <select
            className="control fill"
            data-testid="tts-provider"
            value={settings.ttsProvider}
            onChange={(event) => {
              const ttsProvider = event.target.value === 'elevenlabs' ? 'elevenlabs' : 'openai';
              setSettings((current) => ({
                ...current,
                ttsProvider,
                ttsVoice: ttsProvider === 'elevenlabs' ? '21m00Tcm4TlvDq8ikWAM' : 'nova',
              }));
            }}
          >
            <option value="openai">OpenAI TTS</option>
            <option value="elevenlabs">ElevenLabs</option>
          </select>
          <input
            className="control"
            data-testid="tts-voice"
            aria-label="TTS voice"
            value={settings.ttsVoice}
            onChange={(event) => setSettings((current) => ({ ...current, ttsVoice: event.target.value }))}
          />
          <input
            className="control"
            data-testid="tts-key"
            type="password"
            autoComplete="off"
            placeholder="API key"
            aria-label="Voice API key"
            value={settings.ttsKey}
            onChange={(event) => setSettings((current) => ({ ...current, ttsKey: event.target.value }))}
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-sm"
              disabled={!section}
              onClick={() => {
                if (!section) return;
                void synthesizeSpeech({
                  provider: settings.ttsProvider,
                  apiKey: settings.ttsKey,
                  voice: settings.ttsVoice,
                  text: section.voiceover,
                })
                  .then((audioDataUrl) => updateClip(section.id, { audioDataUrl, audioLabel: 'AI voiceover' }))
                  .catch((error: unknown) => setNotice(error instanceof Error ? error.message : 'Could not generate voiceover.'));
              }}
            >
              Generate this chapter
            </button>
            <button type="button" className="btn btn-sm btn-danger" data-testid="clear-tts-key" onClick={() => setSettings((current) => ({ ...current, ttsKey: '' }))}>
              Clear key
            </button>
          </div>
          <p className="text-xs leading-relaxed text-[var(--muted)]">The voice key stays in this browser and is sent only to the provider you choose.</p>
        </div>
        <div className="space-y-2 rounded-xl border border-[var(--line)] p-3" data-testid="export-panel">
          <p className="text-sm font-semibold">Export</p>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Live Preview uses your browser’s built-in voice, while the downloaded video file includes any recorded mic voiceover, uploaded audio, optional AI TTS voiceover, and/or background music.
          </p>
          {rendering ? (
            <>
              <div className="h-2 overflow-hidden rounded-full" style={{ background: 'color-mix(in oklab, var(--ink) 12%, transparent)' }}>
                <div data-testid="render-progress" className="h-full" style={{ width: `${Math.round(progress * 100)}%`, background: CHANNELS[project.channelId].accent }} />
              </div>
              <button type="button" className="btn btn-sm btn-danger" data-testid="render-cancel" onClick={() => abortRef.current?.abort()}>
                Cancel
              </button>
            </>
          ) : (
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn btn-sm btn-primary" data-testid="render-video" onClick={() => void render('all')}>
                Render & Download Video
              </button>
              <button type="button" className="btn btn-sm" data-testid="render-chapter" onClick={() => void render('chapter')}>
                Render Current Chapter
              </button>
            </div>
          )}
          {notice ? <p className="text-xs">{notice}</p> : null}
          {output ? (
            <video key={output.url} data-testid="rendered-video" className="aspect-video w-full rounded-lg" controls playsInline src={output.url} />
          ) : null}
        </div>
      </aside>
    </div>
  );
}
