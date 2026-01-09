//Rectanlge Class
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    area() {
        return this.width * this.height;
    }

    perimeter() {
        return 2 * (this.width + this.height);
    }
}

//Circle Class
class Circle {
    constructor(radius) {
        this.radius = radius;
    }

    area() {
        return Math.PI * this.radius ** 2;
    }

    circumference() {
        return 2 * Math.PI * this.radius;
    }
}

//Main
let width = parseFloat(prompt("Enter the width of the rectangle: "));
let height = parseFloat(prompt("Enter the height of the rectangle: "));

//Create Rect Object
let rect = new Rectangle(width, height);

console.log("Rectangle Results:")
console.log(`Rectangle Area: ${rect.area()}`);
console.log(`Rectangle Perimeter: ${rect.perimeter()}`);

//User rect width as circle radius

let circ = new Circle(width);

console.log("Circle Results:");
console.log(`Circle Area: ${circ.area()}`);
console.log(`Circle Circumference: ${circ.circumference()}`);
