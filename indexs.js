const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const errorMessage = document.getElementById('errorMessage');

const apiKey = '07e9502cf9acab3b59d606a3207695d7'; // O'z API kalitingizni bu yerga kiriting
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';



async function getWeatherdata(city) {
    try {
        const respone = await fetch(apiUrl + city + `&appid=${apiKey}`);
        const data = await respone.json();
        if (data.cod === 200) {
            cityName.textContent = data.name;
            temperature.textContent = `${Math.round(data.main.temp)}°C`;
            description.textContent = data.weather[0].description;
            humidity.textContent = `Namlik: ${data.main.humidity}%`;
            windSpeed.textContent = `Shamol:${data.windSpeed}m/s`;
            errorMessage.textContent = '';
        } else {
            errorMessage.textContent = 'Shahar topilmadi!';
            cityName.textContent = '';
            temperature.textContent = ' ';
            description.textContent = '';
            humidity.textContent = '';
            windSpeed.textContent = '';
        }
    } catch (error) {
        console.error("Ma'lumot olishda xatolik:", error);
        errorMessage.textContent = 'sever bilan bog\'lanishda xatolik yuz berdi!';
        cityName.textContent = '';
        temperature.textContent = '';
        description.textContent = '';
        humidity.textContent = '';
        windSpeed.textContent = '';
    }
}
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherdata(city);
    } else {
        errorMessage.textContent = 'Iltimos, shahar nomini kiriting!';
    }
});

cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
});