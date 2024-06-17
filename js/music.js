import * as  el from "./elements.js"

el.muteButton.addEventListener('click', () => {
    el.muteButton.classList.toggle('is-playing')

    console.log('mute')
})