'use strict';

/* =========================================================
   1. Mode sombre / clair (avec sauvegarde localStorage)
   ========================================================= */
const CLE_THEME = 'theme-cv-portfolio';
const boutonTheme = document.getElementById('btn-theme');

function lireThemeSauvegarde() {
  try {
    return localStorage.getItem(CLE_THEME);
  } catch (erreur) {
    return null;
  }
}

function sauvegarderTheme(theme) {
  try {
    localStorage.setItem(CLE_THEME, theme);
  } catch (erreur) {
    // Stockage indisponible (ex. navigation privée restrictive)
  }
}

function appliquerTheme(theme) {
  const estSombre = theme === 'sombre';
  document.documentElement.setAttribute('data-theme', theme);
  boutonTheme.textContent = estSombre ? '☀️' : '🌙';
  boutonTheme.setAttribute(
    'aria-label',
    estSombre ? 'Activer le mode clair' : 'Activer le mode sombre'
  );
  boutonTheme.setAttribute('aria-pressed', String(estSombre));
}

const themeEnregistre = lireThemeSauvegarde();
const prefereSombre =
  window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const themeInitial = themeEnregistre || (prefereSombre ? 'sombre' : 'clair');

appliquerTheme(themeInitial);

boutonTheme.addEventListener('click', () => {
  const themeActuel = document.documentElement.getAttribute('data-theme');
  const nouveauTheme = themeActuel === 'sombre' ? 'clair' : 'sombre';
  appliquerTheme(nouveauTheme);
  sauvegarderTheme(nouveauTheme);
});

/* =========================================================
   2. Menu de navigation responsive (mobile)
   ========================================================= */
const boutonMenu = document.getElementById('btn-menu');
const listeNav = document.getElementById('navigation-principale');

function fermerMenu() {
  listeNav.classList.remove('ouvert');
  boutonMenu.setAttribute('aria-expanded', 'false');
  boutonMenu.setAttribute('aria-label', 'Ouvrir le menu');
  boutonMenu.textContent = '☰';
}

boutonMenu.addEventListener('click', () => {
  const estOuvert = listeNav.classList.toggle('ouvert');
  boutonMenu.setAttribute('aria-expanded', String(estOuvert));
  boutonMenu.setAttribute(
    'aria-label',
    estOuvert ? 'Fermer le menu' : 'Ouvrir le menu'
  );
  boutonMenu.textContent = estOuvert ? '✕' : '☰';
});

listeNav.querySelectorAll('a').forEach((lien) => {
  lien.addEventListener('click', fermerMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && listeNav.classList.contains('ouvert')) {
    fermerMenu();
  }
});

/* =========================================================
   3. Bouton « Retour en haut »
   ========================================================= */
const boutonHaut = document.getElementById('btn-haut');

function mettreAJourBoutonHaut() {
  boutonHaut.classList.toggle('visible', window.scrollY > 300);
}

window.addEventListener('scroll', mettreAJourBoutonHaut, { passive: true });
mettreAJourBoutonHaut();

boutonHaut.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================================
   4. Affichage animé des barres de compétences
   ========================================================= */
const sectionCompetences = document.getElementById('competences');
const barresCompetences = document.querySelectorAll('.barre-remplissage');

function animerCompetences() {
  barresCompetences.forEach((barre) => {
    const valeur = Number(barre.dataset.niveau);
    if (!Number.isNaN(valeur)) {
      const pourcentage = Math.min(100, Math.max(0, valeur));
      barre.style.width = `${pourcentage}%`;
    }
  });
}

if ('IntersectionObserver' in window && sectionCompetences) {
  const observateur = new IntersectionObserver(
    (entrees, obs) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          animerCompetences();
          obs.unobserve(entree.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  observateur.observe(sectionCompetences);
} else {
  animerCompetences();
}

/* =========================================================
   5. Validation côté client du formulaire de contact
   ========================================================= */
const formulaire = document.getElementById('formulaire-contact');
const etatFormulaire = document.getElementById('etat-formulaire');
const champNom = document.getElementById('nom');
const champEmail = document.getElementById('email');
const champSujet = document.getElementById('sujet');
const champMessage = document.getElementById('message');

const tousLesChamps = [champNom, champEmail, champSujet, champMessage];
const motifEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
let tentativeSoumission = false;

function afficherErreurChamp(champ, message) {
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
      erreur = 'Veuillez renseigner votre nom complet.';
    } else if (valeur.length < 2) {
      erreur = 'Le nom doit contenir au moins 2 caractères.';
    }
  } else if (champ === champEmail) {
    if (!valeur) {
      erreur = 'Veuillez renseigner votre adresse e-mail.';
    } else if (!motifEmail.test(valeur)) {
      erreur = 'Veuillez saisir une adresse e-mail valide.';
    }
  } else if (champ === champSujet) {
    if (!valeur) {
      erreur = 'Veuillez préciser le sujet de votre message.';
    } else if (valeur.length < 3) {
      erreur = 'Le sujet doit contenir au moins 3 caractères.';
    }
  } else if (champ === champMessage) {
    if (!valeur) {
      erreur = 'Veuillez rédiger votre message.';
    } else if (valeur.length < 10) {
      erreur = 'Le message doit contenir au moins 10 caractères.';
    }
  }

  afficherErreurChamp(champ, erreur);
  return erreur === '';
}

tousLesChamps.forEach((champ) => {
  champ.addEventListener('input', () => {
    if (tentativeSoumission || champ.classList.contains('champ-invalide')) {
      validerChamp(champ);
    }
  });
});

formulaire.addEventListener('submit', (event) => {
  event.preventDefault();
  tentativeSoumission = true;

  let premierChampInvalide = null;

  tousLesChamps.forEach((champ) => {
    const estValide = validerChamp(champ);
    if (!estValide && !premierChampInvalide) {
      premierChampInvalide = champ;
    }
  });

  if (premierChampInvalide) {
    etatFormulaire.textContent = 'Merci de corriger les champs signalés avant l’envoi.';
    etatFormulaire.className = 'etat-formulaire erreur';
    premierChampInvalide.focus();
    return;
  }

  const nomSaisi = champNom.value.trim();
  etatFormulaire.textContent = `Merci ${nomSaisi}, votre message a bien été validé (simulation front-end, aucun serveur d’envoi connecté).`;
  etatFormulaire.className = 'etat-formulaire succes';

  formulaire.reset();
  tentativeSoumission = false;
  tousLesChamps.forEach((champ) => afficherErreurChamp(champ, ''));
});