// ETAPE 5 : interface

// Exemples de démonstration : [numéro dans TRANSFORMATIONS, paramètres]
const EXEMPLES = [
    {
        nom: "Triangle, 3 transformations",
        points: [[1, 1], [4, 1], [2, 3]],
        etapes: [[0, 2], [3], [5]]
    },
    {
        nom: "Quadrilatère, 2 transformations",
        points: [[1, 1], [4, 1], [5, 3], [2, 3]],
        etapes: [[8, 2], [4]]
    },
    {
        nom: "Rotation puis translation",
        points: [[2, 1], [5, 1], [4, 3]],
        etapes: [[5], [2, 3, -2]]
    },
    {
        nom: "Translation puis rotation",
        points: [[2, 1], [5, 1], [4, 3]],
        etapes: [[2, 3, -2], [5]]
    }
];

let points = [];       // polygone original
let historique = [];   // transformations appliquées : { nom, matrice }

const element = id => document.getElementById(id);


// Nombre : accepte 2.5 et 2,5, sinon NaN
function lireNombre(champ) {
    const texte = champ.value.trim().replace(",", ".");
    const nombre = texte === "" ? NaN : Number(texte);
    return Number.isFinite(nombre) ? nombre : NaN;
}

function afficherMessage(texte) {
    element("message").textContent = texte;
}

function creerElement(balise, texte) {
    const nouveau = document.createElement(balise);
    nouveau.textContent = texte;
    return nouveau;
}


// Ligne de saisie d'un point
function ajouterLigne(x, y) {
    const ligne = document.createElement("div");
    ligne.className = "ligne";
    ligne.append(document.createElement("strong"));
    for (const [nom, valeur] of [["x", x], ["y", y]]) {
        const champ = document.createElement("input");
        champ.value = valeur;
        champ.addEventListener("input", lirePoints);
        ligne.append(nom, champ);
    }
    const supprimer = creerElement("button", "Supprimer");
    supprimer.addEventListener("click", () => {
        ligne.remove();
        lirePoints();
    });
    ligne.append(supprimer);
    element("points").append(ligne);
}

// Lecture des points : mise à jour en temps réel
function lirePoints() {
    const lignes = [...element("points").children];
    const lus = lignes.map((ligne, i) => {
        const [champX, champY] = ligne.querySelectorAll("input");
        ligne.querySelector("strong").textContent = nomSommet(i);
        champX.setAttribute("aria-label", "x du point " + nomSommet(i));
        champY.setAttribute("aria-label", "y du point " + nomSommet(i));
        // Minimum trois points
        ligne.querySelector("button").disabled = lignes.length <= 3;
        return creerPoint(lireNombre(champX), lireNombre(champY));
    });
    if (lus.flat().some(Number.isNaN)) {
        afficherMessage("Chaque point doit avoir un nombre pour x et pour y.");
        return false;
    }
    afficherMessage("");
    points = lus;
    actualiser();
    return true;
}


// Champs k ou (a, b) selon la transformation choisie
function afficherParametres() {
    const zone = element("parametres");
    zone.replaceChildren();
    for (const nom of TRANSFORMATIONS[element("choix").value].parametres) {
        const etiquette = creerElement("label", nom + " = ");
        const champ = document.createElement("input");
        champ.value = nom === "k" ? "2" : "1";
        etiquette.append(champ, " ");
        zone.append(etiquette);
    }
}

// Ajout d'une transformation à l'historique
function ajouterTransformation(numero, valeurs) {
    const transformation = TRANSFORMATIONS[numero];
    const details = transformation.parametres.map((nom, i) => nom + " = " + formaterNombre(valeurs[i]));
    historique.push({
        nom: transformation.nom + (details.length > 0 ? " (" + details.join(", ") + ")" : ""),
        matrice: transformation.matrice(...valeurs)
    });
}

function appliquer() {
    if (!lirePoints()) {
        return;
    }
    const valeurs = [...element("parametres").querySelectorAll("input")].map(lireNombre);
    if (valeurs.some(Number.isNaN)) {
        afficherMessage("Le paramètre doit être un nombre.");
        return;
    }
    ajouterTransformation(element("choix").value, valeurs);

    // Nombres trop grands : on retire la transformation
    const M = composer(historique.map(T => T.matrice));
    const valeursFinales = transformerPolygone(M, points).flat();
    if (valeursFinales.some(v => !(Math.abs(v) < 1e12))) {
        historique.pop();
        afficherMessage("Le résultat est trop grand.");
        return;
    }
    actualiser();
}

function chargerExemple(exemple) {
    historique = [];
    element("points").replaceChildren();
    exemple.points.forEach(([x, y]) => ajouterLigne(x, y));
    exemple.etapes.forEach(([numero, ...valeurs]) => ajouterTransformation(numero, valeurs));
    lirePoints();
}


// Tableau HTML à partir d'une liste de lignes
function remplirTableau(tableau, lignes, entete) {
    tableau.replaceChildren(...lignes.map((cases, i) => {
        const ligne = document.createElement("tr");
        ligne.append(...cases.map(texte => creerElement(entete && i === 0 ? "th" : "td", texte)));
        return ligne;
    }));
}

// Mise à jour de toute la page
function actualiser() {
    const M = composer(historique.map(T => T.matrice));
    const transforme = historique.length > 0 ? transformerPolygone(M, points) : [];

    dessiner(element("repere"), points, transforme);

    element("historique").replaceChildren(...historique.map(T => creerElement("li", T.nom)));
    element("annuler").disabled = historique.length === 0;
    element("reinitialiser").disabled = historique.length === 0;

    // T1 est appliquée en premier, donc écrite à droite
    const produit = historique.map((T, i) => "T" + (i + 1)).reverse().join(" × ");
    element("produit").textContent = "M = " + (produit || "identité");
    remplirTableau(element("matrice"), M.map(ligne => ligne.map(formaterNombre)), false);

    const coordonnees = P => "(" + formaterNombre(P[0]) + " ; " + formaterNombre(P[1]) + ")";
    const lignes = points.map((P, i) => [nomSommet(i), coordonnees(P), coordonnees(transforme[i] || P)]);
    remplirTableau(element("sommets"), [["Sommet", "Original", "Transformé"], ...lignes], true);
}


// Démarrage
TRANSFORMATIONS.forEach((transformation, i) => {
    element("choix").append(new Option(transformation.nom, i));
});
EXEMPLES.forEach(exemple => {
    const bouton = creerElement("button", exemple.nom);
    bouton.addEventListener("click", () => chargerExemple(exemple));
    element("exemples").append(bouton);
});
element("choix").addEventListener("change", afficherParametres);
element("appliquer").addEventListener("click", appliquer);
element("ajouter-point").addEventListener("click", () => {
    ajouterLigne(0, 0);
    lirePoints();
});
element("annuler").addEventListener("click", () => {
    historique.pop();
    actualiser();
});
element("reinitialiser").addEventListener("click", () => {
    historique = [];
    actualiser();
});
afficherParametres();
chargerExemple({ points: [[1, 1], [4, 1], [2, 3]], etapes: [] });
