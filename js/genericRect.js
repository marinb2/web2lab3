//logika za koliziju, iscrtavanje... koriste ga osali objekti u igri
export function genericRect(x, y, width, height, fillColor, outlineColor, lineWidth) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.fillColor = fillColor;
    this.outlineColor = outlineColor;
    this.lineWidth = lineWidth;

    this.draw = function (ctx) {
        ctx.save();
        ctx.fillStyle = this.fillColor;
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#11ff11";
        //VAŽNA NAPOMENA: u većini koda postoje čudni pomaci od 1/2 jer sam tu odlučio crtat objekte tako da je (x,y) sredina tog objekta a ne gornji lijevi rub - nije mi se dalo kasnije mijenjat
        ctx.fillRect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);

        ctx.strokeStyle = this.outlineColor;
        ctx.lineWidth = this.lineWidth;
        ctx.strokeRect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);
        ctx.restore();
    }

    this.debugPrint = function () {
        console.log("x: " + this.x + ", y: " + this.y)
    }

    this.isCollidingOrOverlapping = function (other) {
        return (
            this.x - this.width * 1/2 < other.x - other.width * 1/2 + other.width &&
            other.x - other.width * 1/2 < this.x - this.width * 1/2 + this.width &&
            this.y - this.height * 1/2 < other.y - other.height * 1/2 + other.height &&
            other.y - other.height * 1/2 < this.y - this.height * 1/2 + this.height
        );
    }

    this.setPosition = function(x, y){
        this.x = x;
        this.y = y;
    }

}