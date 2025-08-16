const randomCatButton = document.getElementById("random-cat-button");
const catImageContainer = document.getElementById("cat-image-container");

const randomDogButton = document.getElementById("random-dog-button");
const dogImageContainer = document.getElementById("dog-image-container");

const getWeatherButton = document.getElementById("get-weather");
const weatherOutputContainer = document.getElementById(
  "weather-output-container"
);

const currencyExchangeButton = document.getElementById(
  "currency-exchange-button"
);

const movieIdButton = document.getElementById("movie-id-Button");
const apiKey = "94c921f4cb8d7e0605bc137b163520bf";

const getGitHubUserButton = document.getElementById("user-id-button");
const githubOutputContainer = document.getElementById("github-output");

const jokeContainer = document.getElementById("joke-output");
const randomJokeButton = document.getElementById("random-joke-button");

const kanyeQuoteButton = document.getElementById("kanye-quote-button");
const kanyeOutputContainer = document.getElementById("kanye-output");

async function fetchRandomCat() {
  const response = await fetch("https://cataas.com/cat?json=true");
  const catData = await response.json();
  console.log(catData);

  catImageContainer.innerHTML = "";

  const img = document.createElement("img");
  img.src = catData.url;
  img.style.width = "150px";
  img.style.height = "150px";

  catImageContainer.appendChild(img);
}

randomCatButton.addEventListener("click", fetchRandomCat);

async function fetchRandomDog() {
  const response = await fetch("https://dog.ceo/api/breeds/image/random");
  const dogData = await response.json();
  console.log(dogData);

  dogImageContainer.innerHTML = "";

  const img = document.createElement("img");

  img.src = dogData.message;
  img.style.width = "150px";
  img.style.height = "150px";

  dogImageContainer.appendChild(img);
}

randomDogButton.addEventListener("click", fetchRandomDog);

async function getWeather() {
  const response = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=33.4484&longitude=-112.074&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min&hourly=temperature_2m&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch"
  );
  const weatherData = await response.json();
  console.log(weatherData);

  const maxTemp = weatherData.daily.temperature_2m_max[0];
  const minTemp = weatherData.daily.temperature_2m_min[0];
  const sunrise = weatherData.daily.sunrise[0];
  const sunset = weatherData.daily.sunset[0];
  console.log(
    `Max Temp: ${maxTemp}°f, Min Temp: ${minTemp}°f, Sunrise: ${sunrise}, Sunset: ${sunset}`
  );

  weatherOutputContainer.classList.remove("hidden");
  weatherOutputContainer.innerHTML = `
    <p>Max Temp: ${maxTemp}&deg;f</p>
    <p>Min Temp: ${minTemp}&deg;f</p>
    <p>Sunrise: ${sunrise}</p>
    <p>Sunset: ${sunset}</p>`;
}
getWeatherButton.addEventListener("click", getWeather);

async function getExchangeRates() {
  try {
    const response = await fetch(
      "https://api.frankfurter.dev/v1/latest?base=USD"
    );
    const exchangeData = await response.json();
    console.log(exchangeData);

    const usdAmount = document.getElementById("usd-amount").value;
    const currencyOutputContainer = document.getElementById(
      "currency-output-container"
    );
    const selectCurrency = document
      .getElementById("select-currency")
      .value.toUpperCase();

    const exchangeRate = exchangeData.rates[selectCurrency];

    if (!exchangeRate) {
      currencyOutputContainer.innerHTML = `<p>Currency: ${selectCurrency} not found.</p>`;
      currencyOutputContainer.classList.remove("hidden");
      return;
    }
    const convertedAmount = (usdAmount * exchangeRate).toFixed(2);

    currencyOutputContainer.classList.remove("hidden");
    currencyOutputContainer.innerHTML = `<p>${usdAmount} USD = ${convertedAmount} ${selectCurrency}</p>
        <p>Exchange Rate: 1 USD = ${exchangeRate} ${selectCurrency}</p>`;
    console.log(exchangeData);
  } catch (error) {
    console.error("Error fetching exchange rates;", error);
    currencyOutputContainer.innerHTML =
      "<p>Error fetching exchange rates. Please try again.</p>";
    currencyOutputContainer.classList.remove("hidden");
  }
}
currencyExchangeButton.addEventListener("click", getExchangeRates);

async function getMovies() {
  const moviesOutput = document.getElementById("movies-output");
  const movieIdInput = document.getElementById("movies-id-input");
  const movieId = movieIdInput.value.trim().toLowerCase();

  if (!movieId) {
    moviesOutput.innerHTML = "<p>Please enter a movie name.</p>";
    return;
  }

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5NGM5MjFmNGNiOGQ3ZTA2MDViYzEzN2IxNjM1MjBiZiIsIm5iZiI6MTc1NDk2NzgzNS4xNSwic3ViIjoiNjg5YWFmMWJjYmFkMmM2N2FhMWM2ZjAzIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.6CJbuf7PN0B6R3KwOUiZX4DNeCp_fBQA4Li7wFQwLcY",
    },
  };

  try {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
      options
    );
    const data = await response.json();
    console.log(data);
    const movies = data.results;
    const exactMovie = movies.filter((movie) =>
      movie.title.toLowerCase().includes(movieId)
    );

    moviesOutput.innerHTML = "";

    if (exactMovie.length === 0) {
      moviesOutput.innerHTML = "<p>No movies found.</p>";
      return;
    }
    exactMovie.forEach((movie) => {
      const movieOptions = document.createElement("div");
      movieOptions.classList.add("movie-data");
      movieOptions.innerHTML = `
            <h3>${movie.title}</h3>
            <p>Release Date: ${movie.release_date}</p>
            <p>Overview: ${movie.overview}</p>`;
      moviesOutput.appendChild(movieOptions);
    });
  } catch (error) {
    console.error("Error fetching movies:", error);
    moviesOutput.innerHTML = "<p>Error fetching movies. Please try again.</p>";
  }
}
movieIdButton.addEventListener("click", getMovies);

async function getGitHubUser() {
  const username = document
    .getElementById("github-username-input")
    .value.trim();
  const githubOutputContainer = document.getElementById("github-output");

  githubOutputContainer.innerHTML = "";

  if (!username) {
    githubOutputContainer.innerHTML =
      "<p>Please enter a valid GitHub username.</p>";
    return;
  }

  const response = await fetch(`https://api.github.com/users/${username}`);

  if (response.ok) {
    const userData = await response.json();

    githubOutputContainer.innerHTML = `
         <p>Username: ${userData.login}</p>
         <p>ID: ${userData.id}</p>
         <p><a href="${userData.html_url}" target="_blank">View Profile</a></p>`;
  } else {
    githubOutputContainer.innerHTML =
      "<p>Error fetching user data. Please try again.</p>";
  }
}
getGitHubUserButton.addEventListener("click", getGitHubUser);

async function getRandomJoke() {
  const response = await fetch(
    "https://official-joke-api.appspot.com/random_joke"
  );
  const jokeData = await response.json();
  console.log(jokeData);

  const joke = document.createElement("joke");

  jokeContainer.innerHTML = "";
  jokeContainer.innerHTML = `<p>Setup: ${jokeData.setup}</p>
  <p>Punchline: ${jokeData.punchline}</p>`;
}
randomJokeButton.addEventListener("click", getRandomJoke);

async function getKanyeQuote() {
  const response = await fetch("https://api.kanye.rest");
  const quoteData = await response.json();
  console.log(quoteData);
  const quote = quoteData.quote;
  const inapropriateWords = [
    "George Bush doesn't care about black people",
    "I feel like me and Taylor might still have sex",
    "One day I'm gon' marry a porn star",
    "One of my favorite of many things about what the Trump hat represents to me is that people can't tell me what to do because I'm black",
    "Shut the fuck up I will fucking laser you with alien fucking eyes and explode your fucking head",
  ];
  const lowerCaseQuote = quote.toLowerCase();

  if (
    !inapropriateWords.some((word) =>
      lowerCaseQuote.includes(word.toLowerCase())
    )
  ) {
    const kanyeQuote = document.createElement("kanye-quote");

    kanyeOutputContainer.innerHTML = "";
    kanyeOutputContainer.innerHTML = `<p>Kanye West: ${quote}`;
  } else {
    kanyeOutputContainer.innerHTML =
      "<p>This quote was deemed inapropiate. Please choose another.</p>";
  }
}
kanyeQuoteButton.addEventListener("click", getKanyeQuote);
