import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { CHANNELS, adjacentStage } from './content';
import { buildProject } from './factories';
import { clampCount, clampWpm, downloadText, uid } from './lib/script';
import { createSampleState } from './sampleData';
import { loadState, normalizeState, saveState } from './storage';
import type {
  AppState,
  ChannelId,
  NewProjectInput,
  Project,
  ScriptSection,
  Stage,
  ThemeName,
  ThumbnailVariant,
  ViewMode,
} from './types';

type ProjectPatch = Partial<Pick<Project, 'title' | 'logline' | 'notes' | 'feedViews' | 'feedWhen' | 'stage' | 'wpm' | 'madeForKids'>>;

export type DialogState =
  | null
  | { type: 'create' }
  | { type: 'reset' }
  | { type: 'delete'; projectId: string };

interface Toast {
  id: string;
  message: string;
}

interface StudioApi {
  data: AppState;
  query: string;
  setQuery: (query: string) => void;
  navOpen: boolean;
  setNavOpen: (open: boolean) => void;
  dialog: DialogState;
  openDialog: (dialog: DialogState) => void;
  closeDialog: () => void;
  toasts: Toast[];
  dismissToast: (id: string) => void;
  activeProject: Project | null;
  setChannelFilter: (id: ChannelId | 'all') => void;
  setStageFilter: (stage: Stage | 'all') => void;
  setViewMode: (mode: ViewMode) => void;
  setTheme: (theme: ThemeName) => void;
  renameChannel: (id: ChannelId, name: string) => void;
  commitChannelName: (id: ChannelId) => void;
  setMilestone: (id: ChannelId, patch: { subscribers?: number; watchHours?: number }) => void;
  openProject: (id: string) => void;
  closeProject: () => void;
  createProject: (input: NewProjectInput) => void;
  updateProject: (id: string, patch: ProjectPatch) => void;
  moveProject: (id: string, stage: Stage) => void;
  deleteProject: (id: string) => void;
  updateSection: (
    projectId: string,
    sectionId: string,
    patch: Partial<Pick<ScriptSection, 'title' | 'voiceover' | 'visual' | 'audio'>>,
  ) => void;
  addChapter: (projectId: string) => void;
  removeSection: (projectId: string, sectionId: string) => void;
  moveSection: (projectId: string, sectionId: string, direction: -1 | 1) => void;
  insertHook: (projectId: string, text: string) => void;
  addVariant: (projectId: string) => void;
  updateVariant: (projectId: string, variantId: string, patch: Partial<Omit<ThumbnailVariant, 'id' | 'winner'>>) => void;
  removeVariant: (projectId: string, variantId: string) => void;
  setWinner: (projectId: string, variantId: string) => void;
  toggleCheck: (projectId: string, itemId: string) => void;
  replaceProject: (next: Project) => void;
  notify: (message: string) => void;
  exportJson: () => void;
  importJsonText: (text: string) => void;
  resetSample: () => void;
}

const StudioContext = createContext<StudioApi | null>(null);

function parseHash(hash: string): { channel: ChannelId | 'all' | null; videoId: string | null } {
  const video = /^#\/v\/([A-Za-z0-9-]+)$/.exec(hash);
  if (video?.[1]) return { channel: null, videoId: video[1] };
  const channel = /^#\/c\/(history|politics|kids|gaming)$/.exec(hash);
  if (channel?.[1]) return { channel: channel[1] as ChannelId, videoId: null };
  if (hash === '' || hash === '#' || hash === '#/') return { channel: 'all', videoId: null };
  return { channel: null, videoId: null };
}

function hashForChannel(channel: ChannelId | 'all'): string {
  return channel === 'all' ? '#/' : `#/c/${channel}`;
}

function setHash(next: string) {
  if (window.location.hash !== next) window.location.hash = next;
}

export function StudioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppState>(() => {
    const loaded = loadState() ?? createSampleState();
    const parsed = parseHash(window.location.hash);
    if (parsed.channel) return { ...loaded, channelFilter: parsed.channel };
    return loaded;
  });
  const [activeVideoId, setActiveVideoId] = useState<string | null>(() => parseHash(window.location.hash).videoId);
  const [query, setQuery] = useState('');
  const [navOpen, setNavOpen] = useState(false);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const saveErrorShown = useRef(false);

  const pushToast = useCallback((message: string) => {
    const id = uid();
    setToasts((current) => [...current, { id, message }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  useEffect(() => {
    const result = saveState(data);
    document.documentElement.className = data.theme;
    document.documentElement.style.colorScheme = data.theme;
    if (!result.ok && !saveErrorShown.current) {
      saveErrorShown.current = true;
      pushToast(result.error);
    }
    if (result.ok) saveErrorShown.current = false;
  }, [data, pushToast]);

  useEffect(() => {
    const sync = () => {
      const parsed = parseHash(window.location.hash);
      if (parsed.channel) {
        setData((current) =>
          current.channelFilter === parsed.channel ? current : { ...current, channelFilter: parsed.channel ?? 'all' },
        );
      }
      setActiveVideoId(parsed.videoId);
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDialog(null);
        setNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const activeProject = data.videos.find((project) => project.id === activeVideoId) ?? null;

  useEffect(() => {
    if (activeVideoId && !data.videos.some((project) => project.id === activeVideoId)) {
      setActiveVideoId(null);
      setHash(hashForChannel(data.channelFilter));
    }
  }, [activeVideoId, data.videos, data.channelFilter]);

  useEffect(() => {
    document.title = activeProject ? `${activeProject.title} · Faceless Studio` : 'Faceless Studio';
  }, [activeProject]);

  const editProject = useCallback((id: string, recipe: (project: Project) => Project) => {
    setData((current) => ({
      ...current,
      videos: current.videos.map((project) =>
        project.id === id ? { ...recipe(project), updatedAt: new Date().toISOString() } : project,
      ),
    }));
  }, []);

  const replaceProject = useCallback((next: Project) => {
    setData((current) => ({
      ...current,
      videos: current.videos.map((project) =>
        project.id === next.id
          ? { ...next, id: project.id, channelId: project.channelId, updatedAt: new Date().toISOString() }
          : project,
      ),
    }));
  }, []);

  const setChannelFilter = useCallback((id: ChannelId | 'all') => {
    setData((current) => ({ ...current, channelFilter: id }));
    setActiveVideoId(null);
    setNavOpen(false);
    setHash(hashForChannel(id));
  }, []);

  const setStageFilter = useCallback((stage: Stage | 'all') => {
    setData((current) => ({ ...current, stageFilter: stage }));
  }, []);

  const setViewMode = useCallback((mode: ViewMode) => {
    setData((current) => ({ ...current, viewMode: mode }));
  }, []);

  const setTheme = useCallback((theme: ThemeName) => {
    setData((current) => ({ ...current, theme }));
  }, []);

  const renameChannel = useCallback((id: ChannelId, name: string) => {
    setData((current) => ({
      ...current,
      channels: current.channels.map((channel) => (channel.id === id ? { ...channel, name: name.slice(0, 40) } : channel)),
    }));
  }, []);

  const commitChannelName = useCallback((id: ChannelId) => {
    setData((current) => ({
      ...current,
      channels: current.channels.map((channel) => {
        if (channel.id !== id) return channel;
        const trimmed = channel.name.trim();
        return { ...channel, name: trimmed || CHANNELS[id].defaultName };
      }),
    }));
  }, []);

  const setMilestone = useCallback((id: ChannelId, patch: { subscribers?: number; watchHours?: number }) => {
    setData((current) => ({
      ...current,
      channels: current.channels.map((channel) => {
        if (channel.id !== id) return channel;
        return {
          ...channel,
          subscribers: patch.subscribers === undefined ? channel.subscribers : clampCount(patch.subscribers),
          watchHours: patch.watchHours === undefined ? channel.watchHours : clampCount(patch.watchHours),
        };
      }),
    }));
  }, []);

  const openProject = useCallback((id: string) => {
    setActiveVideoId(id);
    setNavOpen(false);
    setHash(`#/v/${id}`);
  }, []);

  const closeProject = useCallback(() => {
    setActiveVideoId(null);
    setHash(hashForChannel(data.channelFilter));
  }, [data.channelFilter]);

  const createProject = useCallback(
    (input: NewProjectInput) => {
      const project = buildProject(input);
      setData((current) => ({ ...current, videos: [project, ...current.videos] }));
      setDialog(null);
      openProject(project.id);
      pushToast('Project created.');
    },
    [openProject, pushToast],
  );

  const updateProject = useCallback(
    (id: string, patch: ProjectPatch) => {
      editProject(id, (project) => {
        const next: Project = {
          ...project,
          ...patch,
          title: patch.title === undefined ? project.title : patch.title.slice(0, 140),
          logline: patch.logline === undefined ? project.logline : patch.logline.slice(0, 280),
          wpm: patch.wpm === undefined ? project.wpm : clampWpm(patch.wpm),
        };
        if (patch.madeForKids !== undefined) {
          next.checklist = project.checklist.map((item) =>
            item.id === 'coppa' ? { ...item, done: patch.madeForKids === true } : item,
          );
        }
        return next;
      });
    },
    [editProject],
  );

  const moveProject = useCallback(
    (id: string, stage: Stage) => {
      updateProject(id, { stage });
    },
    [updateProject],
  );

  const deleteProject = useCallback(
    (id: string) => {
      setData((current) => ({ ...current, videos: current.videos.filter((project) => project.id !== id) }));
      if (activeVideoId === id) {
        setActiveVideoId(null);
        setHash(hashForChannel(data.channelFilter));
      }
      setDialog(null);
      pushToast('Project deleted.');
    },
    [activeVideoId, data.channelFilter, pushToast],
  );

  const updateSection = useCallback(
    (projectId: string, sectionId: string, patch: Partial<Pick<ScriptSection, 'title' | 'voiceover' | 'visual' | 'audio'>>) => {
      editProject(projectId, (project) => ({
        ...project,
        sections: project.sections.map((section) => (section.id === sectionId ? { ...section, ...patch } : section)),
      }));
    },
    [editProject],
  );

  const addChapter = useCallback(
    (projectId: string) => {
      editProject(projectId, (project) => {
        const count = project.sections.filter((section) => section.kind === 'chapter').length + 1;
        const chapter: ScriptSection = {
          id: uid(),
          kind: 'chapter',
          title: `Chapter ${count}`,
          voiceover: '',
          visual: '',
          audio: '',
        };
        const outroIndex = project.sections.findIndex((section) => section.kind === 'outro');
        const sections = project.sections.slice();
        if (outroIndex === -1) sections.push(chapter);
        else sections.splice(outroIndex, 0, chapter);
        return { ...project, sections };
      });
    },
    [editProject],
  );

  const removeSection = useCallback(
    (projectId: string, sectionId: string) => {
      const project = data.videos.find((item) => item.id === projectId);
      if (!project) return;
      if (project.sections.length <= 1) {
        pushToast('A project needs at least one section.');
        return;
      }
      editProject(projectId, (current) => ({
        ...current,
        sections: current.sections.filter((section) => section.id !== sectionId),
      }));
    },
    [data.videos, editProject, pushToast],
  );

  const moveSection = useCallback(
    (projectId: string, sectionId: string, direction: -1 | 1) => {
      editProject(projectId, (project) => {
        const index = project.sections.findIndex((section) => section.id === sectionId);
        const target = index + direction;
        if (index < 0 || target < 0 || target >= project.sections.length) return project;
        const sections = project.sections.slice();
        const [item] = sections.splice(index, 1);
        if (!item) return project;
        sections.splice(target, 0, item);
        return { ...project, sections };
      });
    },
    [editProject],
  );

  const insertHook = useCallback(
    (projectId: string, text: string) => {
      editProject(projectId, (project) => {
        const hook = project.sections.find((section) => section.kind === 'hook');
        if (!hook) {
          const section: ScriptSection = {
            id: uid(),
            kind: 'hook',
            title: 'Hook',
            voiceover: text,
            visual: '',
            audio: '',
          };
          return { ...project, sections: [section, ...project.sections] };
        }
        const voiceover = hook.voiceover.trim() ? `${text}\n\n${hook.voiceover.trim()}` : text;
        return {
          ...project,
          sections: project.sections.map((section) => (section.id === hook.id ? { ...section, voiceover } : section)),
        };
      });
      pushToast('Inserted at the top of the hook.');
    },
    [editProject, pushToast],
  );

  const addVariant = useCallback(
    (projectId: string) => {
      const project = data.videos.find((item) => item.id === projectId);
      if (!project) return;
      if (project.variants.length >= 4) {
        pushToast('Four variants is the limit.');
        return;
      }
      const gradientId = CHANNELS[project.channelId].gradients[project.variants.length % 2] ?? 'ember';
      editProject(projectId, (current) => ({
        ...current,
        variants: [
          ...current.variants,
          {
            id: uid(),
            title: '',
            overlay: '',
            gradientId,
            imageDataUrl: null,
            duration: current.variants[0]?.duration || '12:00',
            winner: false,
          },
        ],
      }));
    },
    [data.videos, editProject, pushToast],
  );

  const updateVariant = useCallback(
    (projectId: string, variantId: string, patch: Partial<Omit<ThumbnailVariant, 'id' | 'winner'>>) => {
      editProject(projectId, (project) => ({
        ...project,
        variants: project.variants.map((variant) => (variant.id === variantId ? { ...variant, ...patch } : variant)),
      }));
    },
    [editProject],
  );

  const removeVariant = useCallback(
    (projectId: string, variantId: string) => {
      editProject(projectId, (project) => {
        if (project.variants.length <= 1) return project;
        const remaining = project.variants.filter((variant) => variant.id !== variantId);
        if (!remaining.some((variant) => variant.winner) && remaining[0]) remaining[0] = { ...remaining[0], winner: true };
        return { ...project, variants: remaining };
      });
    },
    [editProject],
  );

  const setWinner = useCallback(
    (projectId: string, variantId: string) => {
      editProject(projectId, (project) => ({
        ...project,
        variants: project.variants.map((variant) => ({ ...variant, winner: variant.id === variantId })),
      }));
    },
    [editProject],
  );

  const toggleCheck = useCallback(
    (projectId: string, itemId: string) => {
      editProject(projectId, (project) => {
        const item = project.checklist.find((entry) => entry.id === itemId);
        const done = item ? !item.done : false;
        return {
          ...project,
          madeForKids: itemId === 'coppa' ? done : project.madeForKids,
          checklist: project.checklist.map((entry) => (entry.id === itemId ? { ...entry, done } : entry)),
        };
      });
    },
    [editProject],
  );

  const exportJson = useCallback(() => {
    downloadText('faceless-studio-backup.json', JSON.stringify(data, null, 2), 'application/json');
    pushToast('Backup downloaded.');
  }, [data, pushToast]);

  const importJsonText = useCallback(
    (text: string) => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(text) as unknown;
      } catch {
        pushToast('That file is not valid JSON.');
        return;
      }
      const next = normalizeState(parsed);
      if (!next) {
        pushToast('That file is not a Faceless Studio backup.');
        return;
      }
      setData(next);
      setActiveVideoId(null);
      setDialog(null);
      setHash('#/');
      pushToast('Backup imported.');
    },
    [pushToast],
  );

  const resetSample = useCallback(() => {
    setData((current) => ({ ...createSampleState(), theme: current.theme }));
    setActiveVideoId(null);
    setQuery('');
    setDialog(null);
    setHash('#/');
    pushToast('Sample workspace restored.');
  }, [pushToast]);

  const api = useMemo<StudioApi>(
    () => ({
      data,
      query,
      setQuery,
      navOpen,
      setNavOpen,
      dialog,
      openDialog: setDialog,
      closeDialog: () => setDialog(null),
      toasts,
      dismissToast,
      activeProject,
      setChannelFilter,
      setStageFilter,
      setViewMode,
      setTheme,
      renameChannel,
      commitChannelName,
      setMilestone,
      openProject,
      closeProject,
      createProject,
      updateProject,
      moveProject,
      deleteProject,
      updateSection,
      addChapter,
      removeSection,
      moveSection,
      insertHook,
      addVariant,
      updateVariant,
      removeVariant,
      setWinner,
      toggleCheck,
      replaceProject,
      notify: pushToast,
      exportJson,
      importJsonText,
      resetSample,
    }),
    [
      data,
      query,
      navOpen,
      dialog,
      toasts,
      dismissToast,
      activeProject,
      setChannelFilter,
      setStageFilter,
      setViewMode,
      setTheme,
      renameChannel,
      commitChannelName,
      setMilestone,
      openProject,
      closeProject,
      createProject,
      updateProject,
      moveProject,
      deleteProject,
      updateSection,
      addChapter,
      removeSection,
      moveSection,
      insertHook,
      addVariant,
      updateVariant,
      removeVariant,
      setWinner,
      toggleCheck,
      replaceProject,
      pushToast,
      exportJson,
      importJsonText,
      resetSample,
    ],
  );

  return <StudioContext.Provider value={api}>{children}</StudioContext.Provider>;
}

export function useStudio(): StudioApi {
  const value = useContext(StudioContext);
  if (!value) throw new Error('useStudio must be used within StudioProvider');
  return value;
}

export { adjacentStage };
