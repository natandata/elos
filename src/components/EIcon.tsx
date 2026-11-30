// Ícones próprios do ELOS: um "item" desenhado (base arredondada em degradê + símbolo branco) no lugar dos emojis.

type Def = { from: string; to: string; art: React.ReactNode };

const line = { fill: "none", stroke: "#fff", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ICONS = {
  trophy: { from: "#ffd45a", to: "#f08c00", art: <><path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z" fill="#fff" /><path {...line} d="M7.5 6H5a3 3 0 0 0 3 4M16.5 6H19a3 3 0 0 1-3 4M12 14v3" /><path d="M8 17h8v3H8z" fill="#fff" /></> },
  flame: { from: "#ff9f43", to: "#ee3d3d", art: <><path d="M12.5 3c.8 4 5.5 5.6 5.5 11a6 6 0 0 1-12 0c0-2.6 1.2-4.2 2.6-5.3.1 1.7.9 2.8 2 3.2-.4-3.1 0-6.2 1.9-8.9z" fill="#fff" /><path d="M12.2 13c1.7 1.5 2.6 2.7 2.6 4a2.8 2.8 0 0 1-5.6 0c0-1.5 1.300-2.700 3-4z" fill="#ffb347" /></> },
  book: { from: "#5aa9ff", to: "#3a5bd9", art: <><path d="M11.3 6.8C9.5 5.3 7 5 4 5.600v12.2c3-.6 5.500-.3 7.300 1.200zM12.700 6.800C14.500 5.300 17 5 20 5.600v12.2c-3-.6-5.500-.3-7.300 1.200z" fill="#fff" /></> },
  party: { from: "#c77dff", to: "#ff4d8d", art: <><path d="m4.500 19.500 4-11 7 7z" fill="#fff" /><path {...line} d="M13 8c0-2 1-3.500 3-4M16 11c1.500-1.500 3-1.800 4.500-1" /><circle cx="18.500" cy="5.500" r="1.300" fill="#ffe066" /><circle cx="19.500" cy="14.500" r="1.300" fill="#7ef0c4" /><circle cx="10" cy="4.500" r="1.100" fill="#7ed0ff" /></> },
  ticket: { from: "#ff7aa2", to: "#d6336c", art: <path d="M4 7h16v3.200a1.900 1.900 0 0 0 0 3.600V17H4v-3.200a1.900 1.900 0 0 0 0-3.600zM13.500 9v1.500h1.200V9zm0 2.800v1.500h1.200v-1.500zm0 2.800V16h1.200v-1.400z" fill="#fff" fillRule="evenodd" /> },
  bulb: { from: "#ffe066", to: "#f59f00", art: <><path d="M12 3.500a6 6 0 0 1 3.500 10.900c-.6.5-1 1.100-1 1.800h-5c0-.7-.4-1.300-1-1.800A6 6 0 0 1 12 3.500z" fill="#fff" /><path {...line} d="M10 18.500h4M10.800 21h2.400" /></> },
  swords: { from: "#8f7bff", to: "#4b2fb8", art: <path {...line} d="M5 4h3l9 9M19 4h-3l-9 9M5.500 14.500l4 4M18.500 14.500l-4 4M7 17l-2.500 2.500M17 17l2.500 2.500" /> },
  gamepad: { from: "#b06cff", to: "#6a2bd9", art: <><rect x="3" y="7.500" width="18" height="10" rx="5" fill="#fff" /><path d="M7.500 10v5M5 12.500h5" stroke="#7a3be0" strokeWidth="1.800" strokeLinecap="round" /><circle cx="15.500" cy="11.500" r="1.200" fill="#7a3be0" /><circle cx="17.800" cy="13.800" r="1.200" fill="#7a3be0" /></> },
  target: { from: "#4fd1a0", to: "#12915f", art: <><circle cx="12" cy="12" r="7.500" {...line} /><circle cx="12" cy="12" r="3.800" {...line} /><circle cx="12" cy="12" r="1.300" fill="#fff" /></> },
  check: { from: "#51d88a", to: "#1b9e5a", art: <path {...line} strokeWidth={3} d="m5.500 12.500 4.200 4.200L18.500 8" /> },
  gift: { from: "#ffb02e", to: "#e8590c", art: <><path d="M4.500 8.500h15V12h-15zM6 13h12v7H6z" fill="#fff" /><path d="M11 8.500h2V20h-2z" fill="#ff922b" /><path {...line} d="M12 8c-4 0-5-4-2.500-4S12 8 12 8zm0 0c4 0 5-4 2.500-4S12 8 12 8z" /></> },
  heart: { from: "#ff6b81", to: "#d6245c", art: <path d="M12 19.500S4 14.800 4 9.300A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800c0 5.500-8 10.200-8 10.200z" fill="#fff" /> },
  bread: { from: "#f4b860", to: "#b86b1d", art: <><path d="M5 11c-2-1-1.500-5 3-5h8c4.500 0 5 4 3 5v7H5z" fill="#fff" /><path d="M9 9.500 8 13M13 9.500 12 13M17 9.500 16 13" stroke="#c9822f" strokeWidth="1.500" strokeLinecap="round" /></> },
  eyes: { from: "#74c0fc", to: "#1c7ed6", art: <><ellipse cx="8" cy="12" rx="3.500" ry="5" fill="#fff" /><ellipse cx="16" cy="12" rx="3.500" ry="5" fill="#fff" /><circle cx="9" cy="13" r="1.700" fill="#14325c" /><circle cx="17" cy="13" r="1.700" fill="#14325c" /></> },
  music: { from: "#da77f2", to: "#862e9c", art: <><path {...line} d="M9.500 17.500V6l9-2v11.500" /><circle cx="7.200" cy="17.500" r="2.500" fill="#fff" /><circle cx="16.200" cy="15.500" r="2.500" fill="#fff" /></> },
  scroll: { from: "#e9c46a", to: "#a47419", art: <><path d="M7 4h11a2 2 0 0 1 2 2v2h-3v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2h3z" fill="#fff" /><path d="M9.500 8.500h5M9.500 11.500h5M9.500 14.500h3" stroke="#b5852a" strokeWidth="1.500" strokeLinecap="round" /></> },
  pencil: { from: "#63e6be", to: "#0c8599", art: <path d="m5 19 1-4.500L15.500 5a2.100 2.100 0 0 1 3 0l.5.500a2.100 2.100 0 0 1 0 3L9.500 18z" fill="#fff" /> },
  pray: { from: "#91a7ff", to: "#4263eb", art: <path d="M11.300 4.500v9.800L8.500 20 4 17.500l3.200-4.200 1.600-6.600c.4-1.600 1.500-2.500 2.500-2.200zm1.400 0v9.800L15.500 20l4.500-2.500-3.200-4.200-1.600-6.600c-.4-1.6-1.5-2.5-2.500-2.200z" fill="#fff" /> },
  cake: { from: "#ff8fab", to: "#e64980", art: <><path d="M5 12h14v8H5z" fill="#fff" /><path d="M5 14.500c1.200 1.500 2.300 1.500 3.500 0s2.300-1.500 3.500 0 2.300 1.500 3.500 0 2.300-1.5 3.500 0" fill="none" stroke="#ff6b9a" strokeWidth="1.600" /><path {...line} d="M12 9V6.500" /><circle cx="12" cy="4.500" r="1.400" fill="#ffe066" /></> },
  bell: { from: "#ffc94d", to: "#e8850c", art: <><path d="M6.500 16V11a5.500 5.500 0 0 1 11 0v5l1.500 2H5z" fill="#fff" /><path {...line} d="M10.500 20.500h3" /></> },
  online: { from: "#69db7c", to: "#2b8a3e", art: <><circle cx="12" cy="12" r="4" fill="#fff" /><circle cx="12" cy="12" r="7.500" {...line} opacity={0.6} /></> },
  camera: { from: "#f783ac", to: "#9c36b5", art: <><rect x="4" y="7" width="16" height="12" rx="3.500" fill="#fff" /><path d="M8.500 7.500 10 5h4l1.500 2.500z" fill="#fff" /><circle cx="12" cy="13" r="3.200" fill="#b44bc0" /></> },
  crown: { from: "#ffe066", to: "#e8940c", art: <path d="m4 8 4.500 4L12 5.500l3.500 6.500L20 8l-1.500 10h-13z" fill="#fff" /> },
} satisfies Record<string, Def>;

export type EIconName = keyof typeof ICONS;
export const isEIcon = (v: string): v is EIconName => v in ICONS;

export function EIcon({ n, s = 20, className = "" }: { n: EIconName; s?: number; className?: string }) {
  const d = ICONS[n];
  return (
    <span aria-hidden className={`inline-grid shrink-0 place-items-center align-[-0.28em] ${className}`} style={{ width: s, height: s, borderRadius: "30%", background: `linear-gradient(160deg, ${d.from}, ${d.to})`, boxShadow: "inset 0 1px 0 rgb(255 255 255 / 0.35)" }}>
      <svg width="76%" height="76%" viewBox="0 0 24 24">
        {d.art}
      </svg>
    </span>
  );
}
