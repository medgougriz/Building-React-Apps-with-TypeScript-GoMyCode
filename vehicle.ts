// Define an interface named Vehicle
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Implement a class named Car that implements the Vehicle interface
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  // Constructor that initializes the make, model, and year properties
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implement the start method to log "Car engine started" to the console
  start(): void {
    console.log("Engine started");
    console.log("Car engine started");
  }
}

// Create an instance of the Car class and initialize it with some values
const myCar = new Car("Toyota", "Camry", 2023);

// Call the start method on the instance to verify it works
myCar.start();
