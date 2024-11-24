/* fetch('https://geocoding-api.open-meteo.com/v1/search?name=paramount&count=1&language=en&format=json')
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error(error));
*/

function test() {
fetch('https://geocoding-api.open-meteo.com/v1/search?name=paramount&count=1&language=en&format=json')
.then(response => {
    return response.json();
})
.then(data => console.log(data))
}