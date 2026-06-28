import type { ReactNode } from 'react'

const wrap = (children: ReactNode) => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
)

export const NavIcons = {
  command: wrap(
    <>
      <rect x="2.3" y="2.3" width="4.6" height="4.6" rx="1" />
      <rect x="9.1" y="2.3" width="4.6" height="4.6" rx="1" />
      <rect x="2.3" y="9.1" width="4.6" height="4.6" rx="1" />
      <rect x="9.1" y="9.1" width="4.6" height="4.6" rx="1" />
    </>,
  ),
  needsyou: wrap(
    <>
      <path d="M2 9.5 3.7 3.3h8.6L14 9.5" />
      <path d="M2 9.5h3.3l.9 1.7h3.6l.9-1.7H14v3.5a.7.7 0 0 1-.7.7H2.7a.7.7 0 0 1-.7-.7z" />
    </>,
  ),
  notes: wrap(
    <>
      <path d="M10.4 2.7 13.3 5.6 6 12.9 3 13.4 3.5 10.4z" />
      <path d="M9.3 3.8 12.2 6.7" />
    </>,
  ),
  ideas: wrap(
    <>
      <path d="M5.4 9.5a3.4 3.4 0 1 1 5.2 0c-.55.65-.95 1.05-.95 1.9H6.35c0-.85-.4-1.25-.95-1.9z" />
      <path d="M6.5 13.4h3" />
    </>,
  ),
  tasks: wrap(
    <>
      <rect x="2.4" y="2.4" width="11.2" height="11.2" rx="2.4" />
      <path d="M5.3 8.1 7 9.8l3.6-3.8" />
    </>,
  ),
  agents: wrap(
    <>
      <path d="M8 2.3 12.6 5v5L8 12.7 3.4 10V5z" />
      <circle cx="8" cy="7.5" r="1.6" />
    </>,
  ),
  people: wrap(
    <>
      <circle cx="8" cy="5.8" r="2.5" />
      <path d="M3.6 13c.3-2.4 2.1-3.7 4.4-3.7s4.1 1.3 4.4 3.7" />
    </>,
  ),
  projects: wrap(
    <>
      <path d="M8 2.4 14 5.2 8 8 2 5.2z" />
      <path d="M2.4 8.1 8 10.8l5.6-2.7" />
      <path d="M2.4 11 8 13.7 13.6 11" />
    </>,
  ),
  calendar: wrap(
    <>
      <rect x="2.4" y="3.2" width="11.2" height="10.4" rx="1.8" />
      <path d="M2.4 6.3h11.2" />
      <path d="M5.5 2v2.3M10.5 2v2.3" />
    </>,
  ),
  settings: wrap(
    <>
      <circle cx="8" cy="8" r="2.1" />
      <path d="M8 1.9v1.5M8 12.6v1.5M14.1 8h-1.5M3.4 8H1.9M12.3 3.7l-1.05 1.05M4.75 11.25 3.7 12.3M12.3 12.3l-1.05-1.05M4.75 4.75 3.7 3.7" />
    </>,
  ),
}

export type NavKey = keyof typeof NavIcons
