let currentLang = "es";

document.addEventListener("DOMContentLoaded", () => {
    applyTranslations(currentLang);
    setupFilters();
    setupLanguageSelector();
    setupMaridajeForm();
    setupBookingForm();
    setupContactForm();
    setupChatbot();
});

function getFilteredExperiencias() {
    const loc = document.getElementById("filter-localidad").value;
    const dur = document.getElementById("filter-duracion").value;
    const pre = document.getElementById("filter-precio").value;

    return EXPERIENCIAS.filter(e => {
        const matchLoc = loc === "todas" || e.localidad === loc;
        const matchDur = dur === "todas" || e.duracionTipo === dur;
        const matchPre = e.precio <= Number(pre);
        return matchLoc && matchDur && matchPre;
    });
}

function renderExperiencias(lista) {
    const grid = document.getElementById("rutas-grid");
    const dict = TRADUCCIONES[currentLang];

    if (lista.length === 0) {
        grid.innerHTML = `<p class="col-span-full text-center py-10 text-carbon/70">${dict.no_results}</p>`;
        return;
    }

    grid.innerHTML = lista.map(exp => {
        const texto = exp.i18n[currentLang];
        return `
      <article class="bg-white rounded-2xl overflow-hidden border border-ocre/30 shadow-sm hover:shadow-lg transition flex flex-col">
        <div class="relative h-56 overflow-hidden">
          <img src="${exp.imagen}" alt="${texto.titulo} - ${exp.localidad}" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
          <span class="absolute top-3 left-3 bg-carbon/85 text-crema text-xs font-medium px-3 py-1 rounded-full">
            📍 ${exp.localidad}
          </span>
          <span class="absolute bottom-3 right-3 bg-burdeos text-crema font-bold text-sm px-3 py-1 rounded-lg shadow">
            ${exp.precio} ${dict.card_per_person}
          </span>
        </div>
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <span class="text-xs font-semibold uppercase tracking-wider text-ocre">⏱ ${exp.duracionTexto}</span>
            <h3 class="font-serif text-xl font-bold text-carbon mt-1 mb-2">${texto.titulo}</h3>
            <p class="text-sm text-carbon/75 leading-relaxed mb-5">${texto.descripcion}</p>
          </div>
          <button onclick="openBookingModal(${exp.id})" class="w-full bg-crema hover:bg-burdeos text-burdeos hover:text-crema border border-burdeos font-semibold py-2.5 rounded-lg text-sm transition">
            ${dict.card_select_btn}
          </button>
        </div>
      </article>
    `;
    }).join("");
}

function renderBodegas() {
    const grid = document.getElementById("bodegas-grid");
    const dict = TRADUCCIONES[currentLang];

    grid.innerHTML = BODEGAS.map(b => {
        const texto = b.i18n[currentLang];
        return `
      <div class="bg-white p-6 rounded-2xl border border-ocre/40 shadow-sm">
        <div class="flex justify-between items-start mb-3">
          <span class="text-xs font-bold uppercase tracking-widest text-ocre">${dict.bodega_founded} ${b.fundacion}</span>
          <span class="text-xs bg-crema px-2.5 py-1 rounded-md font-medium text-burdeos">📍 ${b.ubicacion}</span>
        </div>
        <h3 class="font-serif text-xl font-bold text-carbon mb-2">${b.nombre}</h3>
        <p class="text-sm text-carbon/80 mb-3"><strong>${dict.bodega_specialty}</strong> ${texto.especialidad}</p>
        <p class="text-xs text-carbon/60 border-t border-gray-100 pt-3">🕒 ${texto.horario}</p>
      </div>
    `;
    }).join("");
}

function setupFilters() {
    const aplicarFiltros = () => renderExperiencias(getFilteredExperiencias());
    document.getElementById("filter-localidad").addEventListener("change", aplicarFiltros);
    document.getElementById("filter-duracion").addEventListener("change", aplicarFiltros);
    document.getElementById("filter-precio").addEventListener("change", aplicarFiltros);
}

function buscarDesdeHero() {
    const heroLoc = document.getElementById("hero-localidad").value;
    const filterLoc = document.getElementById("filter-localidad");
    filterLoc.value = heroLoc;
    filterLoc.dispatchEvent(new Event("change"));
    document.getElementById("rutas").scrollIntoView({ behavior: "smooth" });
}

function setupMaridajeForm() {
    const form = document.getElementById("maridaje-form");
    const resBox = document.getElementById("recomendador-resultado");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const vino = document.getElementById("pref-vino").value;
        const tiempo = document.getElementById("pref-tiempo").value;
        const dict = TRADUCCIONES[currentLang];

        let match = EXPERIENCIAS.find(exp => exp.vino === vino && exp.duracionTipo === tiempo)
            || EXPERIENCIAS.find(exp => exp.vino === vino)
            || EXPERIENCIAS[0];

        const texto = match.i18n[currentLang];

        resBox.classList.remove("hidden");
        resBox.innerHTML = `
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span class="text-xs uppercase tracking-wider text-ocre font-bold">${dict.rec_match_badge}</span>
          <h3 class="font-serif text-xl font-bold text-crema mt-1">${texto.titulo} (${match.localidad})</h3>
          <p class="text-sm text-crema/85 mt-1">${texto.descripcion} — <strong>${match.precio} €</strong></p>
        </div>
        <button onclick="openBookingModal(${match.id})" class="shrink-0 bg-ocre text-carbon font-bold px-5 py-2.5 rounded-lg text-sm hover:opacity-90 transition">
          ${dict.rec_match_btn}
        </button>
      </div>
    `;
    });
}

function populateBookingSelect() {
    const select = document.getElementById("booking-ruta");
    const previousVal = select.value || "1";
    select.innerHTML = EXPERIENCIAS.map(e => `<option value="${e.id}" data-precio="${e.precio}">${e.i18n[currentLang].titulo} (${e.precio} €)</option>`).join("");
    select.value = previousVal;
    updateBookingTotal();
}

function updateBookingTotal() {
    const select = document.getElementById("booking-ruta");
    const selectedOption = select.options[select.selectedIndex];
    if (!selectedOption) return;
    const precio = Number(selectedOption.dataset.precio);
    const guests = Number(document.getElementById("booking-guests").value) || 1;
    document.getElementById("booking-total").textContent = `${precio * guests} €`;
}

function openBookingModal(expId = 1) {
    const modal = document.getElementById("booking-modal");
    const select = document.getElementById("booking-ruta");
    select.value = expId;
    updateBookingTotal();

    const today = new Date().toISOString().split("T")[0];
    document.getElementById("booking-date").min = today;
    if (!document.getElementById("booking-date").value) {
        document.getElementById("booking-date").value = today;
    }

    modal.classList.remove("hidden");
}

function closeBookingModal() {
    document.getElementById("booking-modal").classList.add("hidden");
}

function setupBookingForm() {
    document.getElementById("booking-ruta").addEventListener("change", updateBookingTotal);
    document.getElementById("booking-guests").addEventListener("input", updateBookingTotal);

    document.getElementById("booking-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = sanitizeHTML(document.getElementById("booking-name").value);
        const fecha = document.getElementById("booking-date").value;
        const personas = document.getElementById("booking-guests").value;
        const total = document.getElementById("booking-total").textContent;

        const mensajesConfirmacion = {
            es: `¡Reserva confirmada, ${nombre}!\nFecha: ${fecha}\nPlazas: ${personas}\nTotal: ${total}`,
            en: `Booking confirmed, ${nombre}!\nDate: ${fecha}\nGuests: ${personas}\nTotal: ${total}`,
            fr: `Réservation confirmée, ${nombre} !\nDate : ${fecha}\nPersonnes : ${personas}\nTotal : ${total}`,
            de: `Buchung bestätigt, ${nombre}!\nDatum: ${fecha}\nPersonen: ${personas}\nGesamt: ${total}`
        };

        alert(mensajesConfirmacion[currentLang]);
        closeBookingModal();
        e.target.reset();
    });
}

function applyTranslations(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = TRADUCCIONES[lang] || TRADUCCIONES.es;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key]) el.placeholder = dict[key];
    });

    renderExperiencias(getFilteredExperiencias());
    renderBodegas();
    populateBookingSelect();
    document.getElementById("recomendador-resultado").classList.add("hidden");
}

function setupLanguageSelector() {
    document.getElementById("lang-selector").addEventListener("change", (e) => {
        applyTranslations(e.target.value);
    });
}

function toggleChatbot() {
    document.getElementById("chatbot-window").classList.toggle("hidden");
}

function setupChatbot() {
    const form = document.getElementById("chat-form");
    const input = document.getElementById("chat-input");
    const messages = document.getElementById("chat-messages");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const userText = input.value.trim();
        if (!userText) return;

        messages.innerHTML += `<div class="bg-burdeos text-crema rounded-xl p-3 ml-8 text-right">${sanitizeHTML(userText)}</div>`;
        input.value = "";

        const reply = generarRespuestaSumiller(userText.toLowerCase());
        setTimeout(() => {
            messages.innerHTML += `<div class="bg-crema border border-ocre/30 rounded-xl p-3 mr-6 text-carbon">🍷 ${reply}</div>`;
            messages.scrollTop = messages.scrollHeight;
        }, 400);
    });
}

function generarRespuestaSumiller(q) {
    const respuestas = {
        es: {
            gluten: "Todas nuestras catas cuentan con opciones sin gluten (pan artesanal certificado y quesos manchegos D.O. aptos). Solo indícalo al reservar.",
            precio: "Nuestras experiencias parten desde <strong>28 € por persona</strong> en Campo de Criptana hasta <strong>55 €</strong> con almuerzo completo en Tomelloso.",
            horario: "Las bodegas asociadas abren de martes a domingo entre las 10:00 y las 19:00. Las rutas de atardecer comienzan a las 18:30.",
            queso: "Para un queso manchego curado te recomiendo nuestro <strong>Tempranillo Crianza</strong> de El Vínculo; si prefieres semicurado, prueba un <strong>Blanco Airén</strong> de Consuegra.",
            default: "Puedo ayudarte con horarios de bodegas, precios de catas, opciones sin gluten o recomendaciones de vino manchego. ¿Qué te gustaría saber?"
        },
        en: {
            gluten: "All our tastings offer gluten-free options (certified artisan bread and D.O. Manchego cheeses). Just let us know when booking.",
            precio: "Our experiences start at <strong>€28 per person</strong> in Campo de Criptana up to <strong>€55</strong> including a full lunch in Tomelloso.",
            horario: "Partner wineries are open Tuesday to Sunday from 10:00 AM to 7:00 PM. Sunset tours start at 6:30 PM.",
            queso: "For aged Manchego cheese I recommend our <strong>Tempranillo Crianza</strong> from El Vínculo; for semi-cured, try an <strong>Airén White</strong> from Consuegra.",
            default: "I can help you with winery opening hours, tasting prices, gluten-free options, or wine pairings. What would you like to know?"
        },
        fr: {
            gluten: "Toutes nos dégustations proposent des options sans gluten (pain artisanal certifié et fromages Manchego A.O.P.). Indiquez-le lors de la réservation.",
            precio: "Nos expériences commencent à <strong>28 € par personne</strong> à Campo de Criptana et vont jusqu'à <strong>55 €</strong> avec déjeuner complet à Tomelloso.",
            horario: "Les domaines associés sont ouverts du mardi au dimanche de 10h00 à 19h00. Les visites au coucher du soleil débutent à 18h30.",
            queso: "Pour un fromage Manchego affiné, je recommande notre <strong>Tempranillo Crianza</strong> ; pour un demi-affiné, essayez un <strong>Blanc Airén</strong>.",
            default: "Je peux vous renseigner sur les horaires, les tarifs, les options sans gluten ou les accords mets-vins. Que souhaitez-vous savoir ?"
        },
        de: {
            gluten: "Alle Verkostungen bieten glutenfreie Optionen (zertifiziertes Brot und Manchego-Käse). Bitte einfach bei der Buchung angeben.",
            precio: "Unsere Erlebnisse beginnen bei <strong>28 € pro Person</strong> in Campo de Criptana bis hin zu <strong>55 €</strong> inklusive Mittagessen in Tomelloso.",
            horario: "Unsere Partner-Weingüter sind dienstags bis sonntags von 10:00 bis 19:00 Uhr geöffnet. Sonnenuntergangstouren starten um 18:30 Uhr.",
            queso: "Zu gereiftem Manchego-Käse empfehle ich unseren <strong>Tempranillo Crianza</strong>; zu halbgereiftem Käse passt ein <strong>Weißwein Airén</strong>.",
            default: "Ich helfe Ihnen gerne bei Öffnungszeiten, Preisen, glutenfreien Optionen oder Weinempfehlungen. Was möchten Sie wissen?"
        }
    };

    const r = respuestas[currentLang] || respuestas.es;
    if (q.includes("gluten") || q.includes("alerg") || q.includes("celiac") || q.includes("allerg")) return r.gluten;
    if (q.includes("precio") || q.includes("cuesta") || q.includes("price") || q.includes("cost") || q.includes("prix") || q.includes("preis")) return r.precio;
    if (q.includes("horario") || q.includes("abierto") || q.includes("hour") || q.includes("open") || q.includes("horaire") || q.includes("öffnungs")) return r.horario;
    if (q.includes("queso") || q.includes("maridaje") || q.includes("vino") || q.includes("cheese") || q.includes("wine") || q.includes("fromage") || q.includes("käse")) return r.queso;
    return r.default;
}

function setupContactForm() {
    document.getElementById("contact-form").addEventListener("submit", (e) => {
        e.preventDefault();
        document.getElementById("contact-feedback").classList.remove("hidden");
        e.target.reset();
    });
}

function sanitizeHTML(str) {
    const temp = document.createElement("div");
    temp.textContent = str;
    return temp.innerHTML;
}