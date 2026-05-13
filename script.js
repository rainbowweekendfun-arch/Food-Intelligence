document.addEventListener('DOMContentLoaded', () => {
    const imageUpload = document.getElementById('imageUpload');
    const analyzeButton = document.getElementById('analyzeButton');
    const previewImage = document.getElementById('previewImage');
    const imagePreviewContainer = document.getElementById('imagePreview');
    const resultsSection = document.getElementById('resultsSection');
    const loadingSpinner = document.getElementById('loadingSpinner');

    const foodNameElement = document.getElementById('foodName');
    const caloriesElement = document.getElementById('calories');
    const ingredientsList = document.getElementById('ingredientsList');
    const healthRatingElement = document.getElementById('healthRating');
    const healthPercentageElement = document.getElementById('healthPercentage');
    const recipeProcedureElement = document.getElementById('recipeProcedure');

    let uploadedImageBase64 = null;

    // Handle image upload and preview
    imageUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                previewImage.src = e.target.result;
                previewImage.style.display = 'block';
                imagePreviewContainer.style.background = 'none'; // Remove placeholder text
                analyzeButton.disabled = false;
                uploadedImageBase64 = e.target.result.split(',')[1]; // Get base64 string without data type prefix
            };
            reader.readAsDataURL(file);
        } else {
            previewImage.src = '';
            previewImage.style.display = 'none';
            imagePreviewContainer.style.background = '#ecf0f1'; // Restore placeholder background
            analyzeButton.disabled = true;
            uploadedImageBase64 = null;
        }
    });

    // Handle analysis button click
    analyzeButton.addEventListener('click', async () => {
        if (!uploadedImageBase64) {
            alert('Please upload a food image first!');
            return;
        }

        // Show loading spinner and results section
        resultsSection.style.display = 'block';
        loadingSpinner.style.display = 'block';
        clearResults();

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // --- Start of AI API Integration (Placeholder) ---
        // In a real application, you would send `uploadedImageBase64` to an AI API.
        // Example with Clarifai (conceptual, requires actual API setup):
        /*
        const CLARIFAI_API_KEY = 'YOUR_CLARIFAI_API_KEY'; // Get from Clarifai dashboard
        const CLARIFAI_FOOD_MODEL_ID = 'YOUR_FOOD_DETECTION_MODEL_ID'; // e.g., 'food-item-recognition' or similar

        try {
            const response = await fetch(`[api.clarifai.com](https://api.clarifai.com/v2/models/${CLARIFAI_FOOD_MODEL_ID}/outputs)`, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Key ${CLARIFAI_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    "inputs": [
                        { "data": { "image": { "base64": uploadedImageBase64 } } }
                    ]
                })
            });
            const data = await response.json();
            // Process Clarifai data to extract food items
            const detectedFoodItem = data.outputs[0].data.concepts[0].name; // Simplified for example

            // Then use another API (e.g., Wolfram Alpha for nutrition)
            // const WOLFRAM_ALPHA_APP_ID = 'YOUR_WOLFRAM_ALPHA_APP_ID';
            // const nutritionResponse = await fetch(`[api.wolframalpha.com](https://api.wolframalpha.com/v2/query?...&input=${detectedFoodItem})`);
            // ... and so on
        } catch (error) {
            console.error("Error during API call:", error);
            foodNameElement.textContent = "Error detecting food.";
            loadingSpinner.style.display = 'none';
            return;
        }
        */

        // --- For demonstration, using dummy data based on "gulab jamun" prompt ---
        let detectedFood = "Gulab Jamun"; // This would come from your AI model
        let calories = "Approx. 150-200 kcal per piece";
        let ingredients = ["Milk solids (khoya/mawa)", "Sugar", "Flour", "Ghee", "Cardamom", "Rosewater (for syrup)"];
        let healthRating = "Unhealthy";
        let healthPercentage = "Not healthy (approx. 10% healthy score due to high sugar/fat)";
        let recipe = `
            **Ingredients:**
            * 1 cup milk powder
            * 2 tbsp all-purpose flour
            * 1 tbsp ghee (clarified butter)
            * Milk (as needed to knead dough)
            * Oil/Ghee for frying
            * For Sugar Syrup: 2 cups sugar, 1 cup water, cardamom pods, few strands of saffron, dash of rose water.

            **Procedure:**
            1. **Prepare Dough:** Mix milk powder, flour, and ghee. Add small amounts of milk and gently knead to form a soft, non-sticky dough. Don't over-knead.
            2. **Form Balls:** Divide the dough into small, smooth balls (no cracks).
            3. **Fry Gulab Jamuns:** Heat oil or ghee in a deep pan on low flame. Fry the balls slowly until golden brown from all sides, ensuring they cook evenly inside.
            4. **Prepare Sugar Syrup:** In another pan, combine sugar and water. Bring to a boil, then simmer until slightly sticky. Add cardamom, saffron, and rose water.
            5. **Soak:** Immediately transfer the hot fried gulab jamuns into the warm sugar syrup. Let them soak for at least 30 minutes to absorb the syrup and become soft.
            6. **Serve:** Serve warm or chilled, optionally garnished with chopped nuts.
        `;


        // Populate the results
        foodNameElement.textContent = detectedFood;
        caloriesElement.textContent = calories;

        ingredientsList.innerHTML = ''; // Clear previous ingredients
        ingredients.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            ingredientsList.appendChild(li);
        });

        healthRatingElement.textContent = healthRating;
        healthPercentageElement.textContent = healthPercentage;
        recipeProcedureElement.innerHTML = recipe; // Use innerHTML for formatted recipe

        // Hide loading spinner
        loadingSpinner.style.display = 'none';
    });

    // Helper function to clear previous results
    function clearResults() {
        foodNameElement.textContent = '';
        caloriesElement.textContent = '';
        ingredientsList.innerHTML = '';
        healthRatingElement.textContent = '';
        healthPercentageElement.textContent = '';
        recipeProcedureElement.textContent = '';
    }
});
