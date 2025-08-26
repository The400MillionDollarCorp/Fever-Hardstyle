var killed = false;
var gunImg = 'gun1'

var gunshot = document.getElementById('gunshot-sfx')
let gun = document.getElementById('gun');

var intervalIDs = []
var timeouts = []
var levelUp = []

var hits = 0;
var misses = 0;
var highScore = localStorage.getItem('highScore') || 0;

document.getElementById('play').style = `background-image: url("./assets/imgs/rgb${Math.floor(Math.random() * 16)}.gif"); `

// Handle both mouse and touch events for shooting
function handleShoot() {
    gunshot.currentTime = 0;
    gunshot.play()

    // change gun img to firing
    gun.setAttribute("src", `assets/imgs/${gunImg}-fire${Math.floor(Math.random() * 3 + 1)}.png`);

    // Reset gun img after firing
    setTimeout(() => {
        gun.setAttribute("src", `assets/imgs/${gunImg}.png`);
    }, 100);
}

window.addEventListener('mousedown', handleShoot);
window.addEventListener('touchstart', handleShoot);

function clearCanvas() {
    var targetsElement = document.getElementById('targets');
    if (targetsElement) {
        document.getElementById('game').removeChild(targetsElement);
    }

    intervalIDs.forEach(e => clearInterval(e))
    intervalIDs = []

    levelUp.forEach(e => clearInterval(e))
    levelUp = []

    timeouts.forEach(e => clearTimeout(e))
    timeouts = []
    
    // Recreate the targets container
    var newTargets = document.createElement('div');
    newTargets.id = 'targets';
    newTargets.style.width = '100%';
    newTargets.style.height = '100%';
    document.getElementById('game').appendChild(newTargets);
}

// PLAY FUNCTION:
function play() {
    document.getElementById("play").style = "display: none"
    document.getElementById('bg-music').play()
    document.getElementById("game").style = "display: block"
    document.getElementById("gun").style = "display: inline"
    
    // Reset game state
    killed = false;
    hits = 0;
    misses = 0;
    count = 1;
    updateScore();

    // CHANGING GUNS
    timeouts.push(setTimeout(() => {
        gunImg = 'gun2'
        let gun = document.getElementById('gun')
        gun.setAttribute("src", "assets/imgs/gun2.png");
        gun.style.width = "53%"; // Decrease width by 2%
        gun.style.height = "46%"; // Decrease height by 2%
    }, 23000))

    timeouts.push(setTimeout(() => {
        gunImg = 'gun3'
        let gun = document.getElementById('gun')
        gun.setAttribute("src", "assets/imgs/gun3.png");
        gun.style.width = "52%"; // Decrease width by 2%
        gun.style.height = "48%"; // Decrease height by 2%
    }, 47000)) //HARD LEVEL: Gun 3

    timeouts.push(setTimeout(() => {
        gunImg = 'gun4'
        let gun = document.getElementById('gun')
        gun.setAttribute("src", "assets/imgs/gun4.png");
        gun.style.width = "49%"; // Decrease width by 2%
        gun.style.height = "48%"; // Decrease height by 2%
    }, 93000))

    timeouts.push(setTimeout(() => {
        gunImg = 'gun5'
        let gun = document.getElementById('gun')
        gun.setAttribute("src", "assets/imgs/gun5.png");
        gun.style.width = "49%"; // Decrease width by 2%
        gun.style.height = "48%"; // Decrease height by 2%
    }, 116000))

    timeouts.push(setTimeout(() => {
        gunImg = 'gun6'
        let gun = document.getElementById('gun')
        gun.setAttribute("src", "assets/imgs/gun6.png");
        gun.style.width = "57%"; // Decrease width by 2%
        gun.style.height = "55%"; // Decrease height by 2%
    }, 139000))


    // LEVELUP (FOR SONG 1)
    // Bring in a randomg gif of monster scaring person for a sec
    timeouts.push(setTimeout(() => {
        levelUp.push(setInterval(addTargets, 1500))
    }, 22000))

    timeouts.push(setTimeout(() => {
        levelUp.push(setInterval(addTargets, 900))
    }, 46000)) //Gun 3 (HARD LEVEL)

    timeouts.push(setTimeout(() => {
        levelUp.forEach(e => clearInterval(e))
        levelUp = []
    }, 93000)) // RESET SPEED

    timeouts.push(setTimeout(() => {
        levelUp.push(setInterval(addTargets, 1500))
    }, 115000))

    timeouts.push(setTimeout(() => {
        levelUp.push(setInterval(addTargets, 900))
    }, 138000)) // Gun 6 Machine Gun (HARD LEVEL)

    timeouts.push(setTimeout(() => {
        levelUp.forEach(e => clearInterval(e))
        levelUp = []
    }, 186000))

    intervalIDs.push(setInterval(addTargets, 800))

    // MENU OPTION ON ESC KEY PRESS
    var menuOpen = false
    document.addEventListener('keydown', e => {
        console.log(e.key)
        if (e.key === "Escape") {
            if (menuOpen === false) {
                document.getElementById('menu').style = 'display: block'
                menuOpen = true

            } else {
                document.getElementById('menu').style = 'display: none'
                menuOpen = false
            }
        }
    })
} // ---------- PLAY function ends ---------- 

window.ondragstart = function () { return false } // disabling drag-ability of items

document.addEventListener('contextmenu', event => event.preventDefault()); // disabling right click

var count = 1;
function addTargets() {
    var targets = document.getElementById('targets');
    
    // Ensure targets container exists
    if (!targets) {
        var newTargets = document.createElement('div');
        newTargets.id = 'targets';
        newTargets.style.width = '100%';
        newTargets.style.height = '100%';
        document.getElementById('game').appendChild(newTargets);
        targets = newTargets;
    }
    
    var img = document.createElement('img');
    img.src = 'assets/targets/zombie1.gif';

    img.id = `target${count}`

    targets.appendChild(img);

    showTargets(
        `target${count}`,
        Number(`${Math.floor(Math.random() * 60)}`),
        Number(`${Math.floor(Math.random() * 60)}`)
    )

    count++;
}

function showTargets(id, r, t) {
    let h = 16;
    let w = 7;

    let arr = ['left', 'right']
    let position = arr[Math.floor(Math.random() * 2)]

    let targetElement = document.getElementById(id);
    function increaseSize() {
        targetElement.style = `
        position: absolute;
        ${position}: ${r}%;
        top: ${t}%;
        height: ${h}%; 
        width: ${w}%;
        z-index: 10;`

        h += 0.05;
        w += 0.025;

        if (h > 100) {
            misses++;
            updateScore();
            killed = true;

            const blood = document.getElementById('blood')
            blood.style = 'display: block'

            if (hits > highScore) {
                highScore = hits;
                localStorage.setItem('highScore', highScore);
            }
            updateGameOverScore();

            document.getElementById('game-over').style = 'display: block'
            document.body.style = 'cursor: pointer'

            clearCanvas();
            document.getElementById('bg-music').pause()
            document.getElementById('bg-music').currentTime = 0;

            return
        };
    }

    var targetShowerId = setInterval(increaseSize, 10)
    intervalIDs.push(targetShowerId)

    // Handle both mouse and touch events for target hits
    function handleTargetHit() {
        hits++;
        updateScore();
        kill(targetElement, targetShowerId);
    }
    
    targetElement.addEventListener('mousedown', handleTargetHit);
    targetElement.addEventListener('touchstart', handleTargetHit);
}

function kill(id, intervalID) {
    document.getElementById('targets').removeChild(id)
    clearInterval(intervalID)
}

function updateScore() {
    var gameScore = document.querySelector('#game > #score');
    var scoreElements = gameScore.querySelectorAll('p');
    scoreElements[0].textContent = `HITS: ${hits}`;
    scoreElements[1].textContent = `MISS: ${misses}`;
    scoreElements[2].textContent = `HIGH SCORE: ${highScore}`;
}

function updateGameOverScore() {
    var gameOverScore = document.querySelector('#game-over #score');
    var scoreElements = gameOverScore.querySelectorAll('p');
    scoreElements[0].textContent = `HITS: ${hits}`;
    scoreElements[1].textContent = `MISS: ${misses}`;
    scoreElements[2].textContent = `HIGH SCORE: ${highScore}`;
}

// document.getElementById('bg-music').duration

// add more guns on timestamps
// change bg video on timestamps
// add chaos on timestamps
// death sfx on death
// stats store in localstorage if not signed up
// on death screen, give option: signup to save your score on the leaderboard.
// under the restart button on death screen, there will be the leaderboard
// if user completes the game: holy shit u won!. massive w. take a snapshot option
// add google or umami analytics

/*
i can write styles of divs which will have url() and positoios
diff styles for diff gifs that will cause chaos in screen

write them and put in array
setTimeout and display random itrm from the aray on screen

revet back to display none.

setTimeout(()=>{
    display the img

    setTimeout(()=>{
        display none}, 5000)
    },10000)
*/