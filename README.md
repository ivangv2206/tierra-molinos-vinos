# 🍷 Tierra de Molinos & Vinos · Portal de Enoturismo

## 🌐 Demo en vivo

👉 <a href="https://tierra-molinos-vinos.netlify.app/" target="_blank" rel="noopener noreferrer"><strong>Visitar web publicada: Tierra de Molinos &amp; Vinos</strong></a>

Plataforma web interactiva de enoturismo y reservas en Castilla-La Mancha. Permite explorar rutas históricas entre molinos de viento, filtrar catas comentadas en bodegas D.O. La Mancha, recibir recomendaciones personalizadas de maridaje, escuchar una audioguía multiidioma y realizar reservas en línea.

---

## ✨ Características principales

* **Catálogo dinámico y filtrado avanzado:** Búsqueda de experiencias por localidad (*Campo de Criptana, Consuegra, Alcázar de San Juan, Tomelloso*), duración y presupuesto máximo.
* **Recomendador inteligente de maridaje:** Algoritmo de sugerencia basado en preferencias de vino, disponibilidad horaria y presupuesto del visitante.
* **Audioguía multiidioma con respaldo automático:** Reproductor integrado con locuciones generadas con IA que alterna pistas según el idioma activo y recurre al español por defecto si falta alguna pista secundaria.
* **Sistema de reservas interactivo:** Modal con cálculo dinámico de tarifas según el número de asistentes, validación de fechas y confirmación inmediata.
* **Asistente virtual 24/7 (Sumiller IA):** Chatbot contextual capaz de responder consultas sobre horarios, precios, alérgenos (opciones sin gluten) y maridajes con queso manchego.
* **Soporte multiidioma integral (i18n):** Traducción en tiempo real de toda la interfaz, datos dinámicos, alertas y respuestas del asistente en **Español (ES), Inglés (EN), Francés (FR) y Alemán (DE)**.

---

## 📁 Estructura de directorios

```text
tierra-molinos-vinos/
├── index.html
├── README.md
├── assets/
│   ├── audio/
│   │   ├── audioguia.mp3
│   │   ├── audioguia-en.mp3
│   │   ├── audioguia-fr.mp3
│   │   └── audioguia-de.mp3
│   └── img/
│       ├── logo.jpeg
│       ├── hero.jpeg
│       └── cata.jpeg
└── js/
    ├── data.js
    └── app.js
