const layouts = {
  welcome: [
    { kind: "star", top: "8%", left: "7%", size: 34, delay: "0s", duration: "7s" },
    { kind: "heart", top: "14%", left: "82%", size: 26, delay: "0.6s", duration: "8s" },
    { kind: "flower", top: "74%", left: "8%", size: 36, delay: "1.1s", duration: "9s" },
    { kind: "star", top: "78%", left: "86%", size: 22, delay: "0.3s", duration: "6.5s" },
    { kind: "dot", top: "28%", left: "90%", size: 10, delay: "0.2s", duration: "5.5s" },
    { kind: "cloud", top: "42%", left: "4%", size: 54, delay: "1.4s", duration: "10s", opacity: 0.55 },
  ],
  hearts: [
    { kind: "heart", top: "10%", left: "10%", size: 28, delay: "0s", duration: "7.5s" },
    { kind: "heart", top: "18%", left: "84%", size: 20, delay: "0.8s", duration: "6.8s" },
    { kind: "star", top: "72%", left: "12%", size: 20, delay: "0.4s", duration: "8s" },
    { kind: "heart", top: "80%", left: "80%", size: 30, delay: "1.2s", duration: "9s" },
    { kind: "dot", top: "36%", left: "6%", size: 8, delay: "0.5s", duration: "6s" },
    { kind: "flower", top: "58%", left: "88%", size: 28, delay: "1s", duration: "8.5s" },
  ],
  stars: [
    { kind: "star", top: "9%", left: "12%", size: 30, delay: "0s", duration: "6.4s" },
    { kind: "star", top: "16%", left: "80%", size: 18, delay: "0.7s", duration: "7.2s" },
    { kind: "star", top: "70%", left: "8%", size: 16, delay: "1s", duration: "8s" },
    { kind: "star", top: "78%", left: "84%", size: 28, delay: "0.3s", duration: "7.6s" },
    { kind: "dot", top: "40%", left: "92%", size: 8, delay: "0.2s", duration: "5s" },
    { kind: "dot", top: "48%", left: "5%", size: 12, delay: "1.3s", duration: "6.2s" },
  ],
  hills: [
    { kind: "cloud", top: "10%", left: "6%", size: 58, delay: "0s", duration: "9s", opacity: 0.6 },
    { kind: "star", top: "16%", left: "84%", size: 24, delay: "0.5s", duration: "7s" },
    { kind: "flower", top: "76%", left: "10%", size: 30, delay: "0.9s", duration: "8s" },
    { kind: "dot", top: "74%", left: "86%", size: 12, delay: "0.2s", duration: "6s" },
    { kind: "heart", top: "40%", left: "90%", size: 18, delay: "1.1s", duration: "7.4s" },
  ],
  study: [
    { kind: "star", top: "10%", left: "9%", size: 24, delay: "0s", duration: "7s" },
    { kind: "flower", top: "14%", left: "82%", size: 30, delay: "0.6s", duration: "8.2s" },
    { kind: "star", top: "76%", left: "12%", size: 18, delay: "1s", duration: "6.6s" },
    { kind: "heart", top: "78%", left: "84%", size: 22, delay: "0.4s", duration: "7.8s" },
    { kind: "dot", top: "46%", left: "4%", size: 9, delay: "0.8s", duration: "5.4s" },
  ],
  career: [
    { kind: "star", top: "11%", left: "8%", size: 22, delay: "0.2s", duration: "7s" },
    { kind: "cloud", top: "8%", left: "76%", size: 52, delay: "0s", duration: "9.5s", opacity: 0.55 },
    { kind: "heart", top: "74%", left: "8%", size: 22, delay: "0.9s", duration: "8s" },
    { kind: "star", top: "80%", left: "86%", size: 20, delay: "0.5s", duration: "6.8s" },
    { kind: "dot", top: "34%", left: "92%", size: 8, delay: "1.2s", duration: "5.5s" },
  ],
  rest: [
    { kind: "cloud", top: "9%", left: "8%", size: 62, delay: "0s", duration: "10s", opacity: 0.7 },
    { kind: "cloud", top: "16%", left: "74%", size: 48, delay: "0.8s", duration: "11s", opacity: 0.55 },
    { kind: "star", top: "72%", left: "12%", size: 18, delay: "0.4s", duration: "7s" },
    { kind: "flower", top: "76%", left: "82%", size: 28, delay: "1.1s", duration: "8.4s" },
    { kind: "dot", top: "46%", left: "6%", size: 10, delay: "0.6s", duration: "6s" },
  ],
  sparkle: [
    { kind: "star", top: "8%", left: "10%", size: 28, delay: "0s", duration: "6.2s" },
    { kind: "star", top: "18%", left: "84%", size: 16, delay: "0.4s", duration: "5.6s" },
    { kind: "heart", top: "70%", left: "8%", size: 22, delay: "0.8s", duration: "7.5s" },
    { kind: "heart", top: "78%", left: "80%", size: 26, delay: "0.2s", duration: "8s" },
    { kind: "star", top: "42%", left: "92%", size: 14, delay: "1s", duration: "6.4s" },
    { kind: "dot", top: "30%", left: "5%", size: 8, delay: "0.7s", duration: "5s" },
  ],
  love: [
    { kind: "heart", top: "10%", left: "9%", size: 26, delay: "0s", duration: "7.2s" },
    { kind: "heart", top: "16%", left: "82%", size: 18, delay: "0.6s", duration: "8s" },
    { kind: "flower", top: "74%", left: "7%", size: 30, delay: "1s", duration: "8.6s" },
    { kind: "heart", top: "78%", left: "84%", size: 28, delay: "0.3s", duration: "7.6s" },
    { kind: "star", top: "40%", left: "90%", size: 16, delay: "1.2s", duration: "6.5s" },
  ],
  finale: [
    { kind: "heart", top: "8%", left: "8%", size: 30, delay: "0s", duration: "7s" },
    { kind: "star", top: "14%", left: "84%", size: 22, delay: "0.5s", duration: "6.4s" },
    { kind: "flower", top: "76%", left: "6%", size: 32, delay: "0.8s", duration: "8.2s" },
    { kind: "heart", top: "72%", left: "86%", size: 24, delay: "0.2s", duration: "7.8s" },
  ],
}

const confetti = [
  { kind: "heart", left: "6%", delay: "0s", duration: "5.2s", size: 16, color: "#e7a8b8" },
  { kind: "dot", left: "14%", delay: "0.8s", duration: "4.6s", size: 8, color: "#c9b6e4" },
  { kind: "heart", left: "22%", delay: "1.4s", duration: "5.8s", size: 12, color: "#f4c3d0" },
  { kind: "dot", left: "30%", delay: "0.3s", duration: "4.2s", size: 7, color: "#9ec4ea" },
  { kind: "heart", left: "38%", delay: "1.1s", duration: "5.4s", size: 18, color: "#e7a8b8" },
  { kind: "dot", left: "46%", delay: "0.6s", duration: "4.8s", size: 9, color: "#b7d0b8" },
  { kind: "heart", left: "54%", delay: "1.8s", duration: "5.6s", size: 14, color: "#f4c3d0" },
  { kind: "dot", left: "62%", delay: "0.2s", duration: "4.4s", size: 8, color: "#e7a8b8" },
  { kind: "heart", left: "70%", delay: "1.2s", duration: "5.9s", size: 16, color: "#d7c4ef" },
  { kind: "dot", left: "78%", delay: "0.5s", duration: "4.7s", size: 10, color: "#f8dde5" },
  { kind: "heart", left: "86%", delay: "1.6s", duration: "5.3s", size: 13, color: "#e7a8b8" },
  { kind: "dot", left: "93%", delay: "0.9s", duration: "4.5s", size: 7, color: "#9ec4ea" },
  { kind: "heart", left: "18%", delay: "2.1s", duration: "6s", size: 11, color: "#f4c3d0" },
  { kind: "heart", left: "66%", delay: "2.4s", duration: "5.7s", size: 15, color: "#e7a8b8" },
]

function Icon({ kind }) {
  if (kind === "heart") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 21s-6.7-4.4-9.3-8.2C.6 10.2.8 6.2 3.7 4.6 6.2 3.2 8.8 4 12 7.2 15.2 4 17.8 3.2 20.3 4.6c2.9 1.6 3.1 5.6.9 8.2C18.7 16.6 12 21 12 21z"
        />
      </svg>
    )
  }

  if (kind === "star") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M12 1.2 14.6 9.2 22.8 12 14.6 14.8 12 22.8 9.4 14.8 1.2 12 9.4 9.2Z" />
      </svg>
    )
  }

  if (kind === "flower") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="7" r="5" fill="#F8DDE5" />
        <circle cx="24.5" cy="12.5" r="5" fill="#E8DFF5" />
        <circle cx="21" cy="22" r="5" fill="#DDEBF7" />
        <circle cx="11" cy="22" r="5" fill="#DDEBDD" />
        <circle cx="7.5" cy="12.5" r="5" fill="#F4C3D0" />
        <circle cx="16" cy="15" r="3.4" fill="#FFF8EE" />
      </svg>
    )
  }

  if (kind === "cloud") {
    return (
      <svg viewBox="0 0 64 40" aria-hidden="true">
        <path
          fill="currentColor"
          d="M18 34h30a12 12 0 0 0 2-23.8A14 14 0 0 0 24 8a11 11 0 0 0-10.2 7A10 10 0 0 0 18 34z"
        />
      </svg>
    )
  }

  return null
}

function Confetti() {
  return confetti.map((piece) => (
    <span
      key={`${piece.left}-${piece.delay}`}
      className={`confetti confetti--${piece.kind}`}
      style={{
        left: piece.left,
        width: piece.size,
        height: piece.size,
        color: piece.color,
        background: piece.kind === "dot" ? piece.color : undefined,
        animationDelay: piece.delay,
        animationDuration: piece.duration,
      }}
    >
      {piece.kind === "heart" ? <Icon kind="heart" /> : null}
    </span>
  ))
}

export default function DecorativeElements({ variant }) {
  const items = layouts[variant] ?? layouts.welcome

  return (
    <div className="decor" aria-hidden="true">
      {items.map((item, index) => (
        <span
          key={`${item.kind}-${index}`}
          className={`float float--${item.kind}`}
          style={{
            top: item.top,
            left: item.left,
            width: item.size,
            height: item.kind === "cloud" ? item.size * 0.62 : item.size,
            animationDelay: item.delay,
            animationDuration: item.duration,
            opacity: item.opacity ?? 0.8,
          }}
        >
          {item.kind === "dot" ? null : <Icon kind={item.kind} />}
        </span>
      ))}
      {variant === "finale" ? <Confetti /> : null}
    </div>
  )
}
