import { genericRect } from "./genericRect.js";
import { canvasProperties, ballProperties } from "./properties.js";

// "nasljeđuje" genericRect, dodatna logika za kretanje, odbijanje od zidove i palicu i detekciju jel loptica otišla izvan ekrana prema dolje
export function Ball() {
    this.rect = new genericRect(
        ballProperties.x,
        ballProperties.y,
        ballProperties.width,
        ballProperties.height,
        ballProperties.fillColor,
        ballProperties.outlineColor,
        ballProperties.lineWidth
    )
    this.xdirection = ballProperties.xdirection
    this.ydirection = ballProperties.ydirection
    this.speed = ballProperties.speed

    this.updatePosition = function () {
        this.rect.x = this.rect.x + this.xdirection * this.speed
        this.rect.y = this.rect.y + this.ydirection * this.speed
    }

    this.bounceOffWalls = function () {
        if (this.rect.x + this.rect.width * 1 / 2 > canvasProperties.width || this.rect.x < 0) {
            this.xdirection = this.xdirection * -1
        }
        if (this.rect.y - this.rect.height * 1 / 2 < 0) {
            this.ydirection = this.ydirection * -1
        }
    }

    this.debugPrint = function () {
        console.log("x: " + this.rect.x + ", y: " + this.rect.y)
        console.log("xdir: " + this.xdirection + ", ydir: " + this.ydirection)
    }

    /* this.normaliseSpeed = function(){
        tempx = this.rect.x
        tempy = this.rect.y
        this.rect.x = tempx / Math.sqrt(tempx**2 + tempy**2)
        this.rect.y = tempy / Math.sqrt(tempx**2 + tempy**2)
    } */

    this.bounceOffPlayer = function (player) {
        if (Math.abs(this.rect.y + this.rect.height * 1 / 2 - (player.rect.y - player.rect.height * 1 / 2)) <= this.speed) {
            this.ydirection = this.ydirection * -1;
            //this.ydirection = this.rect.y - player.rect.y;
        }
        if (this.rect.x < player.rect.x) {
            this.xdirection = -1;
        } else {
            this.xdirection = 1;
        }
       //this.xdirection = this.rect.x - player.rect.x
       //this.normaliseSpeed();
    }

    this.bounceOffBrick = function (brick) {
        if (Math.abs((this.rect.y - this.rect.height * 1 / 2) - (brick.rect.y + brick.rect.height * 1 / 2)) <= this.speed) {
            this.ydirection = 1
        }
        if (Math.abs((brick.rect.y - brick.rect.height * 1 / 2) - (this.rect.y + this.rect.height * 1 / 2)) <= this.speed) {
            console.log("bounce up pls")
            this.debugPrint()
            brick.rect.debugPrint()
            this.ydirection = -1
        }
        if (Math.abs(this.rect.x + this.rect.width * 1 / 2 - (brick.rect.x - brick.rect.width * 1 / 2)) <= this.speed) {
            this.xdirection = -1
        }
        if (Math.abs(brick.rect.x + brick.rect.width * 1 / 2 - (this.rect.x - this.rect.width * 1 / 2)) <= this.speed) {
            this.xdirection = 1

        }

        //detekcija jeli loptica "udarila od rub" cigle uz grace window od ball.speed
        if (
            (Math.abs((this.rect.y - this.rect.height * 1 / 2) - (brick.rect.y + brick.rect.height * 1 / 2)) <= this.speed &&
            Math.abs(this.rect.x + this.rect.width * 1 / 2 - (brick.rect.x - brick.rect.width * 1 / 2)) <= this.speed) ||
            (Math.abs((this.rect.y - this.rect.height * 1 / 2) - (brick.rect.y + brick.rect.height * 1 / 2)) <= this.speed &&
            Math.abs(brick.rect.x + brick.rect.width * 1 / 2 - (this.rect.x - this.rect.width * 1 / 2)) <= this.speed) ||
            (Math.abs((brick.rect.y - brick.rect.height * 1 / 2) - (this.rect.y + this.rect.height * 1 / 2)) <= this.speed &&
            Math.abs(this.rect.x + this.rect.width * 1 / 2 - (brick.rect.x - brick.rect.width * 1 / 2)) <= this.speed) ||
            (Math.abs((brick.rect.y - brick.rect.height * 1 / 2) - (this.rect.y + this.rect.height * 1 / 2)) <= this.speed &&
            Math.abs(brick.rect.x + brick.rect.width * 1 / 2 - (this.rect.x - this.rect.width * 1 / 2)) <= this.speed)
    ) {
        this.speed = this.speed * 1.01; //ako je loptica udarila od rub cigle malo ubrzaj
    }
    }

    //loptica je otišla prenisko
    this.offSide = function () {
        if (this.rect.y - this.rect.height * 1 / 2 > canvasProperties.height) {
            return true;
        } else { return false }
    }

    

    this.update = function (ctx) {
        this.rect.draw(ctx);
        this.updatePosition();
        this.bounceOffWalls();
        //this.debugPrint()
    }
}