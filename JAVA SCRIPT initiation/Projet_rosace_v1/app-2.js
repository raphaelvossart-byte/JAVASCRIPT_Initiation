var canvas = document.getElementById('canvas'); // pour cibler le canvas
var ctx = canvas.getContext('2d');    // le conexte en 2d
canvas.width = window.innerWidth;     // toute la hauteur et toute la largeur 
canvas.height = window.innerHeight;   // toute la hauteur et toutre la largeur 

var x = 0;     // Crée une variable x et lui attribuer la valeur de 0
var y = 0;     // Crée une variable y et lui attribuer la valeur de 0
var tour = 0;   // Crée une variable tour et lui attribuer la valeur de 0

ctx.translate(innerWidth/2, innerHeight/2);  // se placer au centre du canvas

function dessin() {         // création d'une fonction dessin 
    
    requestAnimationFrame(dessin);   // relancer l'animation

    ctx.beginPath();        // dessin un cercle
    ctx.strokeStyle = '#EE82EE';   // couleur violet en contour
    for (let i = 0; i < 5; i++) {
        ctx.lineTo(
            x + 100 * Math.cos((18 + i * 72) * Math.PI / 180),
            y - 100 * Math.sin((18 + i * 72) * Math.PI / 180)
        );
        ctx.lineTo(
            x + 50 * Math.cos((54 + i * 72) * Math.PI / 180),
            y - 50 * Math.sin((54 + i * 72) * Math.PI / 180)
        );
    }
    ctx.closePath();
    ctx.stroke();
    
    ctx.rotate(30*Math.PI /180);   // rotation de 30° 30*Math.PI /180 pour transformer les deg en rad
    tour = tour +30;

    if(tour > 7200){   // si la variable tour est supérieure à 7200
        return;        // sortir de la fonction à ce point précis
    }

    if(tour % 360 === 0){   // si tour modulo de 360 (reste d'une division)
                            // si ce modulo est égal à 0, cela signifie que tour est un multiple de de 360
            x += 10;        // on rajoute 10 au point de depart x
            y += 10;        // on rajoute 10 au point de depart y
    }       

}

dessin();  // appel de la fonction