// const API_KEY = `3265874a2c77ae4a04bb96236a642d2f`;
const projectWeather = "7d0fec740d70ea0ade060fd412be4910";

// const API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

// const IMG_URL=`https:openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

const form = document.querySelector("form");
const search = document.querySelector("#searchWeather");
const output = document.querySelector(".output");

showWeather = (data) => {
  console.log(data);
  if (data.cod === "404") {
    output.innerHTML = `<h2> City Not Found <h2>`;
    return;
  }

  const IMG_URL = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  output.innerHTML = `  <div class="img">
                <img src="${IMG_URL}" alt="Weather icon" id="logo">
          </div>
          <div class="Weather">
                <h2>${data.main.temp}</h2>
                <h4>${data.weather[0].description}</h4>
          </div>`;
};

findWeather = async (city) => {
  console.log(city);
  output.innerHTML = `<h2> Loading... <h2>`;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${projectWeather}&units=metric`;
  const response = await fetch(url);
  const data = await response.json();

  showWeather(data);
};

form.addEventListener("submit", (event) => {
  findWeather(search.value);
  event.preventDefault();
});
