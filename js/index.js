
let endpoint = "https://my.meteoblue.com/images/meteogram_14day?lat=35.2621&lon=-81.1873&asl=245&tz=America%2FNew_York&apikey=kInEuy5XoQvYJSde&format=png&dpi=72&lang=en&temperature_units=F&precipitation_units=inch&windspeed_units=mph&location_name=Gastonia"
// Weather API only fetches 100 reports per month!

async function getWeather() {
  const response = await fetch(endpoint);
  // 1. Extract the raw binary image data as a Blob object
  const imageBlob = await response.blob();
  // 2. Create the temporary browser URL pointing to that Blob
  const imageObjectURL = URL.createObjectURL(imageBlob);
  document.getElementById("weather-image").src = imageObjectURL;
}

getWeather()

// Date formatter at bottom of page
const options = { year: 'numeric', month: 'long', day: 'numeric' };
document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-US', options);
