const API_KEY = "X9KBEC2SHUSR2CFHRCZKWPGCD";

// 1. function to call API
async function fetchWeather(location, unit = "metric") {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unit}&key=${API_KEY}&contentType=json`
    const response = await fetch(url);
    const data = await response.json();
    console.log("RAW API DATA", data);
    return data;
}


// 2. function to clean/process JSON
function processWeatherData(data) {
    const processedData = {
        location: data.resolvedAddress,
        description: data.currentConditions.conditions,
        temp: data.currentConditions.temp,
        humidity: data.currentConditions.humidity,
        icon: data.currentConditions.icon
    };
    console.log("CLEAN DATA", processedData);
    return processedData;
}


// 3. function to display data
function displayWeather(weather){

    const container =  document.getElementById("weatherResult");
    container.innerHTML = `
       <h2>${weather.location}</h2>
        <p>
            ${weather.description}
        </p>
        <div class="temp">
            ${weather.temp}°
        </div>
        <p>
            Humidity:
            ${weather.humidity}%
        </p>
    `;

    changeTheme(weather.icon);

}


// 4. change UI based on weather
function changeBackground(icon) {
    const body = document.body;
    if (icon.includes("rain"))
        body.style.background = "#7f8c8d";
    else if (icon.includes("clear"))
        body.style.background = "#f39c12";
    else if (icon.includes("cloud"))
        body.style.background = "#95a5a6";
    else
        body.style.background = "#3498db";
}


// 5. loading UI
function toggleLoading(show) {
    const loading = document.getElementById("loading");
    loading.classList.toggle("hidden", !show);
}



// 6. form submit event
document.getElementById("weatherForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const location =  document.getElementById("locationInput").value;
        const unit = document.getElementById("unitSelect").value;
        const resultBox = document.getElementById("weatherResult");
        const errorBox = document.getElementById("errorMessage");
        try {
            // reset UI
            resultBox.classList.add("hidden");
            errorBox.classList.add("hidden");
            toggleLoading(true);
            const rawData = await fetchWeather(location, unit);
            // if API returns error
            if (!rawData || !rawData.currentConditions) {
                throw new Error("Invalid city");
            }
            const weather = processWeatherData(rawData);
            displayWeather(weather);
            // show result
            resultBox.classList.remove("hidden");
        }
        catch (err) {
            console.log(err);
            errorBox.textContent =
                "City not found or API error";
            errorBox.classList.remove("hidden");
        }
        finally {

            toggleLoading(false);

        }

    });

function changeTheme(icon) {
    const body = document.body;
    // clear sky
    if (icon.includes("clear")) {
        body.style.background = "linear-gradient(135deg,#f7971e,#ffd200)";
    }
    // rain
    else if (icon.includes("rain")) {
        body.style.background = "linear-gradient(135deg,#4b6cb7,#182848)";
    }
    // cloudy
    else if (icon.includes("cloud")) {
        body.style.background =
            "linear-gradient(135deg,#bdc3c7,#2c3e50)";

    }
    // snow
    else if (icon.includes("snow")) {
        body.style.background =
            "linear-gradient(135deg,#e6dada,#274046)";

    }

    // default
    else {

        body.style.background =
            "linear-gradient(135deg,#00c6ff,#0072ff)";

    }

}