var canvas = document.getElementById('canvas'); // cibler le canvas
var ctx = canvas.getContext('2d');    // contexte 2D
canvas.width = window.innerWidth;     // pleine largeur
canvas.height = window.innerHeight;   // pleine hauteur

var x = 0;     
var y = 0;     
var tour = 0;   

ctx.translate(innerWidth / 2, innerHeight / 2);  // centrage du canvas


function drawShape(sides, radius) {
    ctx.beginPath();
    
    for (let i = 0; i < sides; i++) {
        let angle = (i * 2 * Math.PI) / sides;
        let newX = x + radius * Math.cos(angle);
        let newY = y + radius * Math.sin(angle);
        if (i === 0) {
            ctx.moveTo(newX, newY);
        } else {
            ctx.lineTo(newX, newY);
        }
    }
    
    ctx.closePath();
    ctx.stroke();
}


// Ajouter l'audio
var audio = new Audio('Hope.mp3'); 
audio.loop = true; // Répéter la musique en boucle

// Démarrer la musique lors d'une interaction utilisateur
document.addEventListener('click', function () {
    if (audio.paused) {
        audio.play();
    }
});


function dessin() {         
    requestAnimationFrame(dessin);   // animation continue

    ctx.strokeStyle = `hsl(${(tour / 10) % 360}, 100%, 50%)`; // Changement de couleur progressif

    let shapeType = Math.floor(tour / 720) % 3; // Change de forme toutes les 720 unités
    ctx.beginPath();        

    if (shapeType === 0) {
        // Dessine un cercle
        ctx.arc(x, y, 100, 0, 2 * Math.PI);
    } else if (shapeType === 1) {
        // Dessine une étoile à 5 branches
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
    } else {
        // Dessine un polygone avec un nombre de côtés variable (entre 3 et 8)
        let sides = 3 + ((tour / 360) % 6); 
        drawShape(sides, 100);
    }

    ctx.stroke();
    
    ctx.rotate(30 * Math.PI / 180);   
    tour += 30;

    if (tour > 7200) {  
        return;        
    }

    if (tour % 360 === 0) {  
        x += 10;        
        y += 10;        
    }       
}

dessin();  // démarrage de l'animation
