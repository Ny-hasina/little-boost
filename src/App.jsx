import { useState } from "react"
import Screen from "./components/Screen.jsx"
import { pages } from "./data/pages.js"

export default function App() {
  const [step, setStep] = useState(0)
  const page = pages[step]

  function continueStory() {
    setStep((current) => (current + 1) % pages.length)
  }

  return <Screen page={page} step={step} total={pages.length} onContinue={continueStory} />
}
