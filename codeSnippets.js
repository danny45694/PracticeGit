/* fetch('https://geocoding-api.open-meteo.com/v1/search?name=paramount&count=1&language=en&format=json')
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error(error));
*/

const cityInput = document.querySelector(".weatherForm");

cityInput.addEventListener("submit", event => {
    event.preventDefault();
    city = event.value;
    console.log(city);
});



let newVariable = [];

async function generateNewVariable() {
    newVariable = [];
    await fetch('https://geocoding-api.open-meteo.com/v1/search?name=paramount&count=1&language=en&format=json')
        .then(response => response.json())
        .then(data => {
            newVariable = data; // Store the data in newVariable
            console.log(newVariable.results[0].name); // Access the correct property of the JSON response
        })
        .catch(error => console.error('Error fetching data:', error));
}

// Call the function to test
generateNewVariable();



/* 
function test() {
fetch('https://geocoding-api.open-meteo.com/v1/search?name=paramount&count=1&language=en&format=json')
.then(response => {
    return response.json();
})
.then(data => console.log(data))
}
*/