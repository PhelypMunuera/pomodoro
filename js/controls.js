import * as el from "./elements.js"
import * as action from "./action.js"
import * as sets from "./sets.js"

let seconds = 0



controls.addEventListener('click', (event) => {
    const actions = event.target.dataset.action
    
    switch (actions) {
        case 'play': 
        action.play()

        break;
        
        case'stop':
        console.log('stop 2')
        break;

        case'pause': 
        console.log('pause 5')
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


