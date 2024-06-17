import * as  el from "./elements.js"
import state from "./state.js"
import {updateDisplay} from "./sets.js"




export function incrementSeconds() {
    let seconds = state.seconds
    let minutes = state.minutes
    let totalSeconds = (minutes * 60) + seconds

    totalSeconds += 30 
    
    minutes = Math.floor(totalSeconds / 60) 
    seconds = totalSeconds % 60

    updateDisplay(minutes, seconds)
}

export function decrementSeconds() {
    let seconds = state.seconds
    let minutes = state.minutes
    let totalSeconds = (minutes * 60) + seconds

    totalSeconds -= 30 

    if (totalSeconds < 0) {
        return
    }

    minutes = Math.floor(totalSeconds / 60) 
    seconds = totalSeconds % 60

    updateDisplay(minutes, seconds)
}



export function play() {
    console.log('agora vaiiii')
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