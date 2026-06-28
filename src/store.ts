import { create } from 'zustand'

export type Screen =
  | 'command'
  | 'needsyou'
  | 'notes'
  | 'ideas'
  | 'idea'
  | 'cproject'
  | 'tasks'
  | 'agents'
  | 'agentrun'
  | 'people'
  | 'person'
  | 'projects'
  | 'project'
  | 'calendar'
  | 'outbox'
  | 'settings'

export type Panel = null | 'task' | 'note'
export type RunTab = 'ask' | 'plan' | 'trace' | 'questions' | 'result' | 'config'
export type TaskView = 'board' | 'today'
export type NeedsSel = 'q' | 'memo' | 'comments' | 'reply' | 'voice'
export type CommentStatus = 'pending' | 'approved' | 'rejected'

export interface Comment {
  id: number
  status: CommentStatus
}

interface HubState {
  // route + chrome
  screen: Screen
  panel: Panel
  paletteOpen: boolean
  captureOpen: boolean
  taskComposerOpen: boolean
  sidebarCollapsed: boolean
  notesFoldersOpen: boolean
  notesListOpen: boolean

  // needs you
  needsCount: number
  needsSel: NeedsSel
  qAnswered: boolean

  // notes / tasks flow
  noteExtracted: boolean
  newNote: boolean
  taskView: TaskView

  // agent run
  runTab: RunTab
  traceOpen: boolean
  configOpen: boolean

  // outbox
  comments: Comment[]
  posted: boolean

  // ideas
  ideaDeveloped: boolean
  ideaPromoted: boolean
  ideaThinking: boolean

  // actions
  go: (screen: Screen) => void
  toggleSidebar: () => void
  toggleNotesFolders: () => void
  toggleNotesList: () => void

  openCapture: () => void
  closeCapture: () => void
  openPalette: () => void
  closePalette: () => void
  openTaskComposer: () => void
  closeTaskComposer: () => void
  openPanel: (panel: Exclude<Panel, null>) => void
  closePanel: () => void

  selectNeeds: (sel: NeedsSel) => void
  answerQuestion: () => void

  extractTasks: () => void
  startNoteFromPerson: () => void
  setTaskView: (view: TaskView) => void

  setRunTab: (tab: RunTab) => void
  toggleTrace: () => void
  toggleConfig: () => void

  approveComment: (id: number) => void
  rejectComment: (id: number) => void
  postComments: () => void

  developIdea: () => void
  promoteIdea: () => void
}

export const useStore = create<HubState>((set) => ({
  screen: 'command',
  panel: null,
  paletteOpen: false,
  captureOpen: false,
  taskComposerOpen: false,
  sidebarCollapsed: false,
  notesFoldersOpen: true,
  notesListOpen: true,

  needsCount: 3,
  needsSel: 'q',
  qAnswered: false,

  noteExtracted: false,
  newNote: false,
  taskView: 'board',

  runTab: 'result',
  traceOpen: false,
  configOpen: false,

  comments: [
    { id: 0, status: 'pending' },
    { id: 1, status: 'pending' },
    { id: 2, status: 'pending' },
    { id: 3, status: 'pending' },
    { id: 4, status: 'pending' },
    { id: 5, status: 'pending' },
  ],
  posted: false,

  ideaDeveloped: false,
  ideaPromoted: false,
  ideaThinking: false,

  // navigating routes resets overlays + panel (matches prototype `go`)
  go: (screen) =>
    set({ screen, panel: null, paletteOpen: false, captureOpen: false, taskComposerOpen: false }),

  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  toggleNotesFolders: () => set((s) => ({ notesFoldersOpen: !s.notesFoldersOpen })),
  toggleNotesList: () => set((s) => ({ notesListOpen: !s.notesListOpen })),

  openCapture: () => set({ captureOpen: true }),
  closeCapture: () => set({ captureOpen: false }),
  openPalette: () => set({ paletteOpen: true }),
  closePalette: () => set({ paletteOpen: false }),
  openTaskComposer: () => set({ taskComposerOpen: true }),
  closeTaskComposer: () => set({ taskComposerOpen: false }),
  openPanel: (panel) => set({ panel }),
  closePanel: () => set({ panel: null }),

  selectNeeds: (sel) => set({ needsSel: sel }),
  answerQuestion: () => set((s) => ({ qAnswered: true, needsCount: Math.max(0, s.needsCount - 1) })),

  extractTasks: () => set({ noteExtracted: true }),
  startNoteFromPerson: () => set({ newNote: true, screen: 'notes', panel: null }),
  setTaskView: (view) => set({ taskView: view }),

  setRunTab: (tab) => set({ runTab: tab }),
  toggleTrace: () => set((s) => ({ traceOpen: !s.traceOpen })),
  toggleConfig: () => set((s) => ({ configOpen: !s.configOpen })),

  approveComment: (id) =>
    set((s) => ({ comments: s.comments.map((c) => (c.id === id ? { ...c, status: 'approved' } : c)) })),
  rejectComment: (id) =>
    set((s) => ({ comments: s.comments.map((c) => (c.id === id ? { ...c, status: 'rejected' } : c)) })),
  postComments: () => set({ posted: true }),

  developIdea: () => {
    set({ ideaThinking: true })
    setTimeout(() => set({ ideaThinking: false, ideaDeveloped: true }), 900)
  },
  promoteIdea: () => set({ ideaPromoted: true, screen: 'cproject', panel: null }),
}))
