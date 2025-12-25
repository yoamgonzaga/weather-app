const API_KEY = "TU_API_KEY_AQUI";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export async function obtenerClima(city) {
  const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=es`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Ciudad no encontrada");
  }
  return await response.json();
}
