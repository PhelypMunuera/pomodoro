import * as el from "./elements.js"
import * as state from "./state.js"
let minutes = 0

el.executeButton.addEventListener('click', () => {
    minutes = 25

    el.minutes.innerText = String(minutes)
})
el.timeToRelaxButton.addEventListener('click', () => {
    minutes = 5

    el.minutes.innerText = String(minutes)
    el.minutes.innerText = String(minutes).padStart(2, "0")
    
})

el.minutes.innerText = String(minutes).padStart(2, "0")