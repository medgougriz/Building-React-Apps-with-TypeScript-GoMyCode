// Frontend script for the Vehicle Management Application
// The Vehicle interface and Car class are defined in vehicle.ts

// Array to store cars
let cars: any[] = [];

// Form elements
const carForm = document.getElementById('carForm') as HTMLFormElement;
const makeInput = document.getElementById('make') as HTMLInputElement;
const modelInput = document.getElementById('model') as HTMLInputElement;
const yearInput = document.getElementById('year') as HTMLInputElement;
const carsList = document.getElementById('carsList') as HTMLDivElement;

// Extend Car class for frontend with additional properties
class CarUI {
    make: string;
    model: string;
    year: number;
    isRunning: boolean;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
        this.isRunning = false;
    }

    start(): string {
        this.isRunning = true;
        return `المحرك بدأ التشغيل - ${this.year} ${this.make} ${this.model}`;
    }

    stop(): string {
        this.isRunning = false;
        return `تم إيقاف المحرك`;
    }
}

// Add car event listener
carForm.addEventListener('submit', (e: Event): void => {
    e.preventDefault();

    const make: string = makeInput.value.trim();
    const model: string = modelInput.value.trim();
    const year: number = parseInt(yearInput.value);

    if (make && model && year) {
        const newCar: CarUI = new CarUI(make, model, year);
        cars.push(newCar);
        
        // Reset form
        carForm.reset();
        makeInput.focus();

        // Update display
        displayCars();
    }
});

// Display all cars
function displayCars(): void {
    if (cars.length === 0) {
        carsList.innerHTML = '<p class="empty-message">لا توجد سيارات بعد</p>';
        return;
    }

    carsList.innerHTML = cars
        .map((car: CarUI, index: number): string => `
            <div class="car-card">
                <div class="car-info">
                    <h3>🚗 ${car.make} ${car.model}</h3>
                    <p><strong>السنة:</strong> ${car.year}</p>
                    <p><strong>الحالة:</strong> ${car.isRunning ? '⚙️ المحرك يعمل' : '⏸️ المحرك متوقف'}</p>
                </div>
                <div class="car-actions">
                    <button class="btn-start" onclick="startCar(${index})">
                        ${car.isRunning ? 'إيقاف' : 'تشغيل'}
                    </button>
                    <button class="btn-delete" onclick="deleteCar(${index})">حذف</button>
                </div>
            </div>
        `)
        .join('');
}

// Start/Stop car
function startCar(index: number): void {
    const car: CarUI = cars[index];
    const message: string = car.isRunning ? car.stop() : car.start();
    
    // Show message
    showNotification(message);
    
    // Update display
    displayCars();
}

// Delete car
function deleteCar(index: number): void {
    if (confirm('هل تريد حذف هذه السيارة؟')) {
        cars.splice(index, 1);
        displayCars();
    }
}

// Show notification
function showNotification(message: string): void {
    const notification: HTMLDivElement = document.createElement('div');
    notification.className = 'status-message';
    notification.textContent = message;
    
    const carsList: HTMLElement | null = document.getElementById('carsList');
    if (carsList) {
        carsList.insertBefore(notification, carsList.firstChild);
    }
    
    // Remove notification after 3 seconds
    setTimeout((): void => {
        notification.remove();
    }, 3000);
}

// Initialize display
displayCars();
