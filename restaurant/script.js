'use strict';

/* =========================================================
   1. Menu « hamburger » responsive (mobile)
   ========================================================= */
const boutonMenu = document.getElementById('btn-menu');
const menuPrincipal = document.getElementById('menu-principal');

function fermerMenu() {
  menuPrincipal.classList.remove('ouvert');
  boutonMenu.setAttribute('aria-expanded', 'false');
  boutonMenu.setAttribute('aria-label', 'Ouvrir le menu');
  boutonMenu.textContent = '☰';
}

boutonMenu.addEventListener('click', () => {
  const estOuvert = menuPrincipal.classList.toggle('ouvert');
  boutonMenu.setAttribute('aria-expanded', String(estOuvert));
  boutonMenu.setAttribute(
    'aria-label',
    estOuvert ? 'Fermer le menu' : 'Ouvrir le menu'
  );
  boutonMenu.textContent = estOuvert ? '✕' : '☰';
});

// Ferme le menu quand on clique sur un lien
menuPrincipal.querySelectorAll('a').forEach((lien) => {
  lien.addEventListener('click', fermerMenu);
});

// Ferme le menu avec la touche Échap
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuPrincipal.classList.contains('ouvert')) {
    fermerMenu();
  }
});

// Ferme le menu si on clique en dehors de la barre de navigation
document.addEventListener('click', (event) => {
  if (
    menuPrincipal.classList.contains('ouvert') &&
    !event.target.closest('.nav-principale')
  ) {
    fermerMenu();
  }
});

// Réinitialise l'état du menu lors du passage vers un grand écran
window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && menuPrincipal.classList.contains('ouvert')) {
    fermerMenu();
  }
});

/* =========================================================
   2. Filtre interactif des catégories de la carte
   ========================================================= */
const boutonsFiltre = document.querySelectorAll('.btn-filtre');
const cartesPlats = document.querySelectorAll('.carte-plat');

boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener('click', () => {
    const categorieChoisie = bouton.dataset.categorie;

    boutonsFiltre.forEach((btn) => {
      const estActif = btn === bouton;
      btn.classList.toggle('actif', estActif);
      btn.setAttribute('aria-pressed', String(estActif));
    });

    cartesPlats.forEach((carte) => {
      const afficher =
        categorieChoisie === 'tous' ||
        carte.dataset.categorie === categorieChoisie;
      carte.hidden = !afficher;
    });
  });
});

/* =========================================================
   3. Validation du formulaire de réservation
   ========================================================= */
const formulaire = document.getElementById('formulaire-reservation');
const etatReservation = document.getElementById('etat-reservation');
const champNom = document.getElementById('nom');
const champTelephone = document.getElementById('telephone');
const champDate = document.getElementById('date');
const champHeure = document.getElementById('heure');
const champPersonnes = document.getElementById('personnes');

const champsObligatoires = [
  champNom,
  champTelephone,
  champDate,
  champHeure,
  champPersonnes
];

let tentativeSoumission = false;

function obtenirDateAujourdhui() {
  const maintenant = new Date();
  const annee = maintenant.getFullYear();
  const mois = String(maintenant.getMonth() + 1).padStart(2, '0');
  const jour = String(maintenant.getDate()).padStart(2, '0');
  return `${annee}-${mois}-${jour}`;
}

function formaterDateFR(dateISO) {
  const [annee, mois, jour] = dateISO.split('-');
  return `${jour}/${mois}/${annee}`;
}

// Empêche de sélectionner une date passée dans le calendrier
champDate.min = obtenirDateAujourdhui();

function afficherErreur(champ, message) {
  const blocErreur = document.getElementById(`erreur-${champ.id}`);
  blocErreur.textContent = message;
  champ.classList.toggle('champ-invalide', Boolean(message));
  champ.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validerChamp(champ) {
  const valeur = champ.value.trim();
  let erreur = '';

  if (champ === champNom) {
    if (!valeur) {
      erreur = 'Veuillez indiquer votre nom complet.';
    } else if (valeur.length < 2) {
      erreur = 'Le nom doit contenir au moins 2 caractères.';
    }
  } else if (champ === champTelephone) {
    const numeroNettoye = valeur.replace(/[\s().-]/g, '');
    if (!valeur) {
      erreur = 'Veuillez renseigner un numéro de téléphone.';
    } else if (!/^\+?\d{8,15}$/.test(numeroNettoye)) {
      erreur = 'Veuillez saisir un numéro de téléphone valide (8 à 15 chiffres).';
    }
  } else if (champ === champDate) {
    if (!valeur) {
      erreur = 'Veuillez choisir une date de réservation.';
    } else if (valeur < obtenirDateAujourdhui()) {
      erreur = 'La date de réservation ne peut pas être dans le passé.';
    }
  } else if (champ === champHeure) {
    if (!valeur) {
      erreur = 'Veuillez sélectionner un créneau horaire.';
    }
  } else if (champ === champPersonnes) {
    const nombre = Number(valeur);
    if (!valeur) {
      erreur = 'Veuillez indiquer le nombre de personnes.';
    } else if (!Number.isInteger(nombre) || nombre < 1 || nombre > 12) {
      erreur = 'Indiquez un nombre entier compris entre 1 et 12.';
    }
  }

  afficherErreur(champ, erreur);
  return erreur === '';
}

champsObligatoires.forEach((champ) => {
  const typeEvenement = champ.tagName === 'SELECT' ? 'change' : 'input';
  champ.addEventListener(typeEvenement, () => {
    if (tentativeSoumission || champ.classList.contains('champ-invalide')) {
      validerChamp(champ);
    }
  });
});

formulaire.addEventListener('submit', (event) => {
  event.preventDefault();
  tentativeSoumission = true;

  let premierChampInvalide = null;

  champsObligatoires.forEach((champ) => {
    const estValide = validerChamp(champ);
    if (!estValide && !premierChampInvalide) {
      premierChampInvalide = champ;
    }
  });

  if (premierChampInvalide) {
    etatReservation.textContent = 'Merci de corriger les champs signalés avant de confirmer.';
    etatReservation.className = 'etat-reservation erreur';
    premierChampInvalide.focus();
    return;
  }

  const nom = champNom.value.trim();
  const dateFR = formaterDateFR(champDate.value);
  const heure = champHeure.value;
  const nbPersonnes = Number(champPersonnes.value);
  const libellePersonnes = nbPersonnes > 1 ? 'personnes' : 'personne';

  etatReservation.textContent = `Merci ${nom} ! Votre demande pour ${nbPersonnes} ${libellePersonnes} le ${dateFR} à ${heure} est validée (simulation front-end).`;
  etatReservation.className = 'etat-reservation succes';

  formulaire.reset();
  tentativeSoumission = false;
  champsObligatoires.forEach((champ) => afficherErreur(champ, ''));
});