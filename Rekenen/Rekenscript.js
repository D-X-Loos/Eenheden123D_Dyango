let eenheden = ["mm", "cm", "dm", "m", "dam", "hm", "km"];
let juisteAntwoord = 0;
let dimensie = 1;
let vanNummer = 0;
let naarNummer = 0;

function randomGetal(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomKommaGetal() {
  let decimalen = randomGetal(0, 3);
  let macht = Math.pow(10, decimalen);
  return randomGetal(1, 999 * macht) / macht;
}

function rondAf(getal) {
  return Math.round(getal * 100000000) / 100000000;
}

function metKomma(getal) {
  return String(getal).replace(".", ",");
}

function eenheidTekst(nummer, dimensie) {
  let tekst = eenheden[nummer];
  if (dimensie === 2) {
    tekst = tekst + "²";
  }
  if (dimensie === 3) {
    tekst = tekst + "³";
  }
  return tekst;
}

function zetEenheden() {
  document.getElementById("eenheid-gegeven").textContent = eenheidTekst(vanNummer, dimensie);
  document.getElementById("eenheid-antwoord").textContent = eenheidTekst(naarNummer, dimensie);
}

function toonMelding(tekst, kleur) {
  let melding = document.getElementById("feedback");
  melding.textContent = tekst;
  melding.className = "mt-3 fw-bold " + kleur;
}

function nieuweSom() {
  dimensie = Number(document.getElementById("dimensie").value);
  let maxStappen = 4 - dimensie;
  vanNummer = randomGetal(0, eenheden.length - 1);
  naarNummer = randomGetal(0, eenheden.length - 1);
  while (vanNummer === naarNummer || Math.abs(vanNummer - naarNummer) > maxStappen) {
    naarNummer = randomGetal(0, eenheden.length - 1);
  }

  let getal = randomKommaGetal();
  let stappen = Math.abs(vanNummer - naarNummer);
  let factor = Math.pow(10, stappen * dimensie);
  if (vanNummer > naarNummer) {
    juisteAntwoord = rondAf(getal * factor);
  } else {
    juisteAntwoord = rondAf(getal / factor);
  }

  document.getElementById("gegeven").value = metKomma(getal);
  document.getElementById("antwoord").value = "";
  document.getElementById("antwoord").className = "form-control";
  zetEenheden();
  toonMelding("Reken " + metKomma(getal) + " " + eenheidTekst(vanNummer, dimensie) + " om naar " + eenheidTekst(naarNummer, dimensie) + ".", "");
}

function check() {
  let invoerVak = document.getElementById("antwoord");
  let tekst = invoerVak.value.replace(",", ".");
  let ingevuld = rondAf(Number(tekst));
  if (tekst.trim() === "" || isNaN(ingevuld)) {
    toonMelding("Vul een getal in.", "text-danger");
    return;
  }

  if (ingevuld === juisteAntwoord) {
    invoerVak.className = "form-control is-valid";
    toonMelding("Goed! :) Klik op 'Nieuwe Som' voor een volgende.", "text-success");
  } else {
    invoerVak.className = "form-control is-invalid";
    toonMelding("Niet goed! >:( Probeer het nog een keer.", "text-danger");
  }
}

nieuweSom();
