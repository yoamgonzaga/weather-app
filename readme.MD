# 🌤️ Weather App — Aplicación de Clima

Aplicación web que permite consultar el clima actual de una ciudad utilizando una API pública.  
Proyecto desarrollado como parte del **Mes 3 — JavaScript Moderno**, dentro del plan de estudio
**Reinserción como Desarrollador de Aplicaciones**.

---

## 🚀 Funcionalidades

- Búsqueda de clima por nombre de ciudad
- Consumo de API externa usando Fetch API
- Manejo de errores (ciudades inexistentes)
- Indicador visual de carga durante la consulta
- Deshabilitación del botón mientras se carga la información
- Persistencia de la última ciudad consultada mediante `localStorage`
- Código modular (separación de lógica, UI y API)

---

## 🛠️ Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript moderno (ES6+)
  - Módulos (`import / export`)
  - Async / Await
  - Fetch API
  - LocalStorage
- API de OpenWeatherMap

---

## 📁 Estructura del proyecto

```text
WEATHER-APP/
├── assets/          # Recursos estáticos (opcional)
├── css/
│   └── styles.css   # Estilos de la aplicación
├── js/
│   ├── api.js       # Lógica de conexión con la API
│   ├── app.js       # Punto de entrada y control principal
│   └── ui.js        # Manipulación del DOM y estados visuales
└── index.html
```
---

## ▶️ Cómo ejecutar el proyecto

1. Clona o descarga el repositorio
2. Abre el proyecto en Visual Studio Code
3. Ejecuta el archivo index.html usando Live Server
4. Ingresa el nombre de una ciudad y presiona Buscar

>⚠️ Nota: Se requiere una API Key válida de OpenWeatherMap configurada en `api.js`

---

## 📚 Aprendizajes clave
Este proyecto permitió practicar:
- Consumo de APIs REST reales
- Manejo de asincronía con async / await
- Separación de responsabilidades en módulos JavaScript
- Manejo de estados de carga en la interfaz
- Control de errores en aplicaciones frontend
- Persistencia de datos con localStorage
- Buenas prácticas de organización de proyectos

---

## ✍️ Autor
### Yoam Gonzaga
Proyecto académico — Diciembre 2025