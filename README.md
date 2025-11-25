# FIFI MODULATION

Environnement de développement standalone pour les composants FIFI Page Builder.

## 🎯 Objectif

Développer et tester chaque composant de manière isolée avant de l'intégrer au builder WordPress principal.

## 🚀 Démarrage

```bash
npm install
npm run dev
```

Le serveur démarre sur **http://localhost:5173**

## 📁 Structure

```
MODULATION/
├── src/
│   ├── components/         # Composants en développement
│   │   ├── ColorPicker/
│   │   ├── RangeSlider/
│   │   ├── UnitInput/
│   │   └── ...
│   ├── playground/         # Tests et exemples
│   └── App.tsx            # Application principale (playground)
├── package.json
└── README.md
```

## 🔄 Workflow de Développement

1. **Développer** le composant dans `src/components/NomComposant/`
2. **Tester** dans le playground (App.tsx)
3. **Valider** toutes les fonctionnalités
4. **Copier** dans `../admin/src/components/`
5. **Intégrer** au builder WordPress
6. **Build & Test** dans WordPress

## 📋 Composants à Développer

### Phase 1: Composants de Base
- [ ] ColorPicker - Sélecteur de couleurs avec presets
- [ ] RangeSlider - Slider pour valeurs numériques
- [ ] UnitInput - Input avec unités (px, %, rem, vh, vw)
- [ ] IconPicker - Sélecteur d'icônes
- [ ] ImageUploader - Upload d'images avec preview

### Phase 2: Panneaux de Configuration
- [ ] LayoutPanel - Display, flexbox, grid
- [ ] SpacingPanel - Padding, margin
- [ ] TypographyPanel - Font, size, weight
- [ ] BorderPanel - Border, radius, shadow
- [ ] BackgroundPanel - Colors, gradients, images

## 🛠️ Stack Technique

- **React 18** + TypeScript
- **Vite** (Hot Module Replacement)
- **Tailwind CSS** (même config que le builder)
- **Zustand** (state management)
- **@dnd-kit/core** (drag and drop)
- **lucide-react** (icônes)

## 📝 Notes

- Les couleurs et le thème sont identiques au builder principal
- Tous les composants développés ici sont réutilisables
- Le HMR permet des itérations ultra-rapides
