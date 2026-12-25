'use strict';

/* =========================================================
   Constantes et références DOM
   ========================================================= */
const CLE_STORAGE = 'todo-list-taches';

const formulaireTache = document.getElementById('formulaire-tache');
const champTache = document.getElementById('champ-tache');
const messageErreur = document.getElementById('message-erreur');
const listeTaches = document.getElementById('liste-taches');
const compteurTaches = document.getElementById('compteur-taches');
const messageVide = document.getElementById('message-vide');
const boutonsFiltre = document.querySelectorAll('.btn-filtre');
const btnEffacerTerminees = document.getElementById('btn-effacer-terminees');

/* =========================================================
   État de l'application
   ========================================================= */
let taches = chargerTaches();
let filtreActif = 'toutes'; // 'toutes' | 'actives' | 'terminees'
let idEnEdition = null;

/* =========================================================
   Persistance dans localStorage
   ========================================================= */
function chargerTaches() {
  try {
    const donneesBrutes = localStorage.getItem(CLE_STORAGE);
    if (!donneesBrutes) {
      return [];
    }

    const donnees = JSON.parse(donneesBrutes);
    if (!Array.isArray(donnees)) {
      return [];
    }

    return donnees
      .filter(
        (item) =>
          item !== null &&
          typeof item === 'object' &&
          typeof item.texte === 'string' &&
          item.texte.trim() !== '' &&
          typeof item.terminee === 'boolean' &&
          (typeof item.id === 'string' || typeof item.id === 'number')
      )
      .map((item) => ({
        id: String(item.id),
        texte: item.texte.trim(),
        terminee: item.terminee
      }));
  } catch (erreur) {
    return [];
  }
}

function sauvegarderTaches() {
  try {
    localStorage.setItem(CLE_STORAGE, JSON.stringify(taches));
  } catch (erreur) {
    // Stockage indisponible ou plein (ex. navigation privée restrictive)
  }
}

function genererId() {
  return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

/* =========================================================
   Gestion des messages d'erreur du formulaire d'ajout
   ========================================================= */
function afficherErreurAjout(texte) {
  messageErreur.textContent = texte;
  champTache.classList.toggle('champ-invalide', Boolean(texte));
  champTache.setAttribute('aria-invalid', texte ? 'true' : 'false');
}

/* =========================================================
   Opérations sur les tâches (CRUD)
   ========================================================= */
function ajouterTache(texteBrut) {
  const texte = texteBrut.trim();

  if (!texte) {
    afficherErreurAjout('Veuillez saisir une tâche avant de valider.');
    champTache.focus();
    return;
  }

  afficherErreurAjout('');

  const nouvelleTache = {
    id: genererId(),
    texte,
    terminee: false
  };

  taches.unshift(nouvelleTache);
  idEnEdition = null;

  // Si on était sur l'onglet « Terminées », on revient sur « Toutes » pour voir la nouvelle tâche
  if (filtreActif === 'terminees') {
    filtreActif = 'toutes';
    mettreAJourBoutonsFiltre();
  }

  sauvegarderTaches();
  afficherTaches();
  formulaireTache.reset();
  champTache.focus();
}

function basculerTache(id) {
  const tache = taches.find((item) => item.id === id);
  if (!tache) {
    return;
  }

  tache.terminee = !tache.terminee;
  sauvegarderTaches();
  afficherTaches();
}

function supprimerTache(id) {
  taches = taches.filter((item) => item.id !== id);
  if (idEnEdition === id) {
    idEnEdition = null;
  }

  sauvegarderTaches();
  afficherTaches();
}

function demarrerEdition(id) {
  idEnEdition = id;
  afficherTaches();
}

function annulerEdition() {
  idEnEdition = null;
  afficherTaches();
}

function validerEdition(id, nouveauTexteBrut, blocErreur, champEdition) {
  const nouveauTexte = nouveauTexteBrut.trim();

  if (!nouveauTexte) {
    blocErreur.textContent = 'Le texte de la tâche ne peut pas être vide.';
    blocErreur.hidden = false;
    champEdition.classList.add('champ-invalide');
    champEdition.setAttribute('aria-invalid', 'true');
    champEdition.focus();
    return;
  }

  const tache = taches.find((item) => item.id === id);
  if (tache) {
    tache.texte = nouveauTexte;
    sauvegarderTaches();
  }

  idEnEdition = null;
  afficherTaches();
}

function effacerTachesTerminees() {
  taches = taches.filter((item) => !item.terminee);
  idEnEdition = null;
  sauvegarderTaches();
  afficherTaches();
}

/* =========================================================
   Filtres, compteur et affichage DOM
   ========================================================= */
function obtenirTachesFiltrees() {
  if (filtreActif === 'actives') {
    return taches.filter((item) => !item.terminee);
  }
  if (filtreActif === 'terminees') {
    return taches.filter((item) => item.terminee);
  }
  return taches;
}

function mettreAJourBoutonsFiltre() {
  boutonsFiltre.forEach((bouton) => {
    const estActif = bouton.dataset.filtre === filtreActif;
    bouton.classList.toggle('actif', estActif);
    bouton.setAttribute('aria-pressed', String(estActif));
  });
}

function mettreAJourCompteur() {
  const nbRestantes = taches.filter((item) => !item.terminee).length;
  const nbTerminees = taches.length - nbRestantes;

  compteurTaches.textContent =
    nbRestantes > 1
      ? `${nbRestantes} tâches restantes`
      : `${nbRestantes} tâche restante`;

  btnEffacerTerminees.hidden = nbTerminees === 0;
  btnEffacerTerminees.textContent = `Effacer les terminées (${nbTerminees})`;
}

function mettreAJourMessageVide(tachesFiltrees) {
  if (tachesFiltrees.length > 0) {
    messageVide.hidden = true;
    return;
  }

  if (taches.length === 0) {
    messageVide.textContent =
      'Aucune tâche pour le moment. Ajoutez votre première tâche ci-dessus !';
  } else if (filtreActif === 'actives') {
    messageVide.textContent = 'Aucune tâche active. Tout est terminé !';
  } else {
    messageVide.textContent = 'Aucune tâche terminée pour le moment.';
  }

  messageVide.hidden = false;
}

function creerElementEdition(tache) {
  const li = document.createElement('li');
  li.className = 'item-tache edition';

  const formEdition = document.createElement('form');
  formEdition.className = 'form-edition';
  formEdition.noValidate = true;

  const ligne = document.createElement('div');
  ligne.className = 'ligne-edition';

  const label = document.createElement('label');
  label.className = 'sr-only';
  label.htmlFor = `edition-${tache.id}`;
  label.textContent = 'Modifier le texte de la tâche';

  const champEdition = document.createElement('input');
  champEdition.type = 'text';
  champEdition.id = `edition-${tache.id}`;
  champEdition.className = 'champ-edition';
  champEdition.maxLength = 150;
  champEdition.value = tache.texte;

  const actions = document.createElement('div');
  actions.className = 'actions-tache';

  const btnEnregistrer = document.createElement('button');
  btnEnregistrer.type = 'submit';
  btnEnregistrer.className = 'btn-action btn-enregistrer';
  btnEnregistrer.textContent = 'Enregistrer';

  const btnAnnuler = document.createElement('button');
  btnAnnuler.type = 'button';
  btnAnnuler.className = 'btn-action btn-annuler';
  btnAnnuler.textContent = 'Annuler';

  const blocErreur = document.createElement('p');
  blocErreur.className = 'message-erreur-inline';
  blocErreur.setAttribute('role', 'alert');
  blocErreur.hidden = true;

  formEdition.addEventListener('submit', (event) => {
    event.preventDefault();
    validerEdition(tache.id, champEdition.value, blocErreur, champEdition);
  });

  champEdition.addEventListener('input', () => {
    if (champEdition.value.trim()) {
      blocErreur.hidden = true;
      champEdition.classList.remove('champ-invalide');
      champEdition.setAttribute('aria-invalid', 'false');
    }
  });

  champEdition.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      annulerEdition();
    }
  });

  btnAnnuler.addEventListener('click', annulerEdition);

  actions.append(btnEnregistrer, btnAnnuler);
  ligne.append(label, champEdition, actions);
  formEdition.append(ligne, blocErreur);
  li.append(formEdition);

  // Place le curseur à la fin du texte dès l'ouverture du mode édition
  requestAnimationFrame(() => {
    champEdition.focus();
    const fin = champEdition.value.length;
    champEdition.setSelectionRange(fin, fin);
  });

  return li;
}

function creerElementTache(tache) {
  const li = document.createElement('li');
  li.className = tache.terminee ? 'item-tache terminee' : 'item-tache';

  const label = document.createElement('label');
  label.className = 'label-item';

  const caseTache = document.createElement('input');
  caseTache.type = 'checkbox';
  caseTache.className = 'case-tache';
  caseTache.checked = tache.terminee;
  caseTache.addEventListener('change', () => basculerTache(tache.id));

  const spanTexte = document.createElement('span');
  spanTexte.className = 'texte-tache';
  spanTexte.textContent = tache.texte;

  label.append(caseTache, spanTexte);

  const actions = document.createElement('div');
  actions.className = 'actions-tache';

  const btnModifier = document.createElement('button');
  btnModifier.type = 'button';
  btnModifier.className = 'btn-action btn-modifier';
  btnModifier.textContent = 'Modifier';
  btnModifier.setAttribute('aria-label', `Modifier la tâche : ${tache.texte}`);
  btnModifier.addEventListener('click', () => demarrerEdition(tache.id));

  const btnSupprimer = document.createElement('button');
  btnSupprimer.type = 'button';
  btnSupprimer.className = 'btn-action btn-supprimer';
  btnSupprimer.textContent = 'Supprimer';
  btnSupprimer.setAttribute('aria-label', `Supprimer la tâche : ${tache.texte}`);
  btnSupprimer.addEventListener('click', () => supprimerTache(tache.id));

  actions.append(btnModifier, btnSupprimer);
  li.append(label, actions);

  return li;
}

function afficherTaches() {
  const tachesFiltrees = obtenirTachesFiltrees();
  listeTaches.innerHTML = '';

  tachesFiltrees.forEach((tache) => {
    const element =
      tache.id === idEnEdition
        ? creerElementEdition(tache)
        : creerElementTache(tache);
    listeTaches.append(element);
  });

  mettreAJourCompteur();
  mettreAJourMessageVide(tachesFiltrees);
}

/* =========================================================
   Événements principaux
   ========================================================= */
formulaireTache.addEventListener('submit', (event) => {
  event.preventDefault();
  ajouterTache(champTache.value);
});

champTache.addEventListener('input', () => {
  if (champTache.value.trim()) {
    afficherErreurAjout('');
  }
});

boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener('click', () => {
    filtreActif = bouton.dataset.filtre;
    idEnEdition = null;
    mettreAJourBoutonsFiltre();
    afficherTaches();
  });
});

btnEffacerTerminees.addEventListener('click', effacerTachesTerminees);

// Premier affichage au chargement de la page
afficherTaches();