import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { estimateSeconds, formatRuntime, projectWordCount, uid } from '../lib/script';
import {
  defaultModel,
  loadAiSettings,
  runInstruction,
  saveAiSettings,
} from '../lib/aiRemote';
import type { AiProvider, AiSettings } from '../lib/aiRemote';
import { useStudio } from '../store';
import type { Project } from '../types';

const CHIPS: { id: string; label: string; instruction: string }[] = [
  { id: 'expand', label: 'Expand to 8+ min', instruction: 'Expand to 8+ min' },
  { id: 'hook', label: 'Rewrite hook', instruction: 'Rewrite hook' },
  { id: 'chapter', label: 'Add a chapter', instruction: 'Add a chapter' },
  { id: 'cues', label: 'Fill visual & audio cues', instruction: 'Fill visual & audio cues' },
  { id: 'titles', label: 'Generate title ideas', instruction: 'Generate title ideas' },
];

interface SpeechResultLike {
  readonly isFinal: boolean;
  readonly 0: { transcript: string };
}

interface SpeechEventLike extends Event {
  readonly resultIndex: number;
  readonly results: ArrayLike<SpeechResultLike>;
}

interface SpeechRec {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

function speechCtor(): (new () => SpeechRec) | null {
  const host = window as unknown as {
    SpeechRecognition?: new () => SpeechRec;
    webkitSpeechRecognition?: new () => SpeechRec;
  };
  return host.SpeechRecognition ?? host.webkitSpeechRecognition ?? null;
}

interface LogItem {
  id: string;
  summary: string;
  tone: 'ok' | 'error';
}

export function AiAssistant({ project, onClose }: { project: Project; onClose: () => void }) {
  const { replaceProject } = useStudio();
  const [instruction, setInstruction] = useState('');
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<AiSettings>(() => loadAiSettings());
  const [undoStack, setUndoStack] = useState<Project[]>([]);
  const [log, setLog] = useState<LogItem[]>([]);
  const recognition = useRef<SpeechRec | null>(null);
  const voiceSupported = speechCtor() !== null;
  const words = projectWordCount(project.sections);
  const runtime = formatRuntime(estimateSeconds(words, project.wpm));

  useEffect(() => {
    setUndoStack([]);
    setLog([]);
    setInstruction('');
  }, [project.id]);

  useEffect(() => {
    return () => recognition.current?.stop();
  }, []);

  const pushLog = (summary: string, tone: LogItem['tone']) => {
    setLog((items) => [{ id: uid(), summary, tone }, ...items].slice(0, 8));
  };

  const persistSettings = (next: AiSettings) => {
    setSettings(next);
    saveAiSettings(next);
  };

  const run = async (text: string) => {
    const cleaned = text.trim();
    if (!cleaned || busy) return;
    setBusy(true);
    const snapshot = structuredClone(project);
    try {
      const result = await runInstruction(project, cleaned, settings);
      const changed = JSON.stringify(result.project.sections) !== JSON.stringify(project.sections)
        || JSON.stringify(result.project.variants) !== JSON.stringify(project.variants)
        || result.project.logline !== project.logline;
      if (!changed) {
        pushLog(result.summary, 'ok');
        return;
      }
      setUndoStack((stack) => [snapshot, ...stack].slice(0, 20));
      replaceProject(result.project);
      pushLog(result.summary, 'ok');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'The assistant could not apply that edit.';
      pushLog(message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const toggleMic = () => {
    const Ctor = speechCtor();
    if (!Ctor) return;
    if (listening && recognition.current) {
      recognition.current.stop();
      setListening(false);
      return;
    }
    const session = new Ctor();
    recognition.current = session;
    session.lang = 'en-US';
    session.interimResults = true;
    session.continuous = false;
    session.onresult = (event) => {
      let transcript = '';
      for (let index = 0; index < event.results.length; index += 1) {
        transcript += event.results[index]?.[0]?.transcript ?? '';
      }
      setInstruction(transcript.trim());
    };
    session.onerror = () => setListening(false);
    session.onend = () => setListening(false);
    setListening(true);
    try {
      session.start();
    } catch {
      setListening(false);
    }
  };

  const undo = () => {
    const previous = undoStack[0];
    if (!previous) return;
    replaceProject(previous);
    setUndoStack((stack) => stack.slice(1));
    pushLog('Undid the last AI edit.', 'ok');
  };

  return (
    <aside data-testid="ai-assistant-panel" className="flex min-h-0 flex-col overflow-y-auto border-[var(--line)] bg-[var(--surface)] px-4 py-4 md:px-5 xl:border-l">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="kicker">Assistant</p>
          <h2 className="font-serif text-2xl">AI Assistant</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Talk or type. Edits land on this project. Now {runtime} · {words.toLocaleString('en-US')} words.
          </p>
        </div>
        <button type="button" className="btn btn-sm" onClick={onClose}>
          Close
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            className="chip"
            data-testid={`ai-chip-${chip.id}`}
            disabled={busy}
            onClick={() => {
              setInstruction(chip.instruction);
              void run(chip.instruction);
            }}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <form
        className="mt-3 space-y-2"
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          void run(instruction);
        }}
      >
        <label className="block">
          <span className="lbl">Instruction</span>
          <textarea
            data-testid="ai-instruction"
            className="control"
            rows={4}
            placeholder="Make the hook sharper, or say it with the mic."
            value={instruction}
            onChange={(event) => setInstruction(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                void run(instruction);
              }
            }}
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-sm"
            data-testid="ai-mic"
            data-listening={listening ? 'true' : 'false'}
            aria-pressed={listening}
            disabled={!voiceSupported}
            onClick={toggleMic}
          >
            {listening ? 'Listening…' : 'Microphone'}
          </button>
          <button type="submit" className="btn btn-sm btn-primary" data-testid="ai-run" disabled={busy || !instruction.trim()}>
            {busy ? 'Working…' : 'Run'}
          </button>
          <button type="button" className="btn btn-sm" data-testid="ai-undo" disabled={undoStack.length === 0 || busy} onClick={undo}>
            Undo last AI change
          </button>
        </div>
        {voiceSupported ? (
          listening ? <p className="text-xs" style={{ color: 'var(--warn)' }}>Listening. Speak the edit, then press Run.</p> : null
        ) : (
          <p data-testid="ai-voice-note" className="text-xs text-[var(--muted)]">
            This browser can’t use the microphone. Type the instruction and it will run the same way.
          </p>
        )}
      </form>

      <section className="mt-4" data-testid="ai-log">
        <p className="lbl">What changed</p>
        {log.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">No AI edits yet on this project.</p>
        ) : (
          <ul className="space-y-2">
            {log.map((item) => (
              <li key={item.id} className="rounded-xl border border-[var(--line)] px-3 py-2 text-sm" style={{ color: item.tone === 'error' ? 'var(--danger)' : 'inherit' }}>
                {item.summary}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-4 rounded-2xl border border-[var(--line)] p-3" data-testid="ai-settings">
        <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => setSettingsOpen((open) => !open)} aria-expanded={settingsOpen}>
          <span>
            <span className="lbl mb-0">AI settings</span>
            <span className="block text-sm font-semibold">{settings.mode === 'builtin' ? 'Built-in Smart Mode' : 'Connected key'}</span>
          </span>
          <span className="text-xs text-[var(--muted)]">{settingsOpen ? 'Hide' : 'Edit'}</span>
        </button>
        {settingsOpen ? (
          <div className="mt-3 space-y-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="chip"
                data-testid="ai-mode-builtin"
                aria-pressed={settings.mode === 'builtin'}
                onClick={() => persistSettings({ ...settings, mode: 'builtin' })}
              >
                Built-in Smart Mode
              </button>
              <button
                type="button"
                className="chip"
                data-testid="ai-mode-byok"
                aria-pressed={settings.mode === 'byok'}
                onClick={() => persistSettings({ ...settings, mode: 'byok' })}
              >
                Connect AI Key
              </button>
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Built-in Smart Mode works immediately. No key, no server. It rewrites this project in the browser using the channel’s rules.
            </p>
            {settings.mode === 'byok' ? (
              <div className="space-y-3">
                <label className="block">
                  <span className="lbl">Provider</span>
                  <select
                    data-testid="ai-provider"
                    className="control fill"
                    value={settings.provider}
                    onChange={(event) => persistSettings({ ...settings, provider: event.target.value as AiProvider })}
                  >
                    <option value="xai">xAI Grok</option>
                    <option value="openai">OpenAI</option>
                    <option value="custom">Custom OpenAI-compatible URL</option>
                  </select>
                </label>
                {settings.provider === 'custom' ? (
                  <label className="block">
                    <span className="lbl">Chat completions URL</span>
                    <input
                      data-testid="ai-custom-url"
                      className="control"
                      placeholder="https://example.com/v1/chat/completions"
                      value={settings.customUrl}
                      onChange={(event) => persistSettings({ ...settings, customUrl: event.target.value })}
                    />
                  </label>
                ) : null}
                <label className="block">
                  <span className="lbl">Model</span>
                  <input
                    data-testid="ai-model"
                    className="control"
                    placeholder={defaultModel(settings.provider)}
                    value={settings.model}
                    onChange={(event) => persistSettings({ ...settings, model: event.target.value })}
                  />
                </label>
                <label className="block">
                  <span className="lbl">API key</span>
                  <input
                    data-testid="ai-api-key"
                    className="control"
                    type="password"
                    autoComplete="off"
                    value={settings.apiKey}
                    onChange={(event) => persistSettings({ ...settings, apiKey: event.target.value })}
                  />
                </label>
                <p className="text-xs leading-relaxed text-[var(--muted)]">
                  The key stays in this browser. It is sent only to the provider you choose, directly from this page. There is no Faceless Studio server. If the provider blocks browser requests, you’ll get a clear error and can switch back.
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  data-testid="ai-clear-key"
                  onClick={() => persistSettings({ ...settings, apiKey: '' })}
                >
                  Clear key
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </section>
    </aside>
  );
}
