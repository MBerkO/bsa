document.addEventListener('DOMContentLoaded', () => {
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const bsaMostellerEl = document.getElementById('bsa-mosteller');
    const bsaDuboisEl = document.getElementById('bsa-dubois');
    const bsaAverageEl = document.getElementById('bsa-average');
    const resultsContainer = document.getElementById('results-container');
    const themeToggle = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;

    // Theme Management
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        htmlEl.setAttribute('data-theme', savedTheme);
    } else if (prefersDark) {
        htmlEl.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // BSA Calculation
    function calculateBSA() {
        const height = parseFloat(heightInput.value);
        const weight = parseFloat(weightInput.value);

        if (!height || !weight || height <= 0 || weight <= 0) {
            resultsContainer.classList.remove('active');
            return;
        }

        // Mosteller Formula: sqrt((height * weight) / 3600)
        // height in cm, weight in kg
        const mosteller = Math.sqrt((height * weight) / 3600);

        // Du Bois Formula: 0.007184 * height^0.725 * weight^0.425
        // height in cm, weight in kg
        const dubois = 0.007184 * Math.pow(height, 0.725) * Math.pow(weight, 0.425);

        const average = (mosteller + dubois) / 2;

        bsaMostellerEl.textContent = `${mosteller.toFixed(2)} m²`;
        bsaDuboisEl.textContent = `${dubois.toFixed(2)} m²`;
        bsaAverageEl.textContent = `${average.toFixed(2)} m²`;
        
        resultsContainer.classList.add('active');
    }

    heightInput.addEventListener('input', calculateBSA);
    weightInput.addEventListener('input', calculateBSA);
});
