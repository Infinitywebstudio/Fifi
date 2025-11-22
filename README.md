# Fifi Page Builder

Un page builder moderne pour WordPress construit avec React et TypeScript.

## 📋 Table des matières

- [Fonctionnalités](#fonctionnalités)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Développement](#développement)
- [Structure du projet](#structure-du-projet)
- [Utilisation](#utilisation)
- [Composants disponibles](#composants-disponibles)
- [API](#api)

## ✨ Fonctionnalités

- 🎨 Interface glisser-déposer intuitive
- ⚛️ Construit avec React 18 et TypeScript
- 🔄 Système d'historique (Annuler/Refaire)
- 💾 Sauvegarde automatique via API REST WordPress
- 📱 Composants responsives
- 🎯 9 types de composants prédéfinis
- 🎨 Panneau de propriétés pour personnaliser chaque composant
- 🚀 Performance optimisée avec Zustand pour la gestion d'état

## 📦 Prérequis

- WordPress 5.0 ou supérieur
- PHP 7.4 ou supérieur
- Node.js 16 ou supérieur
- npm ou yarn

## 🚀 Installation

1. Clonez le dépôt dans votre dossier de plugins WordPress :

```bash
cd wp-content/plugins/
git clone https://github.com/Infinitywebstudio/Fifi.git fifi-page-builder
cd fifi-page-builder
```

2. Installez les dépendances :

```bash
npm install
```

3. Compilez les assets :

```bash
npm run build
```

4. Activez le plugin dans l'administration WordPress :
   - Allez dans **Extensions > Extensions installées**
   - Trouvez "Fifi Page Builder"
   - Cliquez sur **Activer**

## 💻 Développement

### Mode développement avec watch

```bash
npm run dev
```

Cette commande lance webpack en mode watch, qui recompilera automatiquement vos fichiers à chaque modification.

### Build de production

```bash
npm run build
```

### Vérification des types TypeScript

```bash
npm run type-check
```

## 📁 Structure du projet

```
fifi-page-builder/
├── build/                      # Fichiers compilés (générés)
├── includes/                   # Classes PHP
│   ├── class-fifi-assets.php
│   ├── class-fifi-post-type.php
│   └── class-fifi-rest-api.php
├── src/                        # Code source React/TypeScript
│   ├── components/
│   │   ├── builder/           # Composants du builder
│   │   │   ├── Builder.tsx
│   │   │   ├── Canvas.tsx
│   │   │   ├── ComponentItem.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── PropertiesPanel.tsx
│   │   │   └── Sidebar.tsx
│   │   └── rendered/          # Composants rendus
│   │       ├── ButtonComponent.tsx
│   │       ├── ComponentRenderer.tsx
│   │       ├── ContainerComponent.tsx
│   │       ├── ColumnsComponent.tsx
│   │       ├── DividerComponent.tsx
│   │       ├── HeadingComponent.tsx
│   │       ├── HeroComponent.tsx
│   │       ├── ImageComponent.tsx
│   │       ├── SpacerComponent.tsx
│   │       └── TextComponent.tsx
│   ├── frontend/              # Code frontend
│   │   └── index.tsx
│   ├── hooks/                 # Hooks React personnalisés
│   ├── store/                 # Gestion d'état Zustand
│   │   └── builderStore.ts
│   ├── styles/                # Fichiers CSS
│   │   ├── frontend.css
│   │   └── index.css
│   ├── types/                 # Types TypeScript
│   │   └── index.ts
│   ├── utils/                 # Utilitaires
│   │   ├── api.ts
│   │   └── componentDefinitions.ts
│   └── index.tsx              # Point d'entrée
├── templates/                 # Templates PHP
│   ├── builder-template.php
│   └── single-fifi_page.php
├── fifi-page-builder.php      # Fichier principal du plugin
├── package.json
├── tsconfig.json
└── webpack.config.js
```

## 🎯 Utilisation

### Créer une nouvelle page

1. Dans l'administration WordPress, allez dans **Fifi Builder > Add New**
2. Donnez un titre à votre page
3. L'interface du page builder s'ouvrira automatiquement

### Ajouter des composants

1. Cliquez sur l'onglet **Composants** dans la barre latérale droite
2. Les composants sont organisés par catégories :
   - **Layout** : Container, Columns, Hero, Spacer, Divider
   - **Content** : Heading, Text
   - **Media** : Image
   - **Interactive** : Button
3. Cliquez sur un composant pour l'ajouter au canvas

### Modifier un composant

1. Cliquez sur un composant dans le canvas pour le sélectionner
2. L'onglet **Propriétés** s'ouvre automatiquement
3. Modifiez les propriétés (texte, couleurs, tailles, etc.)
4. Les changements sont appliqués en temps réel

### Réorganiser les composants

1. Sélectionnez un composant
2. Utilisez l'icône de déplacement (⋮⋮) pour glisser-déposer
3. Le composant peut être déplacé avant, après ou à l'intérieur d'autres composants

### Sauvegarder

- Cliquez sur le bouton **💾 Sauvegarder** dans l'en-tête
- Ou utilisez le raccourci clavier **Ctrl+S** (ou **Cmd+S** sur Mac)

### Annuler/Refaire

- **Annuler** : Ctrl+Z (ou Cmd+Z)
- **Refaire** : Ctrl+Y ou Ctrl+Shift+Z (ou Cmd+Y / Cmd+Shift+Z)

## 🧩 Composants disponibles

### Layout

- **Container** : Conteneur avec largeur maximale et centrage
- **Columns** : Disposition en colonnes (2, 3, 4 colonnes)
- **Hero Section** : Section hero avec titre, sous-titre et bouton
- **Spacer** : Espacement vertical
- **Divider** : Ligne de séparation horizontale

### Content

- **Heading** : Titres (H1-H6)
- **Text** : Paragraphes de texte

### Media

- **Image** : Images avec contrôle de taille et d'ajustement

### Interactive

- **Button** : Boutons cliquables avec liens

## 🔌 API

### Endpoints REST

#### Obtenir le contenu d'une page

```
GET /wp-json/fifi/v1/pages/{id}/content
```

#### Sauvegarder le contenu d'une page

```
POST /wp-json/fifi/v1/pages/{id}/content
Content-Type: application/json

{
  "content": {
    "components": [...]
  }
}
```

#### Obtenir les templates

```
GET /wp-json/fifi/v1/templates
```

### Store Zustand

Le state global est géré par Zustand et expose les actions suivantes :

```typescript
// Composants
setComponents(components: Component[])
addComponent(component: Component, parentId?: string)
updateComponent(id: string, props: Partial<Component>)
deleteComponent(id: string)

// Sélection
selectComponent(id: string | null)

// Drag & Drop
moveComponent(draggedId: string, targetId: string, position: 'before' | 'after' | 'inside')
setIsDragging(isDragging: boolean)

// Historique
undo()
redo()
canUndo()
canRedo()

// Sauvegarde
setSaving(isSaving: boolean)
```

## 🛠️ Technologies utilisées

- **React 18** : Bibliothèque UI
- **TypeScript** : Typage statique
- **Zustand** : Gestion d'état
- **@dnd-kit** : Drag and drop
- **Webpack 5** : Bundler
- **WordPress REST API** : Communication backend

## 📝 Personnalisation

### Ajouter un nouveau composant

1. Créez le composant rendu dans `src/components/rendered/`
2. Ajoutez la définition dans `src/utils/componentDefinitions.ts`
3. Ajoutez le rendu dans `ComponentRenderer.tsx`

Exemple :

```typescript
// componentDefinitions.ts
{
  type: 'my-component',
  label: 'My Component',
  icon: '🎨',
  category: 'content',
  defaultProps: {
    text: 'Default text'
  }
}

// MyComponent.tsx
export const MyComponent: React.FC<MyComponentProps> = ({ text }) => {
  return <div>{text}</div>;
};

// ComponentRenderer.tsx
case 'my-component':
  return <MyComponent {...componentProps} />;
```

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

GPL-2.0-or-later

## 👨‍💻 Auteur

Infinity Web Studio

## 🐛 Bugs et suggestions

Veuillez ouvrir une issue sur GitHub pour signaler des bugs ou proposer des améliorations.
