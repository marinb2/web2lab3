//simboličke konstante

export const canvasProperties = {
    width: 800,
    height: 500,
    background: "#000000"
};

export const playerRectProperties = {
    x: 1/2 * canvasProperties.width,
    y: 5/6 * canvasProperties.height,
    width: 2/15 * canvasProperties.width,
    height: 1/20 * canvasProperties.height,
    fillColor: "#FFFFFF",
    outlineColor: "#666666",
    lineWidth: 3,
    speed: 8
}

export const ballProperties = {
    x: playerRectProperties.x,
    y: playerRectProperties.y - playerRectProperties.height,
    width: 20,
    height: 20,
    fillColor: "#FFFFFF",
    outlineColor: "#666666",
    lineWidth: 3,
    xdirection: Math.random() > 0.5 ? 1 : -1,
    ydirection: -1,
    speed: 4,
}

export const bricksProperties = {
    width: 40,
    height: 15,
    rows: 5,
    cols: 10,
    rowColors: {
        color1: "#993300",
        color2: "#ff0000",
        color3: "#ff99CC",
        color4: "#00ff00",
        color5: "#ffff99"
    },
    worthPoints: 1
}

export const GameStatesEnum = {
    startScreen: 0,
    active: 1,
    gameOver: 2,
    victory: 3
};
