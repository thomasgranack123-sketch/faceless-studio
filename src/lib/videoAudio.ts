import type { ChannelId } from '../types';

export interface BedHandle {
  stop: () => void;
}

export function startBed(context: AudioContext, channelId: ChannelId, outputs: AudioNode[], volume: number): BedHandle {
  const master = context.createGain();
  master.gain.value = Math.max(0, Math.min(1, volume)) * 0.22;
  for (const output of outputs) master.connect(output);
  const oscillators: OscillatorNode[] = [];
  const timers: number[] = [];

  const addOscillator = (frequency: number, type: OscillatorType, gainValue: number) => {
    const oscillator = context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    const gain = context.createGain();
    gain.gain.value = gainValue;
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start();
    oscillators.push(oscillator);
    return oscillator;
  };

  if (channelId === 'history') {
    addOscillator(110, 'sine', 0.55);
    addOscillator(164.8, 'sine', 0.28);
    addOscillator(220, 'triangle', 0.08);
  } else if (channelId === 'politics') {
    const voice = addOscillator(98, 'sine', 0.45);
    const lfo = context.createOscillator();
    lfo.frequency.value = 1.1;
    const depth = context.createGain();
    depth.gain.value = 18;
    lfo.connect(depth);
    depth.connect(voice.frequency);
    lfo.start();
    oscillators.push(lfo);
  } else if (channelId === 'kids') {
    const notes = [523.25, 587.33, 659.25, 783.99, 659.25, 523.25];
    let step = 0;
    const timer = window.setInterval(() => {
      const oscillator = context.createOscillator();
      oscillator.type = 'sine';
      oscillator.frequency.value = notes[step % notes.length] ?? 523;
      const gain = context.createGain();
      const now = context.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.35, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start(now);
      oscillator.stop(now + 0.3);
      step += 1;
    }, 420);
    timers.push(timer);
  } else {
    addOscillator(82.4, 'sawtooth', 0.12);
    addOscillator(123.5, 'triangle', 0.2);
    addOscillator(246.9, 'sine', 0.08);
  }

  let stopped = false;
  return {
    stop() {
      if (stopped) return;
      stopped = true;
      for (const timer of timers) window.clearInterval(timer);
      for (const oscillator of oscillators) {
        try {
          oscillator.stop();
        } catch {
          /* already stopped */
        }
      }
      try {
        master.disconnect();
      } catch {
        /* already disconnected */
      }
    },
  };
}

export async function decodeDataUrl(context: AudioContext, dataUrl: string): Promise<AudioBuffer> {
  const response = await fetch(dataUrl);
  const bytes = await response.arrayBuffer();
  return context.decodeAudioData(bytes.slice(0));
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.readAsDataURL(blob);
  });
}

export async function synthesizeSpeech(options: {
  provider: 'openai' | 'elevenlabs';
  apiKey: string;
  voice: string;
  text: string;
}): Promise<string> {
  const key = options.apiKey.trim();
  if (!key) throw new Error('Add a voice API key first.');
  const text = options.text.trim();
  if (!text) throw new Error('This chapter has no narration to speak.');
  if (options.provider === 'openai') {
    const response = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'tts-1',
        voice: options.voice.trim() || 'nova',
        input: text.slice(0, 4000),
      }),
    });
    if (!response.ok) throw new Error(await providerError(response));
    return blobToDataUrl(await response.blob());
  }
  const voiceId = options.voice.trim() || '21m00Tcm4TlvDq8ikWAM';
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({ text: text.slice(0, 4000), model_id: 'eleven_multilingual_v2' }),
  });
  if (!response.ok) throw new Error(await providerError(response));
  return blobToDataUrl(await response.blob());
}

async function providerError(response: Response): Promise<string> {
  const detail = (await response.text().catch(() => '')).replace(/\s+/g, ' ').slice(0, 160);
  if (response.status === 401) return 'The voice provider rejected that API key.';
  return `Voice provider returned ${response.status}${detail ? `: ${detail}` : ''}. The key stays in this browser.`;
}
