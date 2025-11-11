let votosDiseno = 0;
let votosJS = 0;
let votosBD = 0;

let totalVotos = 0;  

function votarDiseno() {
    votosDiseno = votosDiseno + 1;  
    totalVotos = totalVotos + 1;

    document.getElementById("votos-diseno").textContent = votosDiseno;
    document.getElementById("total-votos").textContent = totalVotos;

    alert("¡Gracias por tu voto!");
}