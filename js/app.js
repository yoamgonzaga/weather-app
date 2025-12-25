import { obtenerClima } from "./api.js";
import { mostrarClima, mostrarError, mostrarLoader } from "./ui.js";

const form = document.getElementById("search-form");
const input = document.getElementById("city-input");

// Código JavaScript - búsqueda por ciudad
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = input.value.trim();
  if (city === "") return;
  try {
    mostrarLoader(true);
    const data = await obtenerClima(city);
    mostrarClima(data);
    localStorage.setItem("ultimaCiudad", city);
  } catch (err) {
    mostrarError(err.message);
  } finally {
    mostrarLoader(false);
  }
});

const ultimaCiudad = localStorage.getItem("ultimaCiudad");

if (ultimaCiudad) {
  input.value = ultimaCiudad;
  obtenerClima(ultimaCiudad)
    .then(mostrarClima)
    .catch(() => {});
}
