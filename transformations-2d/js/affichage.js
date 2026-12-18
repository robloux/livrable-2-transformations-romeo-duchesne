// ETAPE 4 : affichage (aucun calcul matriciel ici)

// Nombre sans les petites erreurs d'arrondi
function formaterNombre(x) {
    return Math.abs(x) < 1e-9 ? "0" : String(Number(x.toPrecision(8)));
}

// Nom du sommet : A, B, C...
function nomSommet(i) {
    return String.fromCharCode(65 + i % 26) + (i < 26 ? "" : Math.floor(i / 26));
}

// Graduation : 1, 2 ou 5 fois une puissance de 10
function choisirGraduation(taille) {
    const puissance = Math.pow(10, Math.floor(Math.log10(taille / 10)));
    for (const facteur of [1, 2, 5]) {
        if (facteur * puissance * 10 >= taille) {
            return facteur * puissance;
        }
    }
    return 10 * puissance;
}

// Cadre : l'échelle change pour que tout reste visible, origine comprise
function calculerCadre(canvas, points) {
    const xs = [0, ...points.map(P => P[0])];
    const ys = [0, ...points.map(P => P[1])];
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const marge = 1.3;
    const largeur = (maxX - minX) * marge || 1;
    const hauteur = (maxY - minY) * marge || 1;
    const echelle = Math.min(canvas.width / largeur, canvas.height / hauteur);
    const centreX = (minX + maxX) / 2;
    const centreY = (minY + maxY) / 2;
    return {
        echelle,
        gauche: centreX - canvas.width / 2 / echelle,
        bas: centreY - canvas.height / 2 / echelle,
        // Du repère vers l'écran (l'axe y de l'écran descend)
        versX: x => canvas.width / 2 + (x - centreX) * echelle,
        versY: y => canvas.height / 2 - (y - centreY) * echelle
    };
}

function tracerLigne(ctx, x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
}

// Grille, axes et graduations
function dessinerRepere(ctx, canvas, cadre) {
    const pas = choisirGraduation(canvas.width / cadre.echelle);
    const axeX = cadre.versY(0);
    const axeY = cadre.versX(0);
    ctx.font = "24px Arial";
    ctx.fillStyle = "black";

    // Graduations de l'axe x
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let i = Math.ceil(cadre.gauche / pas); cadre.versX(i * pas) < canvas.width; i++) {
        const x = cadre.versX(i * pas);
        ctx.strokeStyle = "#dddddd";
        ctx.lineWidth = 1;
        tracerLigne(ctx, x, 0, x, canvas.height);
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        tracerLigne(ctx, x, axeX - 8, x, axeX + 8);
        if (i !== 0) {
            ctx.fillText(formaterNombre(i * pas), x, axeX + 12);
        }
    }

    // Graduations de l'axe y
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let i = Math.ceil(cadre.bas / pas); cadre.versY(i * pas) > 0; i++) {
        const y = cadre.versY(i * pas);
        ctx.strokeStyle = "#dddddd";
        ctx.lineWidth = 1;
        tracerLigne(ctx, 0, y, canvas.width, y);
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        tracerLigne(ctx, axeY - 8, y, axeY + 8, y);
        if (i !== 0) {
            ctx.fillText(formaterNombre(i * pas), axeY - 14, y);
        }
    }

    // Axes
    tracerLigne(ctx, 0, axeX, canvas.width, axeX);
    tracerLigne(ctx, axeY, 0, axeY, canvas.height);
    ctx.font = "bold 30px Arial";
    ctx.fillText("x", canvas.width - 12, axeX - 24);
    ctx.fillText("y", axeY + 36, 24);
    ctx.font = "24px Arial";
    ctx.fillText("0", axeY - 14, axeX + 22);
}

// Polygone : sommets reliés dans l'ordre de saisie
function dessinerPolygone(ctx, cadre, points, transforme) {
    ctx.strokeStyle = "black";
    ctx.lineWidth = transforme ? 5 : 3;
    ctx.setLineDash(transforme ? [] : [14, 10]);
    ctx.beginPath();
    for (const P of points) {
        ctx.lineTo(cadre.versX(P[0]), cadre.versY(P[1]));
    }
    ctx.closePath();
    if (transforme) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
        ctx.fill();
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Sommets et noms, écrits vers l'extérieur
    const milieuX = points.reduce((somme, P) => somme + P[0] / points.length, 0);
    const milieuY = points.reduce((somme, P) => somme + P[1] / points.length, 0);
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    points.forEach((P, i) => {
        const x = cadre.versX(P[0]);
        const y = cadre.versY(P[1]);
        const angle = Math.atan2(y - cadre.versY(milieuY), x - cadre.versX(milieuX));
        const texte = nomSommet(i) + (transforme ? "'" : "");
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, 2 * Math.PI);
        ctx.fillStyle = transforme ? "black" : "white";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.stroke();
        // Fond blanc derrière le nom pour rester lisible
        ctx.lineWidth = 8;
        ctx.strokeStyle = "white";
        ctx.strokeText(texte, x + 34 * Math.cos(angle), y + 34 * Math.sin(angle));
        ctx.fillStyle = "black";
        ctx.fillText(texte, x + 34 * Math.cos(angle), y + 34 * Math.sin(angle));
        ctx.strokeStyle = "black";
    });
}

// Dessin complet
function dessiner(canvas, original, transforme) {
    const ctx = canvas.getContext("2d");
    const cadre = calculerCadre(canvas, original.concat(transforme));
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    dessinerRepere(ctx, canvas, cadre);
    dessinerPolygone(ctx, cadre, original, false);
    if (transforme.length > 0) {
        dessinerPolygone(ctx, cadre, transforme, true);
    }
}
