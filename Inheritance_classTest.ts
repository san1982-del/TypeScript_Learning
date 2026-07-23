//Inheritance
class Car {
    start(){
        console.log(' Car -- start method')
    }
    stop(){
        console.log(' Car -- stop method')
    }
        refuel(){
        console.log(' Car -- refuel method')
    }
}

class BMW extends Car{
   override start(){
        console.log(' BMW -- start method')
    }
    autoparking(){
        console.log(' BMW autoparking')
    }
}

let bmw: BMW = new BMW();
let car: Car = new BMW(); //This is Top Casting
let cars: Car = new Car();

car.start(); // BMW -- start method
car.refuel(); // Car -- refuel method
car.stop(); // Car -- stop method



