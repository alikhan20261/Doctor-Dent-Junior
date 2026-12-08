export function Icon({ name, size = 20, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": "true",
  };
  const paths = {
    tooth: (
      <path d="M12 5.5c-2-2-5.5-2-6.8.6-1 2-.4 4 .1 6 .4 1.6.5 3.6.9 5 .3 1.1.8 2 1.6 2 1.1 0 1.2-1.9 1.6-3.6.3-1.3.7-2.2 1.6-2.2s1.3.9 1.6 2.2c.4 1.7.5 3.6 1.6 3.6.8 0 1.3-.9 1.6-2 .4-1.4.5-3.4.9-5 .5-2 1.1-4 .1-6C17.5 3.5 14 3.5 12 5.5Z" />
    ),
    phone: (
      <path d="M6.5 3.5h2.2l1.4 3.6-1.9 1.3a11 11 0 0 0 5.4 5.4l1.3-1.9 3.6 1.4v2.2a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
    ),
    whatsapp: (
      <path d="M20 11.6a8 8 0 0 1-11.9 7L4 20l1.4-4.1A8 8 0 1 1 20 11.6Zm-5.6 1.1c-.3-.2-1.6-.8-1.9-.9-.3-.1-.5-.2-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.3 0-.4.1-.5l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1 0 1.2.9 2.4 1 2.6.1.2 1.7 2.7 4.2 3.7 2 .8 2.5.7 2.9.6.4 0 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.6-.4Z" />
    ),
    instagram: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17" cy="7" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
    telegram: (
      <>
        <path d="M21 4.2L3.2 11.1l5.6 2 2.2 6.2 3-3.9 4.6 3.1L21 4.2Z" />
        <path d="M8.8 13.1L21 4.2" />
      </>
    ),
    tiktok: (
      <>
        <path d="M14 4v9.6a3.6 3.6 0 1 1-3.1-3.55" />
        <path d="M14 4c.5 2.4 2.1 3.9 4.6 4.1" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s6-5.3 6-10a6 6 0 1 0-12 0c0 4.7 6 10 6 10Z" />
        <circle cx="12" cy="11" r="2.3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 1.8" />
      </>
    ),
    arrow: <path d="M4 12h15m-5.5-5.5L19 12l-5.5 5.5" />,
    moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
    sparkle: (
      <>
        <path d="M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7L12 3.5Z" />
        <path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3.5l7 2.5v5.5c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6l7-2.5Z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
    drop: <path d="M12 3.5s5.5 5.6 5.5 9.2a5.5 5.5 0 0 1-11 0C6.5 9.1 12 3.5 12 3.5Z" />,
    tools: (
      <>
        <path d="M14.5 4.5l5 5-2.5 2.5-5-5 2.5-2.5Z" />
        <path d="M12 7L4.5 14.5a2 2 0 0 0 0 2.8l2.2 2.2a2 2 0 0 0 2.8 0L17 12" />
      </>
    ),
    braces: (
      <>
        <path d="M3.5 12h17" />
        <rect x="6" y="9.5" width="3" height="5" rx="1" />
        <rect x="10.5" y="9.5" width="3" height="5" rx="1" />
        <rect x="15" y="9.5" width="3" height="5" rx="1" />
      </>
    ),
    scissors: (
      <>
        <circle cx="6.5" cy="17.5" r="2.5" />
        <circle cx="6.5" cy="6.5" r="2.5" />
        <path d="M8.6 8.3L19 18m-10.4-2.2L19 6" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    stethoscope: (
      <>
        <path d="M7 3.5v5a4 4 0 0 0 8 0v-5" />
        <path d="M11 16.5v.5a4 4 0 0 0 8 0v-2" />
        <circle cx="19" cy="12.5" r="1.8" />
      </>
    ),
    check: <path d="M5 12.5l4.5 4.5L19 7" />,
    copy: (
      <>
        <rect x="9" y="9" width="11" height="11" rx="2.5" />
        <path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4H6.5A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9" />
      </>
    ),
    route: (
      <>
        <circle cx="6" cy="18" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <path d="M8.5 18h4a4 4 0 0 0 0-8h-1a4 4 0 0 1 0-4h4" />
      </>
    ),
    star: <path d="M12 4l2.4 5 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 9.8 9.6 9 12 4Z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6L6 18" />,
    chevronLeft: <path d="M14.5 5.5L8 12l6.5 6.5" />,
    chevronRight: <path d="M9.5 5.5L16 12l-6.5 6.5" />,
    calendar: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="3" />
        <path d="M3.5 10h17M8 3.5V6m8-2.5V6" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5.5 20c.6-3.3 3.2-5 6.5-5s5.9 1.7 6.5 5" />
      </>
    ),
  };
  return <svg {...common}>{paths[name] ?? paths.tooth}</svg>;
}
