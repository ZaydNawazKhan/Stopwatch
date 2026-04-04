const HOURS_DIPLAY = document.getElementById('hours')
const MINUTES_DISPALY = document.getElementById('minutes')
const SECONDS_DIPLAY = document.getElementById('seconds')

const START_BTN = document.getElementById('start-btn')
const RESET_BTN = document.getElementById('reset-btn')

START_BTN.addEventListener('click', start)
RESET_BTN.addEventListener('click', reset)

let hours = 0
let minutes = 0
let seconds = 0
let timer

HOURS_DIPLAY.innerText = String(hours).padStart(2, '0')
MINUTES_DISPALY.innerText = String(minutes).padStart(2, '0')
SECONDS_DIPLAY.innerText = String(seconds).padStart(2, '0')


function setInitialTime() {

    const localStr = JSON.parse(localStorage.getItem("time"))
    if (!localStr) return

     hours = localStr.hours
     minutes = localStr.minutes
     seconds = localStr.seconds
     

    HOURS_DIPLAY.innerText = String(hours).padStart(2, '0')
    MINUTES_DISPALY.innerText = String(minutes).padStart(2, '0')
    SECONDS_DIPLAY.innerText = String(seconds).padStart(2, '0')

}

setInitialTime()



function updateStopWatch() {
    seconds++
    if (seconds == 60) {
        seconds = 0
        minutes++
    }
    if (minutes == 60) {
        minutes = 0
        hours++
    }
    if (hours == 24) {
        return reset()
    }
    HOURS_DIPLAY.innerText = String(hours).padStart(2, '0')
    MINUTES_DISPALY.innerText = String(minutes).padStart(2, '0')
    SECONDS_DIPLAY.innerText = String(seconds).padStart(2, '0')
     localStorage.setItem('time', JSON.stringify({ hours, minutes, seconds }))
}
function start() {
    START_BTN.innerText = 'stop'
    START_BTN.removeEventListener('click', start)
    START_BTN.addEventListener('click', stop)
    timer = setInterval(updateStopWatch, 1000)
}

function stop() {
    START_BTN.innerText = 'start'
    START_BTN.removeEventListener('click', stop)
    START_BTN.addEventListener('click', start)
    clearInterval(timer)
    localStorage.setItem('time', JSON.stringify({ hours, minutes, seconds }))
}


function reset() {
    START_BTN.innerText = 'start'
    START_BTN.removeEventListener('click', stop)
    START_BTN.addEventListener('click', start)
    clearInterval(timer)

    hours = 0
    minutes = 0
    seconds = 0

    localStorage.setItem('time', JSON.stringify({ hours, minutes, seconds }))

    HOURS_DIPLAY.innerText = String(hours).padStart(2, '0')
    MINUTES_DISPALY.innerText = String(minutes).padStart(2, '0')
    SECONDS_DIPLAY.innerText = String(seconds).padStart(2, '0')


}