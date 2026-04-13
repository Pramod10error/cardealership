// Uses global 'cars' array and 'formatPrice' from data.js

function getCarIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    return id ? parseInt(id, 10) : null;
}

function populateCarDetails() {
    let carId = getCarIdFromURL();
    const car = cars.find(c => c.id === carId) || cars[0];

    document.title = `${car.year} ${car.make} ${car.model} | Elegance`;

    document.getElementById('carHeroImage').src = car.image;
    document.getElementById('carYearMake').textContent = `${car.year} ${car.make}`;
    document.getElementById('carModel').textContent = car.model;
    document.getElementById('carPrice').textContent = formatPrice(car.price);
    
    document.getElementById('carHp').textContent = `${car.specs.hp} bhp`;
    document.getElementById('carAccel').textContent = car.specs.accel;
    document.getElementById('carTopSpeed').textContent = car.specs.topSpeed;
    
    document.getElementById('carDesc').innerHTML = car.desc || 'Provenance details unavailable.';

    const inquireBtn = document.getElementById('inquireBtn');
    if(inquireBtn) {
        inquireBtn.href = `index.html?inquiry=${encodeURIComponent(car.year + ' ' + car.make + ' ' + car.model)}#contact`;
    }
}

document.addEventListener('DOMContentLoaded', populateCarDetails);
