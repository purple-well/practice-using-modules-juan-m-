const yargs = require('yargs');
const chalk = require('chalk');

const argv = yargs
 .option('city', {
 describe: 'City name used to retrieve weather information',
 demandOption: true,
 type: 'string'
 })

 .help()
 .argv;

function getWeatherData(city) {

 const cityLower = city.toLowerCase().trim();

 const weatherData = {
 'new york': {
 temperature: 72,
 conditions: 'Partly Cloudy',
 humidity: 65,
 windSpeed: 8
 },
 'london': {
 temperature: 60,
 conditions: 'Rainy',
 humidity: 80,
 windSpeed: 12
 },
 'tokyo': {
 temperature: 80,
 conditions: 'Sunny',
 humidity: 40,
 windSpeed: 5
 },
 'sydney': {
 temperature: 85,
 conditions: 'Clear',
 humidity: 35,
 windSpeed: 10
 }
 };

 return weatherData[cityLower] || {
 temperature: 0,
 conditions: 'Unknown',
 humidity: 0,
 windSpeed: 0
 };
}

function displayWeather(city, weatherData) {
 console.log(chalk.bold.blue('\n===== WEATHER REPORT =====\n'));
 console.log(chalk.yellow.bold(`Location: ${city}`));
 console.log(chalk.green(`Temperature:
${weatherData.temperature}°F`));
 console.log(chalk.cyan(`Conditions: ${weatherData.conditions}`));
 console.log(chalk.magenta(`Humidity: ${weatherData.humidity}%`));

 console.log(chalk.red(`Wind Speed: ${weatherData.windSpeed} mph`));
 console.log(chalk.bold.blue('\n=========================\n'));
}

function main() {
 try {
 
 const city = argv.city;

 
 console.log(chalk.dim(`Fetching weather data for ${city}...`));
 const weatherData = getWeatherData(city);

 
 displayWeather(city, weatherData);
 } catch (error) {
 console.error(chalk.bgRed.white(' ERROR '),
chalk.red(error.message));
 }
}

main();