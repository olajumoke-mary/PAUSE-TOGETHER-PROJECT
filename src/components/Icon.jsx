/* A single stroked icon set so everything shares one visual weight. */

const P = {
  shield: <path d="M12 3 5 6v5.5c0 4.2 2.9 7.6 7 9.5 4.1-1.9 7-5.3 7-9.5V6l-7-3Z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m14.8 9.2-1.7 4.4-4.4 1.7 1.7-4.4 4.4-1.7Z" />
    </>
  ),
  scale: (
    <>
      <path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 5.5a3 3 0 0 0 5 0L5 8Zm14 0-2.5 5.5a3 3 0 0 0 5 0L19 8Z" />
      <path d="M12 4.5 5 8m7-3.5L19 8" />
    </>
  ),
  puzzle: (
    <path d="M10 4h4v2.2a1.8 1.8 0 1 0 3.6 0V4H20v4.4h-2.2a1.8 1.8 0 1 0 0 3.6H20V20h-4.4v-2.2a1.8 1.8 0 1 0-3.6 0V20H4v-4.4h2.2a1.8 1.8 0 1 0 0-3.6H4V8h6V4Z" />
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 9.5h17M8 3.5v3m8-3v3" />
    </>
  ),
  heart: (
    <path d="M12 20.2s-7.5-4.4-7.5-9.4A4.3 4.3 0 0 1 12 8.1a4.3 4.3 0 0 1 7.5 2.7c0 5-7.5 9.4-7.5 9.4Z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5.3l3.3 2" />
    </>
  ),
  wrench: (
    <path d="M15.6 4.4a5 5 0 0 0-6 6.4L4 16.4a2 2 0 0 0 2.8 2.8l5.6-5.6a5 5 0 0 0 6.4-6l-2.9 2.9-2.4-.5-.5-2.4 2.6-3.2Z" />
  ),
  stamp: (
    <>
      <path d="M9 4.5h6a2 2 0 0 1 2 2.2l-.5 4.3a2 2 0 0 0 2 2.2 2 2 0 0 1 2 2v1.3H3.5v-1.3a2 2 0 0 1 2-2 2 2 0 0 0 2-2.2L7 6.7a2 2 0 0 1 2-2.2Z" />
      <path d="M4.5 20.5h15" />
    </>
  ),
  image: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="3" />
      <circle cx="8.8" cy="10" r="1.5" />
      <path d="m4.5 17 4.3-4.2 3.4 3.3 3-2.8 4.3 4" />
    </>
  ),
  sparkle: (
    <path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18.1l-1.8-5.5-5.5-1.8L10.2 9 12 3.5ZM18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" />
  ),
  network: (
    <>
      <circle cx="12" cy="5" r="2.3" />
      <circle cx="5" cy="18" r="2.3" />
      <circle cx="19" cy="18" r="2.3" />
      <path d="M12 7.3v4.4m0 0-5.3 4.5M12 11.7l5.3 4.5" />
    </>
  ),
  wallet: (
    <>
      <path d="M3.5 8.5A2.5 2.5 0 0 1 6 6h11.5A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5v-9Z" />
      <path d="M3.5 10.5h17M16 15h1.5" />
    </>
  ),
  link: (
    <path d="M10.5 13.5a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1.4 1.4M13.5 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1.4-1.4" />
  ),
  send: <path d="M20.5 3.5 10 14m10.5-10.5-6.8 17-3.7-6.5-6.5-3.7 17-6.8Z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m15.8 15.8 4.2 4.2" />
    </>
  ),
  chat: (
    <path d="M20.5 12c0 4.1-3.8 7.4-8.5 7.4a10 10 0 0 1-2.6-.3l-5 1.4 1.5-4A6.9 6.9 0 0 1 3.5 12C3.5 7.9 7.3 4.6 12 4.6s8.5 3.3 8.5 7.4Z" />
  ),
  pause: (
    <>
      <rect x="8" y="5" width="3" height="14" rx="1.5" />
      <rect x="13" y="5" width="3" height="14" rx="1.5" />
    </>
  ),
  /* Brand mark: three figures gathered, the smaller one raised between the
     other two. Solid, because it has to hold up at favicon size. */
  'family-mark': (
    <g fill="currentColor" stroke="none">
      <circle cx="5.3" cy="9.6" r="2.75" />
      <circle cx="18.7" cy="9.6" r="2.75" />
      <circle cx="12" cy="6.6" r="3.15" />
      <path d="M1.2 20.9c0-3.5 1.9-6 4.1-6 1.1 0 2.1.6 2.8 1.6.9-2 2.3-3.3 3.9-3.3s3 1.3 3.9 3.3c.7-1 1.7-1.6 2.8-1.6 2.2 0 4.1 2.5 4.1 6a1 1 0 0 1-1 1H2.2a1 1 0 0 1-1-1Z" />
    </g>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  'check-circle': (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.3 12.2 2.6 2.6 4.8-5" />
    </>
  ),
  x: <path d="m6.5 6.5 11 11m0-11-11 11" />,
  arrow: <path d="M4.5 12h15m0 0-5.5-5.5M19.5 12 14 17.5" />,
  back: <path d="M19.5 12h-15m0 0L10 6.5M4.5 12 10 17.5" />,
  chevron: <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2m0 15v2M2.5 12h2m15 0h2M5.2 5.2l1.4 1.4m10.8 10.8 1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  home: <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <path d="M16 5.4a3.2 3.2 0 0 1 0 5.9m.8 3.5c2.3.5 3.9 2.3 3.9 4.7" />
    </>
  ),
  badge: (
    <>
      <circle cx="12" cy="9.5" r="5.5" />
      <path d="m8.5 14-1.5 6.5L12 18l4.5 2.5L15 14" />
    </>
  ),
  quill: <path d="M4 20s1-7 6-11 10-4 10-4 0 6-4 10-11 4-11 4l3.5-3.5" />,
  pen: (
    <>
      <path d="M15.1 4.9 19.1 8.9" />
      <path d="M4.5 19.5l1.1-4.3L15.8 5a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.8 18.4l-4.3 1.1Z" />
    </>
  ),
  star: <path d="m12 4 2.5 5.3 5.5.7-4 3.9 1 5.6-5-2.8-5 2.8 1-5.6-4-3.9 5.5-.7L12 4Z" />,
  hand: (
    <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0 0V4.5a1.5 1.5 0 0 1 3 0V11m0 0V6.5a1.5 1.5 0 0 1 3 0v7.9c0 3.4-2.7 6.1-6 6.1s-6-2.7-6-6.1V9.5a1.5 1.5 0 0 1 3 0V13" />
  ),
  type: <path d="M4.5 6.5v-2h15v2M12 4.5v15m-3 0h6" />,
  split: <path d="M4.5 6h5l5 12h5M4.5 18h5l2-4.8M19.5 6l-5 .1" />,
  upload: (
    <>
      <path d="M4.5 15.5V18a2.5 2.5 0 0 0 2.5 2.5h10a2.5 2.5 0 0 0 2.5-2.5v-2.5" />
      <path d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5" />
    </>
  ),
  external: <path d="M14 4.5h5.5V10M19 5l-8 8M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />,
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5" />
      <circle cx="12" cy="7.9" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10" width="15" height="10.5" rx="2.5" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  'eye-off': (
    <path d="M4 4.5 20 20m-3.4-3.7A9.4 9.4 0 0 1 12 18c-6 0-9.5-6-9.5-6a16 16 0 0 1 4-4.6m3.1-1.1A9.6 9.6 0 0 1 12 6c6 0 9.5 6 9.5 6a16.3 16.3 0 0 1-2.4 3.1M10.3 10.3a2.8 2.8 0 0 0 3.7 3.8" />
  ),
  refresh: <path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4.5h-4.5" />,
  play: <path d="M8 5.5 18 12 8 18.5v-13Z" />,
  book: (
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2.5 2.5 0 0 1 2 1 2.5 2.5 0 0 1 2-1h4.5A1.5 1.5 0 0 1 20 5.5v12a1.5 1.5 0 0 1-1.5 1.5H14a2.5 2.5 0 0 0-2 1 2.5 2.5 0 0 0-2-1H5.5A1.5 1.5 0 0 1 4 17.5v-12ZM12 5v15" />
  ),
  flame: (
    <path d="M12 20.5c3.3 0 5.5-2.3 5.5-5.4 0-3.6-3.4-5.2-2.6-9.6-2.4.7-4 3-4 5.2 0 .9-1.6.4-1.6-1.4-1.6 1.3-2.8 3.4-2.8 5.8 0 3.1 2.2 5.4 5.5 5.4Z" />
  ),
  plus: <path d="M12 5.5v13m-6.5-6.5h13" />,
  whatsapp: (
    <path d="M12 3.8a8.1 8.1 0 0 0-6.9 12.4L4 20.2l4.2-1.1A8.1 8.1 0 1 0 12 3.8Zm4.3 11.4c-.2.5-1 1-1.4 1-.4.1-.8.1-1.3-.1a11 11 0 0 1-4.9-4.3c-.4-.6-.6-1.3-.6-1.9 0-.6.3-1 .5-1.2.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.6 1.5c0 .2 0 .3-.1.4l-.3.4c-.1.1-.2.2-.1.4a7 7 0 0 0 3 2.6c.2.1.4.1.5-.1l.6-.7c.1-.2.3-.2.5-.1l1.4.7c.2.1.3.2.4.3v.6Z" />
  ),
  facebook: (
    <path d="M14.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6a22 22 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.3H8.6V13h2.7v8h3.2Z" />
  ),
  x_social: <path d="M4 4h4l4.2 5.7L17.2 4h2.6l-6.1 7.1L20.5 20h-4l-4.5-6.1L6.7 20H4l6.4-7.5L4 4Z" />,
  sms: (
    <>
      <rect x="5" y="2.8" width="14" height="18.4" rx="3" />
      <path d="M10 18.5h4" />
    </>
  ),
  shuffle: <path d="M4 6.5h3.5l9 11H20m0 0-3-3m3 3-3 3M4 17.5h3.5l3-3.7M20 6.5h-3.5l-3 3.7M20 6.5l-3-3m3 3-3 3" />,
  bookmark: <path d="M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1Z" />,
  trash: (
    <>
      <path d="M4.5 7h15m-11 0V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7" />
      <path d="M6.5 7l.8 12A1.5 1.5 0 0 0 8.8 20.5h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7" />
    </>
  ),
}

export default function Icon({ name, size = 20, strokeWidth = 1.7, className = '', ...rest }) {
  const glyph = P[name] || P.info
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {glyph}
    </svg>
  )
}

export const ICON_NAMES = Object.keys(P)
