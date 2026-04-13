// search.js - Brand Search & Listing
// Uses global 'cars', 'brands', and 'formatPrice' from data.js

const brandsGrid = document.getElementById('brandsGrid');
  const brandResults = document.getElementById('brandResults');
  const resultBrandTitle = document.getElementById('resultBrandTitle');
  const brandCarsGrid = document.getElementById('brandCarsGrid');
  const noBrandResults = document.getElementById('noBrandResults');
  
  function renderBrands() {
      if(!brandsGrid) return;

      brandsGrid.innerHTML = brands.map(brand => `
          <div class="brand-card" data-brand="${brand.name}">
              <i class="ph ${brand.icon}"></i>
              <h3>${brand.name}</h3>
          </div>
      `).join('');
  
      document.querySelectorAll('.brand-card').forEach(card => {
          card.addEventListener('click', (e) => {
              document.querySelectorAll('.brand-card').forEach(c => c.classList.remove('active'));
              const target = e.currentTarget;
              target.classList.add('active');
              
              const brandName = target.getAttribute('data-brand');
              showBrandResults(brandName);
          });
      });
  }
  
  function createCarCardHTML(car, index) {
      // Classic layout uses staggered grids. We apply offset conditionally.
      const isOffset = (index % 2 !== 0) ? 'offset-down' : '';
      const aspectClass = (index % 2 === 0) ? 'aspect-landscape' : 'aspect-portrait';
      
      return `
          <article class="car-item ${isOffset} reveal active">
              <div class="car-image-wrapper ${aspectClass}">
                  <img src="${car.image}" alt="${car.make} ${car.model}">
              </div>
              <div class="car-meta">
                  <span class="car-year">${car.year}</span>
                  <h3>${car.model}</h3>
                  <p class="car-price">${formatPrice(car.price)}</p>
                  <a href="car.html?id=${car.id}" class="link-animate">Explore History</a>
              </div>
          </article>
      `;
  }
  
  function showBrandResults(brandName) {
      resultBrandTitle.textContent = brandName;
      brandResults.style.display = 'block';
      
      const filteredCars = cars.filter(c => c.make === brandName);
      
      if (filteredCars.length === 0) {
          brandCarsGrid.innerHTML = '';
          noBrandResults.classList.remove('hidden');
      } else {
          noBrandResults.classList.add('hidden');
          brandCarsGrid.innerHTML = filteredCars.map((car, i) => createCarCardHTML(car, i)).join('');
      }
  
      setTimeout(() => {
          brandResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
  }
  
    document.addEventListener('DOMContentLoaded', () => {
        renderBrands();
        // Show featured cars by default (e.g. Aston Martin)
        showBrandResults('Aston Martin');
    });
