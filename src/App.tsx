import { useStore } from './store'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { EntityPanel } from './components/EntityPanel'
import { QuickCapture, TaskComposer, CommandPalette } from './components/Overlays'

import { CommandCenter } from './screens/CommandCenter'
import { NeedsYou } from './screens/NeedsYou'
import { Notes } from './screens/Notes'
import { Tasks } from './screens/Tasks'
import { AgentsFleet } from './screens/AgentsFleet'
import { AgentRun } from './screens/AgentRun'
import { Outbox } from './screens/Outbox'
import { People } from './screens/People'
import { Person } from './screens/Person'
import { Projects } from './screens/Projects'
import { Project } from './screens/Project'
import { Calendar } from './screens/Calendar'
import { Settings } from './screens/Settings'
import { Ideas } from './screens/Ideas'
import { Idea } from './screens/Idea'
import { CProject } from './screens/CProject'

import type { Screen } from './store'
import type { ReactNode } from 'react'

const SCREENS: Record<Screen, ReactNode> = {
  command: <CommandCenter />,
  needsyou: <NeedsYou />,
  notes: <Notes />,
  tasks: <Tasks />,
  agents: <AgentsFleet />,
  agentrun: <AgentRun />,
  outbox: <Outbox />,
  people: <People />,
  person: <Person />,
  projects: <Projects />,
  project: <Project />,
  calendar: <Calendar />,
  settings: <Settings />,
  ideas: <Ideas />,
  idea: <Idea />,
  cproject: <CProject />,
}

export function App() {
  const screen = useStore((s) => s.screen)

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        background: '#faf7f1',
        color: '#2b2922',
        fontFamily: "'IBM Plex Sans', sans-serif",
        overflow: 'hidden',
      }}
    >
      <Sidebar />
      <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <TopBar />
        <div className="scroll" style={{ flex: 1, overflow: 'auto' }}>
          {SCREENS[screen]}
        </div>

        <EntityPanel />
        <QuickCapture />
        <TaskComposer />
        <CommandPalette />
      </main>
    </div>
  )
}
