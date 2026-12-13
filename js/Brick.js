import { genericRect } from "./genericRect.js";
import { bricksProperties } from "./properties.js";

export function Brick(x, y, fillColor) {
    this.rect = new genericRect(
        x,
        y,
        bricksProperties.width,
        bricksProperties.height,
        fillColor,
        undefined,
        undefined
    )
}