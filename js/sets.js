import * as el from "./elements.js"
import state from "./state.js"
el.executeButton.addEventListener('click', () => { updateDisplay(25,0) })
el.timeToRelaxButton.addEventListener('click', () => { updateDisplay(5,0) })

export function updateDisplay(minutes, seconds) {
    state.minutes = minutes
    state.seconds = seconds

    el.minutes.innerText = String(minutes)
    el.minutes.innerText = String(minutes).padStart(2, "0")

    el.seconds.innerText = String(seconds)
    el.seconds.innerText = String(seconds).padStart(2, "0")

}