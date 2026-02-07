// Récupération des éléments
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionContainer = document.getElementById('questionContainer');
const successContainer = document.getElementById('successContainer');

// Variables pour suivre l'état
let noClickCount = 0;
const yesGrowthFactor = 1.15; // Le bouton "Oui" grossit de 15% à chaque fois
let currentYesScale = 1;

// Position initiale du bouton "Non"
let noBtnPosition = { x: 0, y: 0 };

// Fonction pour vérifier si deux rectangles se chevauchent
function isOverlapping(rect1, rect2) {
    return !(rect1.right < rect2.left || 
             rect1.left > rect2.right || 
             rect1.bottom < rect2.top || 
             rect1.top > rect2.bottom);
}

// Fonction pour obtenir une position aléatoire dans le conteneur
function getRandomPosition() {
    const container = document.querySelector('.buttons-container');
    const containerRect = container.getBoundingClientRect();
    const noBtnRect = noBtn.getBoundingClientRect();
    const yesBtnRect = yesBtn.getBoundingClientRect();
    
    // Position de base du bouton "Non" (sans transform)
    const noBtnBaseRect = {
        left: noBtnRect.left - (noBtnPosition.x || 0),
        right: noBtnRect.right - (noBtnPosition.x || 0),
        top: noBtnRect.top - (noBtnPosition.y || 0),
        bottom: noBtnRect.bottom - (noBtnPosition.y || 0),
        width: noBtnRect.width,
        height: noBtnRect.height
    };
    
    let attempts = 0;
    let maxAttempts = 50;
    let newX, newY;
    
    // Essayer de trouver une position qui ne chevauche pas le bouton "Oui"
    do {
        // Générer des positions aléatoires dans un rayon raisonnable
        const maxDistance = 150;
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * maxDistance + 50;
        
        newX = Math.cos(angle) * distance;
        newY = Math.sin(angle) * distance;
        
        // Créer un rectangle virtuel pour la nouvelle position du bouton "Non"
        const virtualNoBtnRect = {
            left: noBtnBaseRect.left + newX,
            right: noBtnBaseRect.right + newX,
            top: noBtnBaseRect.top + newY,
            bottom: noBtnBaseRect.bottom + newY
        };
        
        // Ajouter une marge de sécurité autour du bouton "Oui"
        const yesBtnWithMargin = {
            left: yesBtnRect.left - 30,
            right: yesBtnRect.right + 30,
            top: yesBtnRect.top - 30,
            bottom: yesBtnRect.bottom + 30
        };
        
        // Si pas de chevauchement, on a trouvé une bonne position
        if (!isOverlapping(virtualNoBtnRect, yesBtnWithMargin)) {
            break;
        }
        
        attempts++;
    } while (attempts < maxAttempts);
    
    return { x: newX, y: newY };
}

// Fonction pour déplacer le bouton "Non"
function moveNoButton() {
    const newPosition = getRandomPosition();
    noBtnPosition = newPosition;
    
    noBtn.style.transform = `translate(${newPosition.x}px, ${newPosition.y}px)`;
}

// Fonction pour agrandir le bouton "Oui"
function growYesButton() {
    currentYesScale *= yesGrowthFactor;
    yesBtn.style.transform = `scale(${currentYesScale})`;
}

// Fonction pour changer le texte du bouton "Non"
function changeNoButtonText() {
    const noTexts = [
        'Non 😢',
        'Vraiment ? 🥺',
        'Tu es sûr(e) ? 💔',
        'Allez... 🙏',
        'S\'il te plaît 💕',
        'Juste un oui ? 🥹',
        'Réfléchis bien... 💭',
        'Le bouton Oui est là ! 👉',
        'Tu vas dire oui ! 😊'
    ];
    
    if (noClickCount <= noTexts.length) {
        noBtn.textContent = noTexts[Math.min(noClickCount - 1, noTexts.length - 1)];
    }
}

// Événement au survol du bouton "Non" (pour desktop)
noBtn.addEventListener('mouseenter', () => {
    noClickCount++;
    moveNoButton();
    growYesButton();
    changeNoButtonText();
});

// Événement au clic du bouton "Non" (au cas où on arrive à cliquer dessus)
noBtn.addEventListener('click', () => {
    noClickCount++;
    moveNoButton();
    growYesButton();
});

// Événement au clic du bouton "Oui"
yesBtn.addEventListener('click', () => {
    // Masquer le conteneur de question
    questionContainer.classList.add('hidden');
    
    // Afficher le message de succès
    successContainer.classList.remove('hidden');
    
    // Ajouter des confettis de cœurs
    createHeartConfetti();
});

// Fonction pour créer des confettis de cœurs
function createHeartConfetti() {
    const confettiCount = 30;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '-50px';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.zIndex = '1000';
            heart.style.pointerEvents = 'none';
            heart.style.animation = `fall ${Math.random() * 3 + 3}s linear`;
            
            document.body.appendChild(heart);
            
            // Supprimer le cœur après l'animation
            setTimeout(() => {
                heart.remove();
            }, 6000);
        }, i * 100);
    }
}

// Animation CSS pour la chute des confettis (ajoutée dynamiquement)
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            top: 100vh;
            transform: rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Support tactile pour mobile
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    noClickCount++;
    moveNoButton();
    growYesButton();
    changeNoButtonText();
}, { passive: false });
