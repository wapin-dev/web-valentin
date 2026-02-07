# 💕 Site Saint-Valentin Interactif

Un site web React interactif et amusant pour poser la question de la Saint-Valentin avec des animations fluides et des interactions engageantes.

## ✨ Fonctionnalités

- 🎯 **Bouton "Non" qui fuit** : Le bouton se déplace automatiquement quand on essaie de le survoler ou de cliquer dessus
- 📈 **Bouton "Oui" qui grandit** : Devient plus grand à chaque tentative d'interaction avec le bouton "Non"
- 💬 **Messages dynamiques** : Le texte du bouton "Non" change pour devenir de plus en plus suppliant
- 🎊 **Confettis de cœurs** : Animation de confettis quand on clique sur "Oui"
- 📱 **100% Responsive** : Fonctionne parfaitement sur mobile et desktop
- 🎨 **Animations fluides** : Utilise Framer Motion pour des animations professionnelles
- 🎭 **Détection de collision** : Empêche les boutons de se chevaucher

## 🛠️ Technologies

- **React 18** - Framework UI moderne
- **Vite** - Build tool ultra-rapide
- **Framer Motion** - Animations fluides et performantes
- **CSS3** - Styling moderne avec gradients et animations

## 🚀 Installation et Lancement

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser la version de production
npm run preview
```

## 📁 Structure du Projet

```
src/
├── components/
│   ├── HeartBackground.jsx    # Cœurs animés en arrière-plan
│   ├── QuestionScreen.jsx     # Écran avec la question
│   ├── SuccessScreen.jsx      # Écran de célébration
│   ├── YesButton.jsx          # Bouton "Oui"
│   └── NoButton.jsx           # Bouton "Non"
├── hooks/
│   ├── useNoButton.js         # Logique du bouton "Non"
│   └── useHeartConfetti.js    # Gestion des confettis
├── App.jsx                     # Composant principal
├── App.css                     # Styles globaux
└── main.jsx                    # Point d'entrée
```

## 🎨 Architecture

Le projet suit les meilleures pratiques React :

- **Séparation des composants** : Chaque élément UI est un composant réutilisable
- **Custom Hooks** : La logique métier est encapsulée dans des hooks personnalisés
- **Animations déclaratives** : Framer Motion pour des animations fluides
- **Responsive Design** : Mobile-first avec media queries

## 💡 Améliorations par rapport à la version HTML

1. **Architecture modulaire** : Code organisé en composants réutilisables
2. **Animations avancées** : Utilisation de Framer Motion pour des animations spring naturelles
3. **Meilleure gestion d'état** : React hooks pour un state management propre
4. **Performance optimisée** : Utilisation de useCallback pour éviter les re-renders inutiles
5. **Confettis améliorés** : Plus de variété et d'animations fluides
6. **Code maintenable** : Séparation claire des responsabilités

## 🎮 Comment ça marche

1. L'utilisateur voit la question "Veux-tu être ma Valentine ?"
2. Deux boutons apparaissent : "Oui ! 💕" et "Non"
3. Quand l'utilisateur essaie de cliquer sur "Non" :
   - Le bouton se déplace aléatoirement
   - Le bouton "Oui" grossit de 15%
   - Le texte du bouton "Non" change
4. Quand l'utilisateur clique sur "Oui" :
   - Animation de célébration
   - Confettis de cœurs qui tombent
   - Message de succès

## 🌟 Points forts

- ✅ Code propre et bien organisé
- ✅ TypeScript ready (peut être facilement converti)
- ✅ Animations performantes (60 FPS)
- ✅ Accessible (keyboard navigation)
- ✅ SEO friendly
- ✅ Production ready

## 📄 Licence

MIT - Libre d'utilisation et de modification

---

Fait avec ❤️ pour la Saint-Valentin 💝
