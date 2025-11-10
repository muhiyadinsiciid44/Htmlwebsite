let timer;
let isRunning = false;
let startTime = 0;
let elapsedTime = 0;
let lapCounter = 0;

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapList = document.getElementById('lapList');

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(2, '0')}`;
}

function updateTimer() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    timerDisplay.textContent = formatTime(elapsedTime);
}

function startTimer() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timer = setInterval(updateTimer, 10);
        isRunning = true;
        startBtn.textContent = 'Pause';
    } else {
        clearInterval(timer);
        isRunning = false;
        startBtn.textContent = 'Resume';
    }
}

function recordLap() {
    if (elapsedTime > 0) {
        lapCounter++;
        const lapTime = formatTime(elapsedTime);
        const lapItem = document.createElement('li');
        lapItem.innerHTML = `<span>Lap ${lapCounter}</span><span>${lapTime}</span>`;
        lapList.insertBefore(lapItem, lapList.firstChild);
    }
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    startTime = 0;
    elapsedTime = 0;
    lapCounter = 0;
    timerDisplay.textContent = '00:00:00.00';
    startBtn.textContent = 'Start';
    lapList.innerHTML = '';
}

startBtn.addEventListener('click', startTimer);
lapBtn.addEventListener('click', recordLap);
resetBtn.addEventListener('click', resetTimer);
