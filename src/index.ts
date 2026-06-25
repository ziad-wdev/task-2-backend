import forecast from './forecast'

const inputCountry = prompt('Enter the country:')

const { name, country, lat, lon, temp_c, temp_f } = await forecast(inputCountry)

// ANSI Color Codes
const green = '\x1b[32m'
const cyan = '\x1b[36m'
const yellow = '\x1b[33m'
const reset = '\x1b[0m'

console.log(`
${green}Location:${reset} ${name}, ${country}
${cyan}Latitude:${reset} ${lat}
${cyan}Longitude:${reset} ${lon}
${yellow}Temperature:${reset} ${temp_c}°C / ${temp_f}°F
`)
