const bgSelectTask = document.querySelector('#tasks-section')
const bgSelectTimer = document.querySelector('#select-timer')
const taskButtons = document.querySelectorAll('.task')


taskButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        let taskSelected = button.dataset.task

        document.documentElement.className = ''
        document.documentElement.classList.toggle(`${taskSelected}`)

        bgSelectTask.classList.toggle(`hide`)
        bgSelectTimer.classList.toggle(`hide`)
    })
})

const btgBack = document.querySelector('#home-back')

btgBack.addEventListener('click', (event) => {
    bgSelectTask.classList.toggle(`hide`)
    bgSelectTimer.classList.toggle(`hide`)
})