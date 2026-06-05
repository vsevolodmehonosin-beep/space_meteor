let X = 640
let Y = 360
let X_vel = 0
let Y_vel = 0
let angle = 0

const keys = {
    W: false,
    S: false,
    A: false,
    D: false,
};

window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key in keys) {
        keys[key] = true;
    }
})

window.addEventListener('keyup', (event) => {
    const key = event.key.toLowerCase();
    if (key in keys) {
        keys[key] = false;
    }
})

const canvas = document.getElementById('CanvasGame');
const XDisplay = document.getElementById('X_cord');
const YDisplay = document.getElementById('Y_cord');
const ctx = canvas.getContext('2d');

function print_ship() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.save();
    ctx.translate(X, Y);

    ctx.beginPath();
    ctx.moveTo(50, 0);
    ctx.lineTo(-50, -25);
    ctx.lineTo(-25, 0);
    ctx.lineTo(-50, 25);
    ctx.closePath();
    ctx.strokeStyle = "#FFFFFF";
    ctx.stroke();
    ctx.restore();
}

function debug_print() {
    XDisplay.textContent = Math.round(X);
    YDisplay.textContent = Math.round(Y);
}

function movement() {
    // Key W
    if (keys.w) {
        if (X_vel <= 0) {
            X_vel = X_vel + 2;
        } else {
            X_vel = X_vel + 1;
        }
    }

    // Key S
    if (keys.s) {
        if (X_vel <= 0) {
            X_vel = X_vel + 2;
        } else {
            X_vel = X_vel + 1;
        }
    }

    // X and Y aplly:

    X = X + X_vel
    Y = Y + Y_vel
};


function gameLoop() {
    print_ship()
    debug_print()
    requestAnimationFrame(gameLoop)
}

gameLoop()