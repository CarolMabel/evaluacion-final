document.addEventListener("DOMContentLoaded", () => {
    const datos = {
        universidades: { total: 1504, origen: 185, destino: 133 },
        escuelas: { total: 303, origen: 155, destino: 96 },
    };

    document.querySelectorAll("[data-dato]").forEach((el) => {
        const [grupo, campo] = el.dataset.dato.split(".");
        el.textContent = datos[grupo][campo];
    });

    const ranking = (id, { total, origen, destino }) => {
        const min = Math.min(origen, destino);
        const max = Math.max(origen, destino);
        const celdas = Array.from({ length: total }, (_, i) => {
            const n = i + 1;
            const clase = n === destino ? "destino" : n === origen ? "origen" : n > min && n < max ? "entre" : "";
            return `<span class="${clase}">${n}</span>`;
        });
        document.getElementById(id).innerHTML = celdas.join("");
    };

    ranking("universidades", datos.universidades);
    ranking("escuelas", datos.escuelas);

    const radarData = {
        comparaUniversidades: {
            labels: [
                "Reputación académica",
                "Reputación empleadores",
                "Ratio docente-estudiante",
                "Citas por docente",
                "Docentes internacionales",
                "Estudiantes internacionales",
                "Red de investigación",
                "Resultados de empleabilidad",
                "Sostenibilidad",
            ],
            origen: [92.0, 85.1, 9.9, 16.0, 10.6, 8.2, 76.8, 95.7, 66.4],
            destino: [97.4, 71.3, 26.9, 34.4, 6.4, 3.7, 96.5, 96.8, 89.7],
        },
        comparaEscuelas: {
            labels: [
                "Reputación académica (puntaje)",
                "Reputación empleadores (puntaje)",
                "Posición relativa académica",
                "Posición relativa empleadores",
            ],
            origen: [52.5, 78.5, 38.9, 88.1],
            destino: [58.8, 73.2, 63.0, 75.9],
        },
    };

    const radar = (id) =>
        new Chart(document.getElementById(id), {
            type: "radar",
            data: {
                labels: radarData[id].labels,
                datasets: [
                    {
                        label: "Universidad de Chile",
                        data: radarData[id].origen,
                        borderColor: "rgb(54, 162, 235)",
                        backgroundColor: "rgba(54, 162, 235, 0.2)",
                        pointBackgroundColor: "rgb(54, 162, 235)",
                    },
                    {
                        label: "Universidad de São Paulo",
                        data: radarData[id].destino,
                        borderColor: "rgb(34, 160, 80)",
                        backgroundColor: "rgba(34, 160, 80, 0.2)",
                        pointBackgroundColor: "rgb(34, 160, 80)",
                    },
                ],
            },
            options: {
                layout: { padding: 8 },
                scales: {
                    r: {
                        min: 0,
                        max: 100,
                        ticks: { stepSize: 25, showLabelBackdrop: false, backdropColor: "transparent" },
                        pointLabels: { font: { size: 12 } },
                    },
                },
            },
        });

    Chart.defaults.font.family = '"IBM Plex Sans", Helvetica, Arial, sans-serif';
    document.fonts.load('400 12px "IBM Plex Sans"').finally(() => {
        radar("comparaUniversidades");
        radar("comparaEscuelas");
    });


    const map = L.map("map").setView([-33.4422, -70.638017], 3);

    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 16, attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ" }
    ).addTo(map);

    L.marker([-23.561399, -46.730789])
        .addTo(map)
        .bindPopup("<b>Universidad de São Paulo</b><br />Facultad de Arquitectura y Urbanismo.")
        .openPopup();

    const svg = document.getElementById("infografia-intercambio");
    if (svg) {
        svg.querySelectorAll(".step-group").forEach((step) => {
            const toggleActive = () => {
                const isActive = step.classList.toggle("is-active");
                step.setAttribute("aria-pressed", isActive ? "true" : "false");
            };

            step.addEventListener("click", toggleActive);
            step.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleActive();
                }
            });
        });
    }
});
