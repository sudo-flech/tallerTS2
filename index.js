import { series } from "./data.js";
import { Serie } from "./serie.js";
var table = document.getElementById("series-body");
var serieDetail = document.getElementById("serie-detail");
var serieTitle = document.getElementById("serie-title");
var serieDescription = document.getElementById("serie-description");
var serieImg = document.getElementById("serie-img");
var serieLink = document.getElementById("serie-link");
function showSerieDetail(serie) {
    serieDetail.style.display = "block";
    serieTitle.textContent = "".concat(serie.title, " (").concat(serie.channel, ")");
    serieDescription.textContent = serie.description;
    console.log("Loading image:", serie.img);
    serieImg.src = serie.img;
    serieImg.alt = serie.title;
    serieLink.href = serie.linkedTo;
}
function hacerTable() {
    series.forEach(function (serie) {
        var row = document.createElement("tr");
        row.innerHTML = "<td>".concat(serie.id, "</td>\n                        <td>").concat(serie.title, "</td>\n                        <td>").concat(serie.channel, "</td>\n                        <td>").concat(serie.seasons, "</td>");
        row.style.cursor = "pointer";
        row.addEventListener("click", function () { return showSerieDetail(serie); });
        table.appendChild(row);
    });
    if (series.length > 0 && series[0] !== undefined) {
        showSerieDetail(series[0]);
    }
}
function calcularPromedioSeasons() {
    var totalSeasons = 0;
    series.forEach(function (serie) {
        totalSeasons += serie.seasons;
    });
    return totalSeasons / series.length;
}
function displayPromedioSeasons() {
    var promedio = calcularPromedioSeasons();
    var promedioElement = document.getElementById("seasons-avg");
    promedioElement.innerText = promedio.toFixed();
}
hacerTable();
displayPromedioSeasons();
//# sourceMappingURL=index.js.map