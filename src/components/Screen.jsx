import Button from "./Button.jsx"
import DecorativeElements from "./DecorativeElements.jsx"
import Illustration from "./Illustrations.jsx"
import ProgressBar from "./ProgressBar.jsx"

export default function Screen({ page, step, total, onContinue }) {
  return (
    <main className={`shell theme-${page.theme}`}>
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <DecorativeElements key={`decor-${page.id}`} variant={page.decor} />
      <article className="card" key={`card-${page.id}`}>
        <header className="card__top">
          <p className="brand">For my stinky bitch</p>
          <ProgressBar current={step + 1} total={total} />
        </header>
        <div className="card__body">
          {page.image && (
            <img
              src={page.image}
              alt="Illustration"
              className="page-image"
              style={{
                width: "200px",
                height: "200px",
                objectFit: "contain"
              }}
            />
          )}
          {page.illustration ? <Illustration name={page.illustration} /> : null}
          <h1 className={`message message--${page.tone || "default"}`}>{page.message}</h1>
          {page.note ? <p className="note">{page.note}</p> : null}
        </div>
        <Button onClick={onContinue}>{page.button}</Button>
      </article>
    </main>
  )
}
