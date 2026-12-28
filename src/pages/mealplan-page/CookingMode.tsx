import { useEffect, useState } from "react";

import Modal from "../../components/modal/Modal";

import './CookingMode.scss'

type Props = {
  title: string
  steps: string[]
  onClose: () => void
}

function CookingMode({ title, steps, onClose }: Props) {
  const [current, setCurrent] = useState(0)
  const isLast = current === steps.length - 1

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") setCurrent((step) => Math.min(step + 1, steps.length - 1))
      if (e.key === "ArrowLeft") setCurrent((step) => Math.max(step - 1, 0))
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [steps.length])

  return (
    <Modal label={`Cooking ${title}`} className="cooking-modal" onClose={onClose}>
      <div className="cooking">
        <p className="cooking__title">{title}</p>
        <div className="cooking__progress" aria-hidden>
          {steps.map((_, index) => (
            <span key={index} className={index <= current ? "cooking__bar cooking__bar--done" : "cooking__bar"} />
          ))}
        </div>

        <div className="cooking__step" aria-live="polite">
          <p className="cooking__count">Step {current + 1} of {steps.length}</p>
          <p className="cooking__text">{steps[current]}</p>
        </div>

        <div className="cooking__buttons">
          <button
            type="button"
            className="button button--outline"
            disabled={current === 0}
            onClick={() => setCurrent(current - 1)}
          >
            Back
          </button>
          <button type="button" className="button" onClick={() => isLast ? onClose() : setCurrent(current + 1)}>
            {isLast ? "Done" : "Next step"}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default CookingMode
