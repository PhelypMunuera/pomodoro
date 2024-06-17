import * as  el from "./elements.js"
import state from "./state.js"
import { updateDisplay } from "./sets.js"
let seconds = state.seconds
    let minutes = state.minutes



export function incrementSeconds() {
    let seconds = state.seconds
    let minutes = state.minutes
    let totalSeconds = (minutes * 60) + seconds

    totalSeconds += 30

    minutes = Math.floor(totalSeconds / 60)
    seconds = totalSeconds % 60

    updateDisplay(minutes, seconds)
}

export function decrementSeconds(decrementNumber = 30) {
    let seconds = state.seconds
    let minutes = state.minutes
    let totalSeconds = (minutes * 60) + seconds

    totalSeconds -= decrementNumber

    if (totalSeconds < 0) {
        clearInterval(state.intervalID)
        state.isRunning = false
        el.controls.classList.toggle('is-running')
        return
    }

    minutes = Math.floor(totalSeconds / 60)
    seconds = totalSeconds % 60

    updateDisplay(minutes, seconds)
}



export function start() {
    el.controls.classList.add('is-running')
    if (state.isRunning) {
        return
    }
    state.isRunning = true
    state.intervalID = setInterval(() => decrementSeconds(1), 1000)

}


export function pause() {
    clearInterval(state.intervalID)
    el.controls.classList.remove('is-running')
    state.isRunning = false
}


export function stop() {

    clearInterval(state.intervalID)

    el.controls.classList.remove('is-running')
    state.isRunning = false

    updateDisplay(minutes, seconds)
}










































// export function moreseconds() {


//     if (seconds == 0) {

// seconds = seconds + 30
//     }






// el.minutes.innerText = String(minutes)
// el.seconds.innerText = String(seconds)
// }








// export function minusSeconds() {

// seconds = seconds - 30
// el.seconds.innerText = String(seconds)
// el.minutes.innerText = String(minutes).padStart(2, "0")
// }