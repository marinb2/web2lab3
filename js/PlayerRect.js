import { playerRectProperties } from "./properties.js"
import { genericRect } from "./genericRect.js";
// "nasljeđuje genericRect" i dodatna logika za pomicanje sa strelicama
export function PlayerRect() {
    this.rect = new genericRect(
        playerRectProperties.x,
        playerRectProperties.y,
        playerRectProperties.width,
        playerRectProperties.height,
        playerRectProperties.fillColor,
        playerRectProperties.outlineColor,
        playerRectProperties.lineWidth
    )

    this.speed = playerRectProperties.speed

    this.updatePosition = function (keysDown) {
        if (keysDown.has("ArrowLeft")) {
            this.rect.x -= this.speed;
        }
        if (keysDown.has("ArrowRight")) {
            this.rect.x += this.speed;
        }
    }
}