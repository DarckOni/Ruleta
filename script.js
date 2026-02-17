const wheel = document.getElementById('wheel');
const spinBtn = document.getElementById('spinBtn');
const resultDisplay = document.getElementById('resultDisplay');

// Lista exactă a celor 16 segmente în ordinea desenată de tine
const segments = [
    "Demon", "Craniu", "Caracatiță", "Clepsidră", 
    "Diamant", "Floare", "Clopot", "Mătură", 
    "Lună", "Pumnal", "Colivie", "Torță", 
    "Ochi", "Turn", "Sirenă", "Șarpe"
];

let currentRotation = 0;

spinBtn.addEventListener('click', () => {
    // 1. Dezactivăm butonul
    spinBtn.disabled = true;
    resultDisplay.innerText = "Se învârte...";

    // 2. Alegem un segment random
    const randomIndex = Math.floor(Math.random() * segments.length);
    
    // 3. Calculăm rotația
    // 360 / 16 = 22.5 grade per segment
    const segmentAngle = 360 / segments.length;
    
    // Adăugăm 10 ture complete + unghiul segmentului
    // Folosim o logică pentru a "nimeri" fix în mijlocul segmentului
    const spins = 3600; 
    const targetRotation = spins + (randomIndex * segmentAngle);
    
    currentRotation += targetRotation;
    
    // 4. Aplicăm animația
    wheel.style.transform = `rotate(${-currentRotation}deg)`;

    // 5. Afișăm rezultatul după 5 secunde
    setTimeout(() => {
        spinBtn.disabled = false;
        
        // Calculăm care segment a ajuns la ora 12
        const finalAngle = currentRotation % 360;
        const winningIndex = Math.floor(finalAngle / segmentAngle) % segments.length;
        
        resultDisplay.innerText = `Ai nimerit: ${segments[winningIndex]}!`;
    }, 5000);
});
