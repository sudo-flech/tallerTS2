import { series } from "./data.js";
import { Serie } from "./serie.js";

const table = document.getElementById("series-body") as HTMLElement;
const serieDetail = document.getElementById("serie-detail") as HTMLElement;
const serieTitle = document.getElementById("serie-title") as HTMLElement;
const serieDescription = document.getElementById("serie-description") as HTMLElement;
const serieImg = document.getElementById("serie-img") as HTMLImageElement;
const serieLink = document.getElementById("serie-link") as HTMLAnchorElement;

function showSerieDetail(serie: Serie): void {
    serieDetail.style.display = "block";
    serieTitle.textContent = `${serie.title} (${serie.channel})`;
    serieDescription.textContent = serie.description;
    console.log("Loading image:", serie.img);
    serieImg.src = serie.img;
    serieImg.alt = serie.title;
    serieLink.href = serie.linkedTo;
}

function hacerTable(): void {
    series.forEach((serie) => {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${serie.id}</td>
                        <td>${serie.title}</td>
                        <td>${serie.channel}</td>
                        <td>${serie.seasons}</td>`;
        row.style.cursor = "pointer";
        row.addEventListener("click", () => showSerieDetail(serie));
        table.appendChild(row);
    });
    
    if (series.length > 0 && series[0] !== undefined) {
        showSerieDetail(series[0]);
    }
}

function calcularPromedioSeasons(): number {
    let totalSeasons = 0;
    series.forEach((serie) => {
        totalSeasons += serie.seasons;
    });
    return totalSeasons / series.length;
}

function displayPromedioSeasons(): void {
    const promedio = calcularPromedioSeasons();
    const promedioElement = document.getElementById("seasons-avg") as HTMLElement;
    promedioElement.innerText = promedio.toFixed();
}

hacerTable();
displayPromedioSeasons();