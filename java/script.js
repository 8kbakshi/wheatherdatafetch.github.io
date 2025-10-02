const button = document.getElementById("Search-button");
const input = document.getElementById("city-input");

const cityName = document.getElementById("city-name");
const cityTime = document.getElementById("city-time");
const cityTemp = document.getElementById("city-temp");

async function getData(city) {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=2c81a9dc69d54cc885b170756250210&q=${city}&aqi=yes`
  );
  return await response.json();
}

button.addEventListener("click", async () => {
  const value = input.value.trim();
  if (!value) {
    alert("Please enter a city name!");
    return;
  }

  try {
    const result = await getData(value);

    cityName.innerText = `${result.location.name}, ${result.location.region}, ${result.location.country}`;
    cityTime.innerText = `Local Time: ${result.location.localtime}`;
    cityTemp.innerText = `Temp: ${result.current.temp_c}°C`;
  } catch (error) {
    cityName.innerText = "City not found!";
    cityTime.innerText = "";
    cityTemp.innerText = "";
    console.error(error);
  }
});
