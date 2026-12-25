'use strict';

/* =========================================================
   1. Données de conversion, visuels sportifs et raccourcis
   ========================================================= */
const CATEGORIES = {
  longueur: {
    defautDepart: 'km',
    defautArrivee: 'm',
    visuel: {
      src: 'images/running.jpg',
      alt: 'Athlète en pleine course sur une piste d’athlétisme',
      badge: '01 // Piste & Distance',
      tag: 'COURSE',
      titre: 'Course & Performance',
      description: 'Convertissez instantanément vos distances d’entraînement du 100 m jusqu’au marathon.',
      code: '01',
      mot: 'RUN'
    },
    presets: [
      { libelle: '100 m', valeur: 100, unite: 'm', arriveeParDefaut: 'ft' },
      { libelle: '5 km', valeur: 5, unite: 'km', arriveeParDefaut: 'mi' },
      { libelle: '10 km', valeur: 10, unite: 'km', arriveeParDefaut: 'mi' },
      { libelle: 'Semi 21,1 km', valeur: 21.1, unite: 'km', arriveeParDefaut: 'mi' },
      { libelle: 'Marathon', valeur: 42.195, unite: 'km', arriveeParDefaut: 'mi' }
    ],
    // Facteur = nombre de mètres pour 1 unité
    unites: {
      km: { libelle: 'Kilomètre (km)', symbole: 'km', facteur: 1000 },
      m: { libelle: 'Mètre (m)', symbole: 'm', facteur: 1 },
      cm: { libelle: 'Centimètre (cm)', symbole: 'cm', facteur: 0.01 },
      mm: { libelle: 'Millimètre (mm)', symbole: 'mm', facteur: 0.001 },
      mi: { libelle: 'Mile (mi)', symbole: 'mi', facteur: 1609.344 },
      ft: { libelle: 'Pied (ft)', symbole: 'ft', facteur: 0.3048 },
      in: { libelle: 'Pouce (in)', symbole: 'in', facteur: 0.0254 }
    }
  },
  masse: {
    defautDepart: 'kg',
    defautArrivee: 'lb',
    visuel: {
      src: 'images/fitness.jpg',
      alt: 'Barre et haltères dans une salle de musculation moderne',
      badge: '02 // Force & Charge',
      tag: 'FORCE',
      titre: 'Force & Musculation',
      description: 'Passez facilement des kilos aux livres pour suivre vos barres, haltères et poids de corps.',
      code: '02',
      mot: 'LIFT'
    },
    presets: [
      { libelle: 'Barre 20 kg', valeur: 20, unite: 'kg', arriveeParDefaut: 'lb' },
      { libelle: '50 kg', valeur: 50, unite: 'kg', arriveeParDefaut: 'lb' },
      { libelle: '75 kg', valeur: 75, unite: 'kg', arriveeParDefaut: 'lb' },
      { libelle: '100 kg', valeur: 100, unite: 'kg', arriveeParDefaut: 'lb' },
      { libelle: '1 000 g', valeur: 1000, unite: 'g', arriveeParDefaut: 'kg' }
    ],
    // Facteur = nombre de kilogrammes pour 1 unité
    unites: {
      t: { libelle: 'Tonne (t)', symbole: 't', facteur: 1000 },
      kg: { libelle: 'Kilogramme (kg)', symbole: 'kg', facteur: 1 },
      g: { libelle: 'Gramme (g)', symbole: 'g', facteur: 0.001 },
      mg: { libelle: 'Milligramme (mg)', symbole: 'mg', facteur: 0.000001 },
      lb: { libelle: 'Livre (lb)', symbole: 'lb', facteur: 0.45359237 },
      oz: { libelle: 'Once (oz)', symbole: 'oz', facteur: 0.028349523125 }
    }
  },
  temperature: {
    defautDepart: 'C',
    defautArrivee: 'F',
    visuel: {
      src: 'images/outdoor.jpg',
      alt: 'Sportif s’entraînant en extérieur face à un paysage de montagne',
      badge: '03 // Climat & Récup',
      tag: 'CLIMAT',
      titre: 'Outdoor & Récupération',
      description: 'Adaptez votre effort et votre récupération selon la température ambiante ou en altitude.',
      code: '03',
      mot: 'TEMP'
    },
    presets: [
      { libelle: '0 °C (gel)', valeur: 0, unite: 'C', arriveeParDefaut: 'F' },
      { libelle: '18 °C (course)', valeur: 18, unite: 'C', arriveeParDefaut: 'F' },
      { libelle: '37 °C (corps)', valeur: 37, unite: 'C', arriveeParDefaut: 'F' },
      { libelle: '100 °C', valeur: 100, unite: 'C', arriveeParDefaut: 'F' }
    ],
    unites: {
      C: { libelle: 'Celsius (°C)', symbole: '°C' },
      F: { libelle: 'Fahrenheit (°F)', symbole: '°F' },
      K: { libelle: 'Kelvin (K)', symbole: 'K' }
    }
  },
  devises: {
    defautDepart: 'EUR',
    defautArrivee: 'TND',
    visuel: {
      src: 'images/stadium.jpg',
      alt: 'Stade sportif illuminé de nuit avant une compétition internationale',
      badge: '04 // Sport & Monde',
      tag: 'DEVISES',
      titre: 'Compétitions & Équipements',
      description: 'Estimez vos frais d’inscription, de voyage ou d’équipement sportif en un clin d’œil.',
      code: '04',
      mot: 'PRO'
    },
    presets: [
      { libelle: '50 EUR', valeur: 50, unite: 'EUR', arriveeParDefaut: 'TND' },
      { libelle: '100 EUR', valeur: 100, unite: 'EUR', arriveeParDefaut: 'TND' },
      { libelle: '100 USD', valeur: 100, unite: 'USD', arriveeParDefaut: 'TND' },
      { libelle: '500 TND', valeur: 500, unite: 'TND', arriveeParDefaut: 'EUR' }
    ],
    // Taux indicatifs fixes (valeur en TND pour 1 unité) — modifiables ici
    unites: {
      TND: { libelle: 'Dinar tunisien (TND)', symbole: 'TND', facteur: 1 },
      EUR: { libelle: 'Euro (EUR)', symbole: 'EUR', facteur: 3.35 },
      USD: { libelle: 'Dollar US (USD)', symbole: 'USD', facteur: 3.10 },
      GBP: { libelle: 'Livre sterling (GBP)', symbole: 'GBP', facteur: 3.95 },
      CAD: { libelle: 'Dollar canadien (CAD)', symbole: 'CAD', facteur: 2.25 }
    }
  }
};

const FORMULES_TEMPERATURE = {
  'C-F': 'Formule : (°C × 9/5) + 32',
  'C-K': 'Formule : °C + 273,15',
  'F-C': 'Formule : (°F − 32) × 5/9',
  'F-K': 'Formule : (°F − 32) × 5/9 + 273,15',
  'K-C': 'Formule : K − 273,15',
  'K-F': 'Formule : (K − 273,15) × 9/5 + 32'
};

/* =========================================================
   2. Références DOM et état
   ========================================================= */
const boutonsCategorie = document.querySelectorAll('.btn-categorie');
const formulaire = document.getElementById('formulaire-conversion');
const champValeur = document.getElementById('valeur');
const listePresets = document.getElementById('liste-presets');
const selectDepart = document.getElementById('unite-depart');
const selectArrivee = document.getElementById('unite-arrivee');
const btnInverser = document.getElementById('btn-inverser');
const btnReinitialiser = document.getElementById('btn-reinitialiser');
const noteTaux = document.getElementById('note-taux');
const messageErreur = document.getElementById('message-erreur');
const sortieResultat = document.getElementById('resultat');
const texteEquivalence = document.getElementById('equivalence');

// Références du panneau photo sportif
const cadrePhoto = document.getElementById('cadre-photo');
const photoSport = document.getElementById('photo-sport');
const codeFallback = document.getElementById('code-fallback');
const motFallback = document.getElementById('mot-fallback');
const badgePhoto = document.getElementById('badge-photo');
const tagPhoto = document.getElementById('tag-photo');
const titrePhoto = document.getElementById('titre-photo');
const descPhoto = document.getElementById('desc-photo');

let categorieActive = 'longueur';
let aEteModifie = false;

/* =========================================================
   3. Gestion propre de l'affichage photo (sans icône cassée)
   ========================================================= */
photoSport.addEventListener('load', () => {
  cadrePhoto.classList.remove('sans-photo');
});

photoSport.addEventListener('error', () => {
  cadrePhoto.classList.add('sans-photo');
});

if (photoSport.complete && photoSport.naturalWidth > 0) {
  cadrePhoto.classList.remove('sans-photo');
}

function mettreAJourVisuel(categorie) {
  const visuel = CATEGORIES[categorie].visuel;

  cadrePhoto.dataset.theme = categorie;
  codeFallback.textContent = visuel.code;
  motFallback.textContent = visuel.mot;
  badgePhoto.textContent = visuel.badge;
  tagPhoto.textContent = visuel.tag;
  titrePhoto.textContent = visuel.titre;
  descPhoto.textContent = visuel.description;

  const cheminActuel = photoSport.getAttribute('src');
  if (cheminActuel !== visuel.src) {
    cadrePhoto.classList.add('sans-photo');
    photoSport.src = visuel.src;
  }
  photoSport.alt = visuel.alt;
}

/* =========================================================
   4. Calculs de conversion
   ========================================================= */
function versCelsius(valeur, unite) {
  if (unite === 'F') {
    return (valeur - 32) * (5 / 9);
  }
  if (unite === 'K') {
    return valeur - 273.15;
  }
  return valeur;
}

function depuisCelsius(celsius, unite) {
  if (unite === 'F') {
    return celsius * (9 / 5) + 32;
  }
  if (unite === 'K') {
    return celsius + 273.15;
  }
  return celsius;
}

function calculerConversion(valeur, categorie, codeDepart, codeArrivee) {
  if (codeDepart === codeArrivee) {
    return valeur;
  }

  if (categorie === 'temperature') {
    const enCelsius = versCelsius(valeur, codeDepart);
    return depuisCelsius(enCelsius, codeArrivee);
  }

  const unites = CATEGORIES[categorie].unites;
  const valeurEnBase = valeur * unites[codeDepart].facteur;
  return valeurEnBase / unites[codeArrivee].facteur;
}

/* =========================================================
   5. Validation et formatage
   ========================================================= */
function analyserSaisie(texteBrut, categorie, codeDepart) {
  const nettoye = texteBrut.trim().replace(/\s+/g, '').replace(',', '.');

  if (!nettoye) {
    return { erreur: 'Veuillez saisir une valeur à convertir.' };
  }

  if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(nettoye)) {
    return { erreur: 'Veuillez saisir une valeur numérique valide (ex. 10,5).' };
  }

  const nombre = Number(nettoye);

  if (!Number.isFinite(nombre)) {
    return { erreur: 'Le nombre saisi est trop grand.' };
  }

  if (categorie === 'temperature') {
    const enCelsius = versCelsius(nombre, codeDepart);
    if (enCelsius < -273.15 - 1e-9) {
      return {
        erreur: 'La température ne peut pas être inférieure au zéro absolu (−273,15 °C / 0 K).'
      };
    }
  } else if (nombre < 0) {
    return { erreur: 'Veuillez saisir une valeur positive ou nulle.' };
  }

  return { valeur: nombre, erreur: '' };
}

function formaterNombre(valeur, categorie, codeUnite, estUnitaire = false) {
  const propre = Math.abs(valeur) < 1e-12 ? 0 : valeur;

  if (categorie === 'devises') {
    const decimalesStandard = codeUnite === 'TND' ? 3 : 2;

    if (propre !== 0 && ((estUnitaire && propre < 1) || Math.abs(propre) < 0.01)) {
      return new Intl.NumberFormat('fr-FR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: estUnitaire ? 4 : 6
      }).format(propre);
    }

    return new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: decimalesStandard,
      maximumFractionDigits: decimalesStandard
    }).format(propre);
  }

  if (propre === 0) {
    return '0';
  }

  if (Math.abs(propre) >= 1e9 || Math.abs(propre) < 1e-6) {
    return propre.toExponential(4).replace('.', ',');
  }

  return new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: 4
  }).format(propre);
}

/* =========================================================
   6. Mise à jour de l'interface et raccourcis
   ========================================================= */
function afficherErreur(texte) {
  messageErreur.textContent = texte;
  champValeur.classList.toggle('champ-invalide', Boolean(texte));
  champValeur.setAttribute('aria-invalid', texte ? 'true' : 'false');
}

function desactiverPresets() {
  listePresets.querySelectorAll('.btn-preset').forEach((btn) => {
    btn.classList.remove('actif');
  });
}

function remplirPresets(categorie) {
  listePresets.innerHTML = '';

  CATEGORIES[categorie].presets.forEach((preset) => {
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'btn-preset';
    bouton.textContent = preset.libelle;

    bouton.addEventListener('click', () => {
      desactiverPresets();
      bouton.classList.add('actif');

      champValeur.value = String(preset.valeur).replace('.', ',');
      selectDepart.value = preset.unite;
      if (selectArrivee.value === preset.unite) {
        selectArrivee.value = preset.arriveeParDefaut;
      }

      aEteModifie = true;
      convertir();
    });

    listePresets.append(bouton);
  });
}

function remplirSelects(categorie) {
  const config = CATEGORIES[categorie];
  selectDepart.innerHTML = '';
  selectArrivee.innerHTML = '';

  Object.entries(config.unites).forEach(([code, info]) => {
    const optionDepart = document.createElement('option');
    optionDepart.value = code;
    optionDepart.textContent = info.libelle;

    const optionArrivee = document.createElement('option');
    optionArrivee.value = code;
    optionArrivee.textContent = info.libelle;

    selectDepart.append(optionDepart);
    selectArrivee.append(optionArrivee);
  });

  selectDepart.value = config.defautDepart;
  selectArrivee.value = config.defautArrivee;
}

function mettreAJourEquivalence() {
  const codeDepart = selectDepart.value;
  const codeArrivee = selectArrivee.value;
  const unites = CATEGORIES[categorieActive].unites;

  if (codeDepart === codeArrivee) {
    texteEquivalence.textContent = 'Même unité sélectionnée';
    return;
  }

  if (categorieActive === 'temperature') {
    const cle = `${codeDepart}-${codeArrivee}`;
    texteEquivalence.textContent = FORMULES_TEMPERATURE[cle] || '';
    return;
  }

  const taux = calculerConversion(1, categorieActive, codeDepart, codeArrivee);
  const tauxFormate = formaterNombre(taux, categorieActive, codeArrivee, true);
  texteEquivalence.textContent = `1 ${unites[codeDepart].symbole} = ${tauxFormate} ${unites[codeArrivee].symbole}`;
}

function convertir() {
  mettreAJourEquivalence();

  const texteBrut = champValeur.value;
  if (!texteBrut.trim() && !aEteModifie) {
    afficherErreur('');
    sortieResultat.textContent = '—';
    sortieResultat.classList.remove('erreur');
    return;
  }

  const codeDepart = selectDepart.value;
  const codeArrivee = selectArrivee.value;
  const analyse = analyserSaisie(texteBrut, categorieActive, codeDepart);

  if (analyse.erreur) {
    afficherErreur(analyse.erreur);
    sortieResultat.textContent = '—';
    sortieResultat.classList.add('erreur');
    return;
  }

  afficherErreur('');
  sortieResultat.classList.remove('erreur');

  const resultat = calculerConversion(
    analyse.valeur,
    categorieActive,
    codeDepart,
    codeArrivee
  );
  const symboleArrivee = CATEGORIES[categorieActive].unites[codeArrivee].symbole;
  const valeurFormatee = formaterNombre(resultat, categorieActive, codeArrivee);

  sortieResultat.textContent = `${valeurFormatee} ${symboleArrivee}`;
}

function changerCategorie(nouvelleCategorie) {
  if (nouvelleCategorie === categorieActive) {
    return;
  }

  categorieActive = nouvelleCategorie;

  boutonsCategorie.forEach((btn) => {
    const estActif = btn.dataset.categorie === categorieActive;
    btn.classList.toggle('actif', estActif);
    btn.setAttribute('aria-pressed', String(estActif));
  });

  noteTaux.hidden = categorieActive !== 'devises';
  remplirSelects(categorieActive);
  remplirPresets(categorieActive);
  mettreAJourVisuel(categorieActive);
  convertir();
}

function inverserUnites() {
  const temporaire = selectDepart.value;
  selectDepart.value = selectArrivee.value;
  selectArrivee.value = temporaire;

  btnInverser.classList.toggle('inverse');
  convertir();
}

function reinitialiser() {
  aEteModifie = false;
  champValeur.value = '';
  desactiverPresets();
  afficherErreur('');
  sortieResultat.textContent = '—';
  sortieResultat.classList.remove('erreur');
  mettreAJourEquivalence();
  champValeur.focus();
}

/* =========================================================
   7. Événements
   ========================================================= */
boutonsCategorie.forEach((btn) => {
  btn.addEventListener('click', () => changerCategorie(btn.dataset.categorie));
});

champValeur.addEventListener('input', () => {
  aEteModifie = true;
  desactiverPresets();
  convertir();
});

selectDepart.addEventListener('change', () => {
  desactiverPresets();
  convertir();
});

selectArrivee.addEventListener('change', convertir);
btnInverser.addEventListener('click', inverserUnites);
btnReinitialiser.addEventListener('click', reinitialiser);

formulaire.addEventListener('submit', (event) => {
  event.preventDefault();
  aEteModifie = true;
  convertir();
});

// Initialisation
noteTaux.hidden = categorieActive !== 'devises';
remplirPresets(categorieActive);
mettreAJourVisuel(categorieActive);
mettreAJourEquivalence();