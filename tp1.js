
// Exercice 1 : Conversion de températures
function degreC(tempF) {
  var tempC = (5 / 9) * (tempF - 32);
  tempC = Math.round(tempC * 10) / 10;
  console.log("Une température en Fahrenheit : " + tempF);
  console.log("cette température équivaut à " + tempC + " degrés Celsius");
}

degreC(0.0);
degreC(60.0);


// Exercice 2 : Conversion de durées

function hjms(totalSecondes) {
  var jours    = Math.floor(totalSecondes / 86400);
  var reste    = totalSecondes % 86400;
  var heures   = Math.floor(reste / 3600);
  reste        = reste % 3600;
  var minutes  = Math.floor(reste / 60);
  var secondes = reste % 60;

  console.log("Une durée en secondes : " + totalSecondes);
  console.log("cette durée équivaut à " + jours + " jours " + heures + " heures " + minutes + " minutes " + secondes + " secondes");
}

hjms(235789);
hjms(567231);



// Exercice 2-bis : Durées améliorées

function hjmsAmeliore(totalSecondes) {
  var jours    = Math.floor(totalSecondes / 86400);
  var reste    = totalSecondes % 86400;
  var heures   = Math.floor(reste / 3600);
  reste        = reste % 3600;
  var minutes  = Math.floor(reste / 60);
  var secondes = reste % 60;

  var resultat = "";

  if (jours === 1)    resultat += jours + " jour ";
  if (jours > 1)      resultat += jours + " jours ";
  if (heures === 1)   resultat += heures + " heure ";
  if (heures > 1)     resultat += heures + " heures ";
  if (minutes === 1)  resultat += minutes + " minute ";
  if (minutes > 1)    resultat += minutes + " minutes ";
  if (secondes === 1) resultat += secondes + " seconde";
  if (secondes > 1)   resultat += secondes + " secondes";

  console.log("Une durée en secondes : " + totalSecondes);
  console.log("Cette durée équivaut à " + resultat);
}

hjmsAmeliore(3621);
hjmsAmeliore(235789);



// Exercice 3 : Classer 3 nombres

function troisNombres(a, b, c) {
  var tmp;
  if (a > b) { tmp = a; a = b; b = tmp; }
  if (a > c) { tmp = a; a = c; c = tmp; }
  if (b > c) { tmp = b; b = c; c = tmp; }
  console.log("Les nombres dans l'ordre croissant : " + a + " " + b + " " + c);
}

troisNombres(14, 10, 17);


// Exercice 4a : Triangle avec while
function triangle1(taille) {
  var i = 1;
  while (i <= taille) {
    var ligne = "";
    var j = 0;
    while (j < i) {
      ligne += "*";
      j++;
    }
    console.log(ligne);
    i++;
  }
}

triangle1(6);


// Exercice 4b : Triangle avec for

function triangle2(taille) {
  for (var i = 1; i <= taille; i++) {
    var ligne = "";
    for (var j = 0; j < i; j++) {
      ligne += "*";
    }
    console.log(ligne);
  }
}

triangle2(6);


// Exercice 4-bis : Pyramide

function pyramide(taille) {
  for (var i = 1; i <= taille; i++) {
    var ligne = "";
    for (var e = 0; e < taille - i; e++) {
      ligne += " ";
    }
    for (var k = 0; k < 2 * i - 1; k++) {
      ligne += "*";
    }
    console.log(ligne);
  }
}

pyramide(7);


// Exercice 5 : Nombre premier

function premier(n) {
  var i = 2;
  while (i <= Math.sqrt(n)) {
    if (n % i === 0) {
      console.log(n + " n'est pas un nombre premier, il est divisible par " + i);
      return;
    }
    i++;
  }
  console.log(n + " est un nombre premier");
}

premier(7);
premier(25);


// Exercice 6a : nième terme de Fibonacci

function fibo1(n) {
  if (n === 0) { console.log("F(0) = 0"); return; }
  if (n === 1) { console.log("F(1) = 1"); return; }

  var precedent = 0;
  var courant   = 1;
  var i = 2;
  while (i <= n) {
    var suivant = precedent + courant;
    precedent   = courant;
    courant     = suivant;
    i++;
  }
  console.log("F(" + n + ") = " + courant);
}

fibo1(10);



// Exercice 6b : premier terme Fibonacci > seuil

function fibo2(seuil) {
  var precedent = 0;
  var courant   = 1;
  var rang      = 1;

  while (courant <= seuil) {
    var suivant = precedent + courant;
    precedent   = courant;
    courant     = suivant;
    rang++;
  }
  console.log("Premier terme > " + seuil + " : valeur = " + courant + ", rang = " + rang);
}

fibo2(100);


// Exercice 7 : 
function raca1(A) {
  var u = A / 2;
  while (Math.abs(u * u - A) >= 1e-6) {
    u = 0.5 * (u + A / u);
  }
  console.log("Pour un nombre A entre 1 et 100 : " + A);
  console.log("Valeur approchée de la racine carrée = " + u);
}

raca1(19.23);