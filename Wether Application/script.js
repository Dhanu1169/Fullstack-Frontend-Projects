"use strict";

const API = "105d96f9a8391f6ac052f906f50a7576";

const enterBtn = document.getElementById("enterBtn");
const welcome = document.querySelector(".welcome-screen");
const app = document.querySelector(".container");

enterBtn.onclick = () => {
  welcome.style.animation = "riseUp 1s reverse forwards";
  setTimeout(() => {
    welcome.style.display = "none";
    app.classList.remove("hidden");
  }, 1000);
};

const dayEl = document.querySelector(".default_day");
const dateEl = document.querySelector(".default_date");
const btn = document.querySelector(".btn_search");
const input = document.querySelector(".input_field");
const icons = document.querySelector(".icons");
const dayInfo = document.querySelector(".day_info");
const list = document.querySelector(".list_content ul");

const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

const today = new Date();
dayEl.textContent = days[today.getDay()];
dateEl.textContent = `${today.getDate()} ${today.toLocaleString("default",{month:"long"})} ${today.getFullYear()}`;

btn.onclick = async (e) => {
  e.preventDefault();
  if (!input.value) return;

  const city = input.value;
  input.value = "";

  icons.innerHTML = "";
  dayInfo.innerHTML = "";
  list.innerHTML = "";

  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API}`);
  const data = await res.json();

  icons.innerHTML = `
    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png">
    <h2>${Math.round(data.main.temp - 273.15)}°C</h2>
    <h3>${data.weather[0].description}</h3>
  `;
  icons.classList.add("fadeIn");

  dayInfo.innerHTML = `
    <div class="content"><span>City</span><span>${data.name}</span></div>
    <div class="content"><span>Humidity</span><span>${data.main.humidity}%</span></div>
    <div class="content"><span>Wind</span><span>${data.wind.speed} km/h</span></div>
  `;
};
