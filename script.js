// --- 1. Recipe Definition ---
// Base Recipe from 'Priyanka.xls - Sheet1.csv' where Flour is 200g
const BASE_RECIPE = {
    // Flour is the base ingredient for calculation
    'Flour': 200.0, 
    'Baking powder': 6.0,
    'Baking Soda': 6.0,
    'Sugar': 46.0,
    'Olive Oil': 80.0,
    // Ingredient '7.0,Vanila Essence,6.0' is present in the file
    'Vanila Essence': 6.0,
    'Walnut': 40.0,
    // 'Banana Piece' amount is 2.0 in the file. Assuming this is a weight (2g) or 2 pieces total, 
    // it is included in the proportional calculation like all others.
    'Banana Piece (Total Weight)': 2.0, 
    'Milk': 100.0
};

/**
 * Calculates and displays the required ingredient amounts based on the desired flour amount.
 */
function calculateRecipe() {
    const flourInput = document.getElementById('flourAmount');
    const resultsContainer = document.getElementById('results-table');
    const desiredFlour = parseFloat(flourInput.value);

    // Basic input validation
    if (isNaN(desiredFlour) || desiredFlour <= 0) {
        resultsContainer.innerHTML = '<p class="error">Please enter a valid amount for Flour (in grams).</p>';
        return;
    }

    // Determine the scale factor relative to the base recipe (200g Flour)
    const scaleFactor = desiredFlour / BASE_RECIPE['Flour'];
    
    let html = '';
    
    // Iterate over the base recipe to calculate new amounts
    for (const ingredient in BASE_RECIPE) {
        const baseAmount = BASE_RECIPE[ingredient];
        const calculatedAmount = baseAmount * scaleFactor;
        
        // Format the amount: Round to 2 decimal places, or integer if it's a whole number
        const formattedAmount = Number.isInteger(calculatedAmount) ? calculatedAmount.toFixed(0) : calculatedAmount.toFixed(2);

        html += `
            <div class="ingredient-row">
                <span class="ingredient-name">${ingredient}:</span>
                <span class="ingredient-amount">${formattedAmount} gms</span>
            </div>
        `;
    }

    // Update the results display
    resultsContainer.innerHTML = html;
}

// Run calculation on load with the default value (200)
document.addEventListener('DOMContentLoaded', calculateRecipe); 

// --- 2. PWA Registration (Offline Capabilities) ---
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('ServiceWorker registered:', registration.scope);
            })
            .catch(error => {
                console.log('ServiceWorker registration failed:', error);
            });
    });
}

// --- 3. Install Prompt Logic ---
let deferredPrompt;
const installButton = document.getElementById('install-button');

window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event so it can be triggered later.
    deferredPrompt = e;
    // Update UI notify the user they can add to home screen
    installButton.style.display = 'block';
});

installButton.addEventListener('click', (e) => {
    // Hide the install button
    installButton.style.display = 'none';
    // Show the install prompt
    deferredPrompt.prompt();
    // Wait for the user to respond to the prompt
    deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
            console.log('User accepted the A2HS prompt');
        } else {
            console.log('User dismissed the A2HS prompt');
        }
        deferredPrompt = null;
    });
});