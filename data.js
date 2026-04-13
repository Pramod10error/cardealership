// --- Shared Automotive Data ---
window.cars = [
    {
        id: 1, make: 'Aston Martin', model: 'DB5', year: 1964, price: 1250000,
        image: 'images/aston_martin.png',
        specs: { hp: 282, accel: '8.0s', topSpeed: '143 mph' },
        desc: 'Often billed as the most famous car in the world, the Aston Martin DB5 is a British luxury grand tourer that defined an era. Finished in the iconic Silver Birch, this specific chassis underwent a meticulous nut-and-bolt restoration.'
    },
    {
        id: 2, make: 'Jaguar', model: 'E-Type Series 1', year: 1961, price: 285000,
        image: 'images/aston_martin.png',
        specs: { hp: 265, accel: '7.0s', topSpeed: '150 mph' },
        desc: 'Enzo Ferrari famously called it "the most beautiful car ever made." The Series 1 E-Type is the purest expression of Jaguar’s sensuous aerodynamic styling, featuring the revered 3.8-liter straight-six engine.'
    },
    {
        id: 3, make: 'Porsche', model: '356A Speedster', year: 1956, price: 410000,
        image: 'images/porsche.png',
        specs: { hp: 60, accel: '13.9s', topSpeed: '100 mph' },
        desc: 'The Speedster was a stripped-down, low-cost sports car aimed squarely at the American market. It quickly became an icon of minimalist, lightweight performance. This example is stunning in Aquamarine Blue.'
    },
    {
        id: 4, make: 'Porsche', model: '911 Carrera RS 2.7', year: 1973, price: 925000,
        image: 'images/porsche.png',
        specs: { hp: 210, accel: '5.8s', topSpeed: '152 mph' },
        desc: 'The iconic "ducktail." The Carrera RS 2.7 was built as a homologation special and remains one of the most highly sought-after driver\'s cars ever produced by Porsche.'
    },
    {
        id: 5, make: 'Ferrari', model: '250 GTO', year: 1962, price: 45000000,
        image: 'images/ferrari.png',
        specs: { hp: 300, accel: '6.1s', topSpeed: '174 mph' },
        desc: 'The holy grail of classic cars. The 250 GTO is the ultimate distillation of Ferrari\'s 1960s motorsport prowess, blending breathtaking Giotto Bizzarrini styling with a screaming Colombo V12.'
    },
    {
        id: 6, make: 'Lamborghini', model: 'Miura P400 SV', year: 1966, price: 3500000,
        image: 'images/ferrari.png',
        specs: { hp: 385, accel: '5.5s', topSpeed: '174 mph' },
        desc: 'The car that invented the supercar. The Miura is a masterpiece of design by Marcello Gandini at Bertone, featuring a mid-mounted V12 engine that stunned the world at its debut.'
    },
    {
        id: 7, make: 'Mercedes-Benz', model: '300SL Gullwing', year: 1954, price: 1800000,
        image: 'images/mercedes.png',
        specs: { hp: 215, accel: '8.8s', topSpeed: '161 mph' },
        desc: 'An automotive icon defined by its unique gull-wing doors. The 300SL was the fastest production car of its time and a direct descendant of the W194 race car.'
    },
    {
        id: 8, make: 'Ferrari', model: 'F40', year: 1987, price: 2900000,
        image: 'images/ferrari.png',
        specs: { hp: 471, accel: '3.8s', topSpeed: '201 mph' },
        desc: 'The last car personally approved by Enzo Ferrari. The F40 was a celebration of 40 years of Ferrari, built with raw performance as its only objective. It remains a pinnacle of driver engagement.'
    },
    {
        id: 9, make: 'Shelby', model: 'Cobra 427 S/C', year: 1965, price: 2100000,
        image: 'images/mercedes.png',
        specs: { hp: 425, accel: '4.2s', topSpeed: '164 mph' },
        desc: 'Carroll Shelby\'s ultimate creation. By stuffing a massive 427 cubic inch Ford V8 into a lightweight British chassis, Shelby created a beast that would dominate track and street alike.'
    },
    {
        id: 10, make: 'McLaren', model: 'F1', year: 1992, price: 20000000,
        image: 'images/porsche.png',
        specs: { hp: 627, accel: '3.2s', topSpeed: '240 mph' },
        desc: 'The greatest supercar of all time. Engineered by Gordon Murray with no compromises, the F1 features a central driving position, gold-lined engine bay, and a naturally aspirated BMW V12.'
    },
    {
        id: 11, make: 'Rolls-Royce', model: 'Silver Cloud III', year: 1962, price: 150000,
        image: 'images/mercedes.png',
        specs: { hp: 220, accel: '10.5s', topSpeed: '115 mph' },
        desc: 'The epitome of British luxury and grace. The Silver Cloud was the last Rolls-Royce to be built with a separate chassis, allowing for some of the most elegant coachbuilt bodies in history.'
    },
    {
        id: 12, make: 'Bentley', model: '4½ Litre "Blower"', year: 1929, price: 4500000,
        image: 'images/mercedes.png',
        specs: { hp: 240, accel: '12.0s', topSpeed: '125 mph' },
        desc: 'Brute strength and heroic proportions. Sir Henry "Tim" Birkin\'s supercharged Bentleys were the mechanical expression of the "Bentley Boys" era of racing at Le Mans.'
    },
    {
        id: 13, make: 'BMW', model: '507 Roadster', year: 1956, price: 2400000,
        image: 'images/mercedes.png',
        specs: { hp: 150, accel: '11.1s', topSpeed: '122 mph' },
        desc: 'One of the most beautiful BMWs ever created. Originally intended for the American market, the 507 was expensive and rare, with only 252 examples ever produced. It remains a design masterclass.'
    },
    {
        id: 14, make: 'Chevrolet', model: 'Corvette C2 String Ray', year: 1963, price: 185000,
        image: 'images/mercedes.png',
        specs: { hp: 360, accel: '5.9s', topSpeed: '145 mph' },
        desc: 'The iconic "Split Window" coupe. The second generation Corvette introduced the Sting Ray name and remains the most sought-after vintage Vette for its dramatic styling and performance.'
    },
    {
        id: 15, make: 'Bugatti', model: 'Type 57 SC Atlantic', year: 1936, price: 50000000,
        image: 'images/mercedes.png',
        specs: { hp: 210, accel: '11.0s', topSpeed: '125 mph' },
        desc: 'The ultimate expression of Art Deco automotive design. Only four Atlantics were ever built, and only three survive today. It is widely considered the most valuable car in the world.'
    },
    {
        id: 16, make: 'Lamborghini', model: 'Countach LP400', year: 1974, price: 1200000,
        image: 'images/ferrari.png',
        specs: { hp: 375, accel: '5.4s', topSpeed: '179 mph' },
        desc: 'The car that defined the 1970s and 80s "poster car" era. The "Periscopio" LP400 is the purest expression of Marcello Gandini\'s wedge design, before the massive wings and flares of later models.'
    }
];

// Available Brands
window.brands = [
    { name: 'Aston Martin', icon: 'ph-wind' },
    { name: 'Jaguar', icon: 'ph-paw-print' },
    { name: 'Porsche', icon: 'ph-steering-wheel' },
    { name: 'Ferrari', icon: 'ph-flag-checkered' },
    { name: 'Lamborghini', icon: 'ph-lightning' },
    { name: 'Mercedes-Benz', icon: 'ph-star' },
    { name: 'Bentley', icon: 'ph-shield' },
    { name: 'Rolls-Royce', icon: 'ph-crown' },
    { name: 'Bugatti', icon: 'ph-sketch-logo' },
    { name: 'BMW', icon: 'ph-circle-notched' },
    { name: 'Shelby', icon: 'ph-snake' },
    { name: 'McLaren', icon: 'ph-trophy' },
    { name: 'Chevrolet', icon: 'ph-car' }
];

// --- Shared Utility ---
window.formatPrice = (price) => {
    // Very high prices look better as "Price upon request" in classic showrooms
    if(price > 10000000) return "Price Upon Request";
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);
};

