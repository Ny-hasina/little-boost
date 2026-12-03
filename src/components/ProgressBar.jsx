export default function ProgressBar({ current, total }) {
  return (
    <div className="progress" aria-label={`Page ${current} of ${total}`}>
      <p className="progress__count">
        {current}
        <span> / {total}</span>
      </p>
      <div className="progress__dots">
        {Array.from({ length: total }, (_, index) => {
          let state = ""
          if (index === current - 1) state = "is-current"
          else if (index < current - 1) state = "is-on"
          return <span key={index} className={`dot ${state}`} />
        })}
      </div>
    </div>
  )
}
