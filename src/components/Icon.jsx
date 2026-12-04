// Icons authored on one 24 grid, 1.75px square-cap stroke, to match the weave.
// No icon library and no unicode glyphs: one consistent hand across the platform.

const P = {
  check: 'M4 12.5 9.5 18 20 5.5',
  scan: 'M3 8V4h4M17 3h4v4M21 16v4h-4M7 21H3v-4M3 12h18',
  camera: 'M3 7.5h3.5L8 5h8l1.5 2.5H21v12H3zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  message: 'M3.5 4.5h17v12h-11l-6 4z',
  alert: 'M12 3.5 22 20.5H2zM12 10v4.5M12 17.5h.01',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  home: 'M3.5 10.5 12 3.5l8.5 7M5.5 9.5V20.5h13V9.5',
  list: 'M8 6.5h13M8 12h13M8 17.5h13M3.5 6.5h.01M3.5 12h.01M3.5 17.5h.01',
  box: 'M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5 12 12m0 0 9-4.5M12 12v9',
  shop: 'M3.5 8.5 5 3.5h14l1.5 5M3.5 8.5h17M3.5 8.5v12h17v-12M3.5 8.5a3.3 3.3 0 0 0 5.7 0 3.3 3.3 0 0 0 5.6 0 3.3 3.3 0 0 0 5.7 0',
  truck: 'M2.5 5.5h11v11h-11zM13.5 9.5h4l4 3.5v3.5h-8zM7 20a2.3 2.3 0 1 0 0-4.6A2.3 2.3 0 0 0 7 20zM18 20a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6z',
  building: 'M4 21V4.5h10V21M14 10.5h6V21M3 21h18M7 8h4M7 12h4M7 16h4M16.5 14h1M16.5 17.5h1',
  shield: 'M12 3 20 6v6.5c0 4.5-3.4 7.3-8 8.5-4.6-1.2-8-4-8-8.5V6z',
  gauge: 'M12 20.5a8.5 8.5 0 1 0-8.5-8.5M12 12l5-4',
  chart: 'M3.5 20.5h17M6.5 20.5V13M11 20.5V7M15.5 20.5v-6M20 20.5V10',
  map: 'M3.5 6.5 9 4l6 2.5 5.5-2.5v13L15 19.5 9 17l-5.5 2.5zM9 4v13M15 6.5v13',
  pin: 'M12 21.5s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 13a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2z',
  mic: 'M12 3.5a2.8 2.8 0 0 1 2.8 2.8v5.4a2.8 2.8 0 1 1-5.6 0V6.3A2.8 2.8 0 0 1 12 3.5zM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18.5v3M8.5 21.5h7',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5.3l3.5 2',
  history: 'M3.5 12a8.5 8.5 0 1 0 2.6-6.1M3.5 4v4.5H8M12 7.5V12l3.5 2',
  search: 'M11 18.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM16.5 16.5 21 21',
  filter: 'M3 5h18l-7 8v6l-4 2v-8z',
  arrowRight: 'M4 12h15M13 6l6 6-6 6',
  arrowLeft: 'M20 12H5M11 6l-6 6 6 6',
  arrowUpRight: 'M7 17 17 7M8 7h9v9',
  chevronRight: 'M9 5l7 7-7 7',
  chevronDown: 'M5 9l7 7 7-7',
  close: 'M5 5l14 14M19 5 5 19',
  plus: 'M12 4v16M4 12h16',
  minus: 'M4 12h16',
  download: 'M12 3.5v12M7 11l5 5 5-5M4 20.5h16',
  upload: 'M12 20.5v-12M7 13l5-5 5 5M4 3.5h16',
  refresh: 'M20.5 12a8.5 8.5 0 1 1-2.6-6.1M20.5 3.5V9H15',
  lock: 'M6 10.5h12v10H6zM8.5 10.5V7a3.5 3.5 0 1 1 7 0v3.5',
  link: 'M10 14a4.5 4.5 0 0 0 6.4 0l2.6-2.6a4.5 4.5 0 0 0-6.4-6.4L11.3 6.3M14 10a4.5 4.5 0 0 0-6.4 0L5 12.6a4.5 4.5 0 0 0 6.4 6.4l1.3-1.3',
  flag: 'M5 21V3.5h13l-2.5 4.5L18 12.5H5',
  ban: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21a7.5 7.5 0 0 1 15 0',
  users: 'M9 11.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5zM2.5 20.5a6.5 6.5 0 0 1 13 0M16 4.6a3.75 3.75 0 0 1 0 6.8M17.5 14.5a6.5 6.5 0 0 1 4 6',
  bell: 'M6 10a6 6 0 1 1 12 0c0 4 1.5 5.5 2 6.5H4c.5-1 2-2.5 2-6.5zM9.5 19.5a2.6 2.6 0 0 0 5 0',
  settings: 'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM19.5 12a7.5 7.5 0 0 0-.14-1.4l2-1.5-2-3.4-2.3 1a7.6 7.6 0 0 0-2.4-1.4L14.3 3h-4l-.36 2.3a7.6 7.6 0 0 0-2.4 1.4l-2.3-1-2 3.4 2 1.5a7.6 7.6 0 0 0 0 2.8l-2 1.5 2 3.4 2.3-1a7.6 7.6 0 0 0 2.4 1.4l.36 2.3h4l.36-2.3a7.6 7.6 0 0 0 2.4-1.4l2.3 1 2-3.4-2-1.5c.1-.46.14-.93.14-1.4z',
  logout: 'M9 3.5H4.5v17H9M15 7.5l4.5 4.5L15 16.5M19.5 12H9',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3.3 9.5h17.4M3.3 14.5h17.4M12 3a13 13 0 0 1 0 18 13 13 0 0 1 0-18z',
  recall: 'M3.5 7.5h17M8 7.5V4.5h8v3M6 7.5l1 13h10l1-13M10 11v6M14 11v6',
  card: 'M2.5 5.5h19v13h-19zM2.5 10h19M6 14.5h4',
  layers: 'M12 3 2.5 8 12 13l9.5-5zM2.5 12.5 12 17.5l9.5-5M2.5 17 12 22l9.5-5',
  print: 'M7 9V3.5h10V9M7 18.5H4.5V9h15v9.5H17M7 14.5h10v6H7z',
  zap: 'M13.5 3 5 13.5h6L10.5 21 19 10.5h-6z',
  eye: 'M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  sparkle: 'M12 3.5 13.9 9 19.5 11 13.9 13 12 18.5 10.1 13 4.5 11 10.1 9zM19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z',
}

export default function Icon({ name, size = 18, className = '', strokeWidth = 1.75, ...rest }) {
  const d = P[name]
  if (!d) return null
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d={d} />
    </svg>
  )
}

export const iconNames = Object.keys(P)
