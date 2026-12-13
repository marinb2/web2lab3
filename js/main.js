import { ballProperties, bricksProperties, canvasProperties, GameStatesEnum, playerRectProperties } from "./properties.js";
import { PlayerRect } from "./PlayerRect.js";
import { Ball } from "./Ball.js";
import { Brick } from "./Brick.js";

var c = document.getElementById("canvas");
var ctx = c.getContext("2d");
let gameState; //određuje što se iscrtava na ekranu, može poprimiti vrijednosti startScreen: 0, active: 1, gameOver: 2, victory: 3
let pr = new PlayerRect();
let ball = new Ball();
let brickArray;
const keysDown = new Set(); //za bolji user experience, održavanje trenutno stisnutih tipki umjesto eventListener("keydown", ...)
let Score;

//za vrijeme igre tj. kada je gameState = GameStatesEnum.active se prikazuje trenutni rezultat u gornjem lijevom kutu
function displayCurrentScore() {
    ctx.font = "12px Verdana";
    ctx.fillStyle = "white";
    ctx.textAlign = "start";
    ctx.fillText(`Score: ${Score}`, 20, 20);
}

//za vrijeme igre tj. kada je gameState = GameStatesEnum.active se prikazuje najbolji ostvareni rezultat od kad je igra prvi put pokrenuta koji se sprema u LocalStorage
function displayBestScore() {
    ctx.font = "12px Verdana";
    ctx.fillStyle = "white";
    ctx.textAlign = "end";
    ctx.fillText(`HighScore: ${localStorage.Highscore}`, canvasProperties.width - 20, 20);
}

//procedura za generiranje cigli 
function generateBricks() {
    brickArray = []; //u slučaju neprvog pokretanja (nakon gubitka) isprazniti kolekciju cigli za novo punjenje
    let colors = [
        bricksProperties.rowColors.color1,
        bricksProperties.rowColors.color2,
        bricksProperties.rowColors.color3,
        bricksProperties.rowColors.color4,
        bricksProperties.rowColors.color5
    ]
    const gapBetweenRows = canvasProperties.height * 1 / 2 * 1 / bricksProperties.rows - bricksProperties.height
    //console.log(`gapbetweenrows = ${gapBetweenRows}`)
    const gapBetweenCols = canvasProperties.width / bricksProperties.cols - bricksProperties.width
    //console.log(`gapbetweencols = ${gapBetweenCols}`)
    for (var brickRow = 0; brickRow < bricksProperties.rows; brickRow++) {
        for (var brickCol = 0; brickCol < bricksProperties.cols; brickCol++) {
            brickArray.push(
                new Brick(
                    canvasProperties.width / bricksProperties.cols * brickCol + gapBetweenCols,
                    canvasProperties.height * 1 / 2 * 1 / bricksProperties.rows * brickRow + 2 * gapBetweenRows,
                    colors[brickRow]
                )
            )
        }
    }
}

//u trenutku pobjede ili gubitka, usporedi ostvareni rezultat sa najboljim i ažuriraj ako je potrebno
function updateHighScore(Score) {
    if (typeof (Storage) !== "undefined") {

        if (localStorage.Highscore) {
            if (Number(localStorage.Highscore) < Score) {
                localStorage.Highscore = Score;
            }
        } else {
            localStorage.Highscore = Score
        }
    }
    else {
        console.log("CANNOT STORE HIGHSCORE")
    }

}

//događa se jedanput kad je stranica učitana, eventListener koristi ovu funkciju
function onLoad() {
    console.log(ctx);
    c.width = canvasProperties.width;
    c.height = canvasProperties.height;
    c.background = canvasProperties.background;
    gameState = GameStatesEnum.startScreen;
    enableListenForSpace()
    updateHighScore(0);
}

//procedura kojom se započinje nova igra
function onSpace(e) {
    if (e.key === " ") {
        //console.log("space pressed")
        gameState = GameStatesEnum.active;
        disableListenForSpace()
        enableListenForLeftRightArrow()
        generateBricks()
        Score = 0;
        ball.rect.setPosition(ballProperties.x, ballProperties.y)
        pr.rect.setPosition(playerRectProperties.x, playerRectProperties.y)
    }

}
function enableListenForSpace() {
    window.addEventListener("keydown", onSpace);
}
function disableListenForSpace() {
    window.removeEventListener("keydown", onSpace);
}


function onLeftRightArrow() {
    pr.updatePosition(keysDown)
}

//za bolji user experience, održavanje trenutno stisnutih tipki umjesto eventListener("keydown", ...)
function addToKeysDown(e) {
    if (e.key == "ArrowLeft") {
        keysDown.add("ArrowLeft")
    } else if (e.key == "ArrowRight") {
        keysDown.add("ArrowRight")
    }
}


function removeFromKeysDown(e) {
    if (e.key == "ArrowLeft") {
        keysDown.delete("ArrowLeft")
    } else if (e.key == "ArrowRight") {
        keysDown.delete("ArrowRight")
    }
}

function enableListenForLeftRightArrow() {
    window.addEventListener("keydown", addToKeysDown);
    window.addEventListener("keyup", removeFromKeysDown);
}

function disableListenForLeftRightArrow() {
    window.removeEventListener("keydown", addToKeysDown);
    window.removeEventListener("keyup", removeFromKeysDown);
}

//izvršava se svaki game tick dok je gameState = GameStatesEnum.startScreen
function processStartScreen() {
    ctx.font = "bold 36px Verdana";
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.textbaseline = "middle";
    ctx.fillText("BREAKOUT", canvasProperties.width / 2, canvasProperties.height / 2);
    ctx.font = "bold italic 18px Verdana";
    ctx.fillText("Press SPACE to begin", canvasProperties.width / 2, canvasProperties.height / 2 + 20);  //U UPUTAMA PIŠE POMAK OD 10px ALI SAM STAVIO 20 JER SE SA 10 INAČE TEKTSTOVI PREKLAPAJU nemojte cijepidlačiti sa bodovima please.
}
//izvršava se svaki game tick dok je gameState = GameStatesEnum.active
function processActive() {
    //console.log(brickArray.length)
    pr.rect.draw(ctx);  //nacrtaj palicu
    ball.update(ctx);   //nacrtaj lopticu
    onLeftRightArrow();
    //console.log(keysDown);
    if (pr.rect.isCollidingOrOverlapping(ball.rect)) { //detekcija kolizije igrača i loptice
        ball.bounceOffPlayer(pr)
    }
    for (let i = brickArray.length - 1; i >= 0; i--) {
        const brick = brickArray[i];
        brick.rect.draw(ctx);

        if (ball.rect.isCollidingOrOverlapping(brick.rect)) { //detekcija kolizije cigle i loptice
            Score++;
            ball.bounceOffBrick(brick)
            brickArray.splice(i, 1); //izbaci ciklu koja je u koliziji sa lopticom iz kolekcije cigli
        }
    }
    displayCurrentScore();
    displayBestScore();
    if (Score == bricksProperties.cols * bricksProperties.rows) {
        disableListenForLeftRightArrow();
        enableListenForSpace();
        gameState = GameStatesEnum.victory;
    }
    if (ball.offSide()) {
        disableListenForLeftRightArrow();
        enableListenForSpace();
        gameState = GameStatesEnum.gameOver;
    }

    //console.log(`pr.rect: ${pr.rect.x}, ${pr.rect.y}, ${pr.rect.width}, ${pr.rect.height}`)
    //console.log(`ball.rect: ${ball.rect.x}, ${ball.rect.y}, ${ball.rect.width}, ${ball.rect.height}`)
    //console.log("colliding: " + pr.rect.isCollidingOrOverlapping(ball.rect))
}
//izvršava se svaki game tick dok je gameState = GameStatesEnum.gameOver
function processGameOver() {
    ctx.font = "bold 40px Verdana";
    ctx.fillStyle = "#ffff00";
    ctx.textAlign = "center";
    ctx.textbaseline = "middle";
    ctx.fillText("GAME OVER", canvasProperties.width / 2, canvasProperties.height / 2);
    ctx.font = "bold italic 18px Verdana";
    ctx.fillText("Press SPACE to play again", canvasProperties.width / 2, canvasProperties.height / 2 + 20);
    updateHighScore(Score);
    //console.log(Score)
}
//izvršava se svaki game tick dok je gameState = GameStatesEnum.victory
function processVictory() {
    ctx.font = "bold 40px Verdana";
    ctx.fillStyle = "#aaffaa";
    ctx.textAlign = "center";
    ctx.textbaseline = "middle";
    ctx.fillText("VICTORY", canvasProperties.width / 2, canvasProperties.height / 2);
    ctx.font = "bold italic 18px Verdana";
    ctx.fillText("Press SPACE to play again", canvasProperties.width / 2, canvasProperties.height / 2 + 20);
    updateHighScore(Score);
}

//što se animira u ovisnosti vrijednosti gameState varijable
function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, c.width, c.height); //pobrisati canvas od prošlog game ticka
    if (gameState === GameStatesEnum.startScreen) {
        processStartScreen();
    } else if (gameState === GameStatesEnum.active) {
        processActive();
    } else if (gameState === GameStatesEnum.gameOver) {
        processGameOver();
    } else if (gameState === GameStatesEnum.victory) {
        processVictory();
    }
}
animate();

window.addEventListener("load", onLoad);

/* window.addEventListener("keydown", function (e) {
    console.log(e)
}); */
