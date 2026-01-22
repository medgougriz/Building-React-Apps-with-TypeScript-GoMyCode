"use strict";
// Frontend script for the Vehicle Management Application
// The Vehicle interface and Car class are defined in vehicle.ts
// Array to store cars
let cars = [];
// Form elements
const carForm = document.getElementById('carForm');
const makeInput = document.getElementById('make');
const modelInput = document.getElementById('model');
const yearInput = document.getElementById('year');
const carsList = document.getElementById('carsList');
// Extend Car class for frontend with additional properties
class CarUI {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
        this.isRunning = false;
    }
    start() {
        this.isRunning = true;
        return `المحرك بدأ التشغيل - ${this.year} ${this.make} ${this.model}`;
    }
    stop() {
        this.isRunning = false;
        return `تم إيقاف المحرك`;
    }
}
// Add car event listener
carForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const make = makeInput.value.trim();
    const model = modelInput.value.trim();
    const year = parseInt(yearInput.value);
    if (make && model && year) {
        const newCar = new CarUI(make, model, year);
        cars.push(newCar);
        // Reset form
        carForm.reset();
        makeInput.focus();
        // Update display
        displayCars();
    }
});
// Display all cars
function displayCars() {
    if (cars.length === 0) {
        carsList.innerHTML = '<p class="empty-message">لا توجد سيارات بعد</p>';
        return;
    }
    carsList.innerHTML = cars
        .map((car, index) => `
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
function startCar(index) {
    const car = cars[index];
    const message = car.isRunning ? car.stop() : car.start();
    // Show message
    showNotification(message);
    // Update display
    displayCars();
}
// Delete car
function deleteCar(index) {
    if (confirm('هل تريد حذف هذه السيارة؟')) {
        cars.splice(index, 1);
        displayCars();
    }
}
// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'status-message';
    notification.textContent = message;
    const carsList = document.getElementById('carsList');
    if (carsList) {
        carsList.insertBefore(notification, carsList.firstChild);
    }
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}
// Initialize display
displayCars();
