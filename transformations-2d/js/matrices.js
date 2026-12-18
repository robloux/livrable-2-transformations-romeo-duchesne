// ETAPE 1 : calcul matriciel (aucun affichage ici)

// Point : vecteur-colonne en coordonnées homogènes (x, y, 1)
function creerPoint(x, y) {
    return [x, y, 1];
}

// Matrice x vecteur : chaque ligne de M multipliée par la colonne P
function multiplierMatriceVecteur(M, P) {
    return M.map(ligne => ligne[0] * P[0] + ligne[1] * P[1] + ligne[2] * P[2]);
}

// Matrice x matrice : c[i][j] = ligne i de A x colonne j de B
function multiplierMatrices(A, B) {
    const C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 3; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }
    return C;
}

// Identité : ne change rien
function identite() {
    return [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
}


// ETAPE 2 : matrices de transformation (3 x 3 à cause de la translation)

// (x, y) devient (kx, y)
function echelleHorizontale(k) {
    return [[k, 0, 0], [0, 1, 0], [0, 0, 1]];
}

// (x, y) devient (x, ky)
function echelleVerticale(k) {
    return [[1, 0, 0], [0, k, 0], [0, 0, 1]];
}

// (x, y) devient (x + a, y + b)
function translation(a, b) {
    return [[1, 0, a], [0, 1, b], [0, 0, 1]];
}

// (x, y) devient (x, -y)
function symetrieAxeX() {
    return [[1, 0, 0], [0, -1, 0], [0, 0, 1]];
}

// (x, y) devient (-x, y)
function symetrieAxeY() {
    return [[-1, 0, 0], [0, 1, 0], [0, 0, 1]];
}

// (x, y) devient (-y, x)
function rotation90() {
    return [[0, -1, 0], [1, 0, 0], [0, 0, 1]];
}

// (x, y) devient (-x, -y)
function rotation180() {
    return [[-1, 0, 0], [0, -1, 0], [0, 0, 1]];
}

// (x, y) devient (y, -x)
function rotation270() {
    return [[0, 1, 0], [-1, 0, 0], [0, 0, 1]];
}

// (x, y) devient (kx, ky)
function homothetie(k) {
    return [[k, 0, 0], [0, k, 0], [0, 0, 1]];
}


// ETAPE 3 : composition

// T1 puis T2 = T2 x T1 : la nouvelle matrice se met à gauche
function composer(matrices) {
    let M = identite();
    for (const T of matrices) {
        M = multiplierMatrices(T, M);
    }
    return M;
}

// Polygone : P' = M x P pour chaque sommet
function transformerPolygone(M, points) {
    return points.map(P => multiplierMatriceVecteur(M, P));
}


// Liste des transformations du menu
const TRANSFORMATIONS = [
    { nom: "Échelle horizontale", parametres: ["k"], matrice: echelleHorizontale },
    { nom: "Échelle verticale", parametres: ["k"], matrice: echelleVerticale },
    { nom: "Translation", parametres: ["a", "b"], matrice: translation },
    { nom: "Symétrie axe x", parametres: [], matrice: symetrieAxeX },
    { nom: "Symétrie axe y", parametres: [], matrice: symetrieAxeY },
    { nom: "Rotation 90°", parametres: [], matrice: rotation90 },
    { nom: "Rotation 180°", parametres: [], matrice: rotation180 },
    { nom: "Rotation 270°", parametres: [], matrice: rotation270 },
    { nom: "Homothétie", parametres: ["k"], matrice: homothetie }
];
