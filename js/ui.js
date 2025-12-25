const result = document.getElementById("weather-result");
const btn = document.querySelector("button");
const loader = document.getElementById("loader");

// Función para mostrar los datos
// Aquí sólo usamos los cambos esenciales del json
export function mostrarClima(data) {
  const icono = data.weather[0].icon;
  result.innerHTML = `
  <h2>${data.name}</h2>
  <img src="https://openweathermap.org/img/wn/${icono}@2x.png" alt="Clima">
  <p>Temperatura(🌡️): ${data.main.temp} °C</p>
  <p>Clima: ${data.weather[0].description}</p>
  <p>Humedad: ${data.main.humidity}%</p>
  `;
}

// Función para mostrar errores en UI
export function mostrarError(mensaje) {
  result.innerHTML = `
    <p class="error">${mensaje}</p>
  `;
}

// Control desde JavaScript
export function mostrarLoader(estado) {
  loader.classList.toggle("hidden", !estado);
  btn.disabled = estado;
  btn.textContent = estado ? "Cargando..." : "Buscar";
}
