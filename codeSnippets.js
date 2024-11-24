
const form = document.querySelector(".weatherForm"); // Select the form element
const cityInput = document.querySelector(".cityInput"); // Select the input field

form.addEventListener("submit", event => {
    event.preventDefault(); // Prevent the form from refreshing the page
    const city = cityInput.value.trim(); // Get and sanitize the input value
    generateNewVariable(city);
});


let newVariable = [];

async function generateNewVariable(city) {
    newVariable = [];
    await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`)
        .then(response => response.json())
        .then(data => {
            newVariable = data;
            const latitude = newVariable.results[0].latitude; // Store the data in newVariable
            const longitude = newVariable.results[0].longitude;
            console.log(newVariable)
            console.log(latitude);
            console.log(longitude);
            console.log(newVariable.results[0].name); // Access the correct property of the JSON response
        })
        .catch(error => console.error('Error fetching data:', error));
}
