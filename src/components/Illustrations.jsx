const ink = "#5c4b56"

function Frame({ children }) {
  return (
    <svg viewBox="0 0 240 168" fill="none" aria-hidden="true">
      {children}
    </svg>
  )
}

function Spark({ x, y, s = 1, fill = "#F8DDE5", className }) {
  return (
    <path
      className={className}
      fill={fill}
      stroke={ink}
      strokeWidth={1.35 / s}
      strokeLinejoin="round"
      d="M12 1.2 14.6 9.2 22.8 12 14.6 14.8 12 22.8 9.4 14.8 1.2 12 9.4 9.2Z"
      transform={`translate(${x} ${y}) scale(${s})`}
    />
  )
}

function Heart({ x, y, s = 1, fill = "#F4C3D0", className }) {
  return (
    <path
      className={className}
      fill={fill}
      stroke={ink}
      strokeWidth={1.25 / s}
      strokeLinejoin="round"
      d="M12 21s-6.7-4.4-9.3-8.2C.6 10.2.8 6.2 3.7 4.6 6.2 3.2 8.8 4 12 7.2 15.2 4 17.8 3.2 20.3 4.6c2.9 1.6 3.1 5.6.9 8.2C18.7 16.6 12 21 12 21z"
      transform={`translate(${x} ${y}) scale(${s})`}
    />
  )
}

function StarScene() {
  return (
    <Frame>
      <circle cx="118" cy="86" r="48" fill="#fff" opacity="0.72" />
      <Spark x={78} y={42} s={3.15} fill="#F8DDE5" />
      <Spark x={156} y={28} s={1.15} fill="#E8DFF5" className="twinkle" />
      <Heart x={46} y={96} s={1.15} />
      <g transform="translate(158 104)">
        <circle cx="16" cy="6" r="7" fill="#F8DDE5" />
        <circle cx="28" cy="14" r="7" fill="#E8DFF5" />
        <circle cx="22" cy="26" r="7" fill="#DDEBF7" />
        <circle cx="10" cy="26" r="7" fill="#DDEBDD" />
        <circle cx="6" cy="14" r="7" fill="#F4C3D0" />
        <circle cx="16" cy="16" r="5" fill="#FFF8EE" stroke={ink} strokeWidth="1.3" />
      </g>
    </Frame>
  )
}

function StarsScene() {
  return (
    <Frame>
      <Spark x={36} y={58} s={2.4} fill="#DDEBF7" />
      <Spark x={104} y={28} s={1.7} fill="#F8DDE5" className="twinkle" />
      <Spark x={158} y={70} s={1.15} fill="#E8DFF5" />
      <Spark x={92} y={96} s={0.7} fill="#FFF8EE" className="twinkle" />
    </Frame>
  )
}

function ClimbScene() {
  return (
    <Frame>
      <path
        d="M16 132c34-4 58-22 96-28 32-5 62 2 112-8v40H16v-4z"
        fill="#DDEBDD"
      />
      <path
        d="M28 128c36-8 62-24 104-26"
        stroke="#c3d4c4"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 8"
      />
      <Spark x={186} y={62} s={0.85} fill="#F8DDE5" className="twinkle" />
      <g transform="translate(118 46)">
        <g className="walker">
          <rect x="2" y="28" width="12" height="16" rx="4" fill="#E8DFF5" stroke={ink} strokeWidth="1.5" />
          <circle cx="18" cy="14" r="11" fill="#F8DDE5" stroke={ink} strokeWidth="1.6" />
          <path
            d="M18 25v24M18 34 4 44M18 34l14-6M18 49 6 68M18 49l14 14"
            stroke={ink}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </Frame>
  )
}

function StudyScene() {
  return (
    <Frame>
      <g transform="translate(18 18) rotate(-10)">
        <rect width="48" height="40" rx="7" fill="#fff" stroke={ink} strokeWidth="1.5" />
        <path d="M10 14h24M10 22h16" stroke="#d9c6cf" strokeWidth="1.6" strokeLinecap="round" />
        <Spark x={28} y={16} s={0.45} fill="#F8DDE5" />
      </g>
      <g transform="rotate(-7 120 120)">
        <rect x="48" y="96" width="128" height="24" rx="5" fill="#DDEBF7" stroke={ink} strokeWidth="1.5" />
      </g>
      <g transform="rotate(4 120 100)">
        <rect x="56" y="78" width="118" height="24" rx="5" fill="#F8DDE5" stroke={ink} strokeWidth="1.5" />
      </g>
      <g transform="rotate(-2 120 80)">
        <rect x="64" y="58" width="104" height="24" rx="5" fill="#E8DFF5" stroke={ink} strokeWidth="1.5" />
        <path d="M76 68h48M76 74h30" stroke="#b7a6c6" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <g transform="translate(176 34) rotate(26)">
        <rect width="16" height="64" rx="4" fill="#FFF8EE" stroke={ink} strokeWidth="1.5" />
        <path d="M0 64h16l-8 14z" fill="#F4C3D0" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M0 12h16" stroke={ink} strokeWidth="1.5" />
      </g>
    </Frame>
  )
}

function LaunchScene() {
  return (
    <Frame>
      <g transform="translate(28 34)">
        <rect width="72" height="92" rx="8" fill="#fff" stroke={ink} strokeWidth="1.5" />
        <circle cx="36" cy="24" r="10" fill="#DDEBF7" stroke={ink} strokeWidth="1.4" />
        <path d="M14 46h44M14 56h44M14 66h28" stroke="#d5c6ce" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <g transform="translate(78 78)">
        <rect width="100" height="62" rx="10" fill="#FFF8EE" stroke={ink} strokeWidth="1.6" />
        <path d="M0 14 50 42 100 14" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
        <Heart x={44} y={22} s={0.48} fill="#F8DDE5" />
      </g>
      <g transform="translate(176 22)">
        <path d="M22 58C32 36 32 18 22 4 12 18 12 36 22 58z" fill="#E8DFF5" stroke={ink} strokeWidth="1.5" />
        <circle cx="22" cy="26" r="5" fill="#DDEBF7" stroke={ink} strokeWidth="1.4" />
        <path d="M14 40 4 52l12-2zM30 40l10 12-12-2z" fill="#DDEBDD" stroke={ink} strokeWidth="1.4" strokeLinejoin="round" />
        <path className="flame" d="M22 58c-4 7-2 12 0 16 2-4 4-9 0-16z" fill="#F4C3D0" />
      </g>
    </Frame>
  )
}

function RestScene() {
  return (
    <Frame>
      <g transform="translate(28 22)">
        <circle cx="20" cy="20" r="14" fill="#F8DDE5" stroke={ink} strokeWidth="1.5" />
        <path
          d="M20 0v6M20 34v6M0 20h6M34 20h6M6 6l4 4M30 30l4 4M30 6l4 4M6 30l4 4"
          stroke="#e7b4c4"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M132 48c-8 0-12-6-7-12 0-10 12-13 17-5 5-7 16-5 18 3 8-1 13 6 7 12h-35z"
        fill="#fff"
        stroke={ink}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <g transform="translate(78 62)">
        <ellipse cx="46" cy="78" rx="48" ry="8" fill="#E8DFF5" />
        <path
          d="M20 36h52v24a20 20 0 0 1-20 20H40a20 20 0 0 1-20-20V36z"
          fill="#FFF8EE"
          stroke={ink}
          strokeWidth="1.6"
        />
        <path d="M24 36h44v12H24z" fill="#F8DDE5" />
        <path d="M72 46h8a12 12 0 0 1 0 22h-8" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path className="steam" d="M32 28c4-6 0-8 4-16" stroke="#cbb8c4" strokeWidth="1.6" strokeLinecap="round" />
        <path
          className="steam steam--late"
          d="M50 26c4-6 0-8 4-16"
          stroke="#cbb8c4"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </Frame>
  )
}

function SparkleScene() {
  return (
    <Frame>
      <Heart x={84} y={58} s={2.5} fill="#F8DDE5" />
      <Spark x={36} y={36} s={1.2} fill="#E8DFF5" className="twinkle" />
      <Spark x={176} y={30} s={0.9} fill="#DDEBF7" />
      <Spark x={168} y={96} s={1.15} fill="#F4C3D0" className="twinkle" />
      <Heart x={42} y={100} s={0.8} />
      <Spark x={112} y={28} s={0.55} fill="#FFF8EE" className="twinkle" />
    </Frame>
  )
}

function LetterScene() {
  return (
    <Frame>
      <Heart x={28} y={28} s={0.7} fill="#F8DDE5" />
      <Spark x={186} y={26} s={0.75} fill="#E8DFF5" className="twinkle" />
      <rect x="48" y="42" width="144" height="96" rx="16" fill="#FFF8EE" stroke={ink} strokeWidth="1.7" />
      <path d="M48 56 120 108 192 56" stroke={ink} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M48 138 96 92M192 138l-48-46" stroke={ink} strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="120" cy="82" r="16" fill="#F8DDE5" stroke={ink} strokeWidth="1.5" />
      <Heart x={108} y={72} s={0.5} fill="#e7a8b8" />
    </Frame>
  )
}

function BloomScene() {
  return (
    <Frame>
      <Heart x={78} y={46} s={3} fill="#F8DDE5" />
      <Heart x={42} y={36} s={0.85} className="twinkle" />
      <Heart x={168} y={40} s={0.7} fill="#E8DFF5" />
      <Spark x={170} y={96} s={0.8} fill="#DDEBF7" className="twinkle" />
      <Spark x={46} y={108} s={0.6} fill="#F4C3D0" />
    </Frame>
  )
}

const scenes = {
  star: StarScene,
  stars: StarsScene,
  climb: ClimbScene,
  study: StudyScene,
  launch: LaunchScene,
  rest: RestScene,
  sparkle: SparkleScene,
  letter: LetterScene,
  bloom: BloomScene,
}

export default function Illustration({ name }) {
  const Scene = scenes[name]
  if (!Scene) return null

  return (
    <div className={`illu illu--${name}`}>
      <Scene />
    </div>
  )
}
