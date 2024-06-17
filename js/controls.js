import * as el from "./elements.js"
import * as action from "./action.js"
import * as sets from "./sets.js"

let seconds = 0



controls.addEventListener('click', (event) => {
    const actions = event.target.dataset.action
    
    switch (actions) {
        case 'play': 
        action.start()
        break;
        
        case'stop':
        action.stop()
        break;

        case'pause': 
        action.pause()
        break;

        case'more': 
        action.incrementSeconds()
        break;

        case'minus': 
        action.decrementSeconds()
        break;

        default: 
        return
    }



})


