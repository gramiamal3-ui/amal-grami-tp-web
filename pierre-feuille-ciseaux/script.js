
const scoreJoueurText = document.getElementById("score-joueur");
const scoreOrdiText = document.getElementById("score-ordi");
const message = document.getElementById("message");

const choixJoueurAffiche = document.getElementById("choix-joueur");
const choixOrdiAffiche = document.getElementById("choix-ordi");
const mancheText = document.getElementById("manche-actuelle");

const btnPierre = document.getElementById("btn-pierre");
const btnFeuille = document.getElementById("btn-feuille");
const btnCiseaux = document.getElementById("btn-ciseaux");
const btnRejouer = document.getElementById("btn-rejouer");

const jeu = document.querySelector(".jeu");

let scoreJoueur = 0;
let scoreOrdi = 0;
let manche = 1;
const totalManches = 3;
let partieTerminee = false;

const choixPossibles = ["pierre", "feuille", "ciseaux"];

const emojis = {
  pierre: "✊",
  feuille: "✋",
  ciseaux: "✌️"
};

function jouer(choixJoueur) {

  if (partieTerminee) return;

  const numero = Math.floor(Math.random() * 3);
  const choixOrdi = choixPossibles[numero];

  choixJoueurAffiche.textContent = emojis[choixJoueur];
  choixOrdiAffiche.textContent = emojis[choixOrdi];

  choixJoueurAffiche.classList.remove("animation");
  choixOrdiAffiche.classList.remove("animation");

  void choixJoueurAffiche.offsetWidth;

  choixJoueurAffiche.classList.add("animation");
  choixOrdiAffiche.classList.add("animation");

  if (choixJoueur === choixOrdi) {

    message.textContent = "🤝 Égalité ! Aucun point.";

  } else if (
    (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
    (choixJoueur === "feuille" && choixOrdi === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdi === "feuille")
  ) {

    scoreJoueur++;
    message.textContent = "🎉 Bravo ! Vous gagnez cette manche !";

  } else {

    scoreOrdi++;
    message.textContent = "🤖 L'ordinateur gagne cette manche !";

  }

  scoreJoueurText.textContent = scoreJoueur;
  scoreOrdiText.textContent = scoreOrdi;

  if (manche === totalManches) {
    terminerPartie();
  } else {
    manche++;
    mancheText.textContent = manche;
  }
}

function terminerPartie() {

  partieTerminee = true;

  btnPierre.disabled = true;
  btnFeuille.disabled = true;
  btnCiseaux.disabled = true;

  btnRejouer.disabled = false;

  jeu.classList.add("jeu-termine");

  if (scoreJoueur > scoreOrdi) {

    message.textContent = "🏆 VICTOIRE ! Vous avez gagné la partie !";

  } else if (scoreOrdi > scoreJoueur) {

    message.textContent = "😢 GAME OVER ! L'ordinateur a gagné !";

  } else {

    message.textContent = "🤝 MATCH NUL ! Égalité parfaite !";

  }
}

function reinitialiser() {

  scoreJoueur = 0;
  scoreOrdi = 0;
  manche = 1;
  partieTerminee = false;

  scoreJoueurText.textContent = 0;
  scoreOrdiText.textContent = 0;
  mancheText.textContent = 1;

  choixJoueurAffiche.textContent = "❔";
  choixOrdiAffiche.textContent = "❔";

  message.textContent = "🎮 Nouvelle partie ! Faites votre choix.";

  btnPierre.disabled = false;
  btnFeuille.disabled = false;
  btnCiseaux.disabled = false;

  btnRejouer.disabled = true;

  jeu.classList.remove("jeu-termine");
}

btnPierre.addEventListener("click", () => jouer("pierre"));
btnFeuille.addEventListener("click", () => jouer("feuille"));
btnCiseaux.addEventListener("click", () => jouer("ciseaux"));

btnRejouer.addEventListener("click", reinitialiser);

