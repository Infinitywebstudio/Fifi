import { useState } from 'react'
import BoxModelInput from './components/BoxModelInput'
import UnitInput from './components/UnitInput'

function App() {
  const [activeComponent, setActiveComponent] = useState<string>('welcome')

  // Test state for BoxModelInput
  const [marginValues, setMarginValues] = useState<{
    top: number | '';
    right: number | '';
    bottom: number | '';
    left: number | '';
  }>({
    top: '',
    right: '',
    bottom: '',
    left: '',
  })

  const [paddingValues, setPaddingValues] = useState<{
    top: number | '';
    right: number | '';
    bottom: number | '';
    left: number | '';
  }>({
    top: 10,
    right: 15,
    bottom: 10,
    left: 15,
  })

  const [borderWidthValues, setBorderWidthValues] = useState<{
    top: number | '';
    right: number | '';
    bottom: number | '';
    left: number | '';
  }>({
    top: 2,
    right: 2,
    bottom: 2,
    left: 2,
  })

  const [borderRadiusValues, setBorderRadiusValues] = useState<{
    top: number | '';
    right: number | '';
    bottom: number | '';
    left: number | '';
  }>({
    top: '',
    right: '',
    bottom: '',
    left: '',
  })

  // Test state for UnitInput
  const [widthValue, setWidthValue] = useState<number | ''>(100)
  const [widthUnit, setWidthUnit] = useState<string>('px')
  const [heightValue, setHeightValue] = useState<number | ''>(50)
  const [heightUnit, setHeightUnit] = useState<string>('%')

  const handleMarginChange = (side: 'top' | 'right' | 'bottom' | 'left', value: number | '') => {
    setMarginValues((prev) => ({ ...prev, [side]: value }))
  }

  const handlePaddingChange = (side: 'top' | 'right' | 'bottom' | 'left', value: number | '') => {
    setPaddingValues((prev) => ({ ...prev, [side]: value }))
  }

  const handleBorderWidthChange = (side: 'top' | 'right' | 'bottom' | 'left', value: number | '') => {
    setBorderWidthValues((prev) => ({ ...prev, [side]: value }))
  }

  const handleBorderRadiusChange = (side: 'top' | 'right' | 'bottom' | 'left', value: number | '') => {
    setBorderRadiusValues((prev) => ({ ...prev, [side]: value }))
  }

  // Fonction pour optimiser l'affichage CSS
  const formatCSSValue = (
    property: string,
    top: number | '',
    right: number | '',
    bottom: number | '',
    left: number | '',
    unit: string = 'px'
  ) => {
    // Compter les valeurs définies (non vides)
    const values = [top, right, bottom, left]
    const definedValues = values.filter((v) => v !== '')

    // Si aucune valeur définie
    if (definedValues.length === 0) {
      return ''
    }

    // Si une seule valeur définie
    if (definedValues.length === 1) {
      if (top !== '') return `${property}-top: ${top}${unit};`
      if (right !== '') return `${property}-right: ${right}${unit};`
      if (bottom !== '') return `${property}-bottom: ${bottom}${unit};`
      if (left !== '') return `${property}-left: ${left}${unit};`
    }

    // Remplacer les valeurs vides par 0 pour le calcul
    const t = top === '' ? 0 : top
    const r = right === '' ? 0 : right
    const b = bottom === '' ? 0 : bottom
    const l = left === '' ? 0 : left

    // Cas: Toutes les valeurs sont identiques
    if (t === r && r === b && b === l) {
      return `${property}: ${t}${unit};`
    }

    // Cas: Top/Bottom identiques ET Left/Right identiques
    if (t === b && l === r) {
      return `${property}: ${t}${unit} ${r}${unit};`
    }

    // Cas: Left et Right identiques
    if (l === r) {
      return `${property}: ${t}${unit} ${r}${unit} ${b}${unit};`
    }

    // Cas: Toutes différentes
    return `${property}: ${t}${unit} ${r}${unit} ${b}${unit} ${l}${unit};`
  }

  // Fonction spéciale pour border-radius (top=TL, right=TR, bottom=BR, left=BL)
  const formatBorderRadiusValue = (
    topLeft: number | '',
    topRight: number | '',
    bottomRight: number | '',
    bottomLeft: number | '',
    unit: string = 'px'
  ) => {
    const values = [topLeft, topRight, bottomRight, bottomLeft]
    const definedValues = values.filter((v) => v !== '')

    if (definedValues.length === 0) {
      return ''
    }

    // Si une seule valeur définie
    if (definedValues.length === 1) {
      if (topLeft !== '') return `border-top-left-radius: ${topLeft}${unit};`
      if (topRight !== '') return `border-top-right-radius: ${topRight}${unit};`
      if (bottomRight !== '') return `border-bottom-right-radius: ${bottomRight}${unit};`
      if (bottomLeft !== '') return `border-bottom-left-radius: ${bottomLeft}${unit};`
    }

    const tl = topLeft === '' ? 0 : topLeft
    const tr = topRight === '' ? 0 : topRight
    const br = bottomRight === '' ? 0 : bottomRight
    const bl = bottomLeft === '' ? 0 : bottomLeft

    // Cas 1: Toutes identiques
    if (tl === tr && tr === br && br === bl) {
      return `border-radius: ${tl}${unit};`
    }

    // Cas 2: TL=BR et TR=BL (2 valeurs)
    if (tl === br && tr === bl) {
      return `border-radius: ${tl}${unit} ${tr}${unit};`
    }

    // Cas 3: TR=BL (3 valeurs)
    if (tr === bl) {
      return `border-radius: ${tl}${unit} ${tr}${unit} ${br}${unit};`
    }

    // Cas 4: Toutes différentes (4 valeurs: TL TR BR BL)
    return `border-radius: ${tl}${unit} ${tr}${unit} ${br}${unit} ${bl}${unit};`
  }

  const components = [
    { id: 'welcome', name: 'Bienvenue' },
    { id: 'boxmodelinput', name: 'Box Model Input' },
    { id: 'colorpicker', name: 'Color Picker' },
    { id: 'rangeslider', name: 'Range Slider' },
    { id: 'unitinput', name: 'Unit Input' },
  ]

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Header */}
      <header className="bg-bg-secondary border-b border-border p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-accent-blue">
            FIFI MODULATION
          </h1>
          <span className="text-sm text-text-secondary">
            Environnement de développement des composants
          </span>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar Navigation */}
        <aside className="w-64 bg-bg-secondary border-r border-border min-h-[calc(100vh-73px)] p-4">
          <h2 className="text-xs font-bold text-text-muted uppercase mb-4">
            Composants
          </h2>
          <nav className="space-y-1">
            {components.map((component) => (
              <button
                key={component.id}
                type="button"
                onClick={() => setActiveComponent(component.id)}
                className={`w-full text-left px-4 py-2 rounded-md text-sm transition-all ${
                  activeComponent === component.id
                    ? 'bg-accent-blue text-white'
                    : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                }`}
              >
                {component.name}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {activeComponent === 'welcome' && (
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold mb-4">
                Bienvenue dans FIFI MODULATION
              </h2>
              <p className="text-text-secondary mb-6">
                Cet environnement permet de développer et tester chaque composant
                de manière isolée avant de l'intégrer au builder principal.
              </p>

              <div className="bg-bg-secondary border border-border rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold mb-3">
                  📋 Méthodologie
                </h3>
                <ol className="space-y-2 text-text-secondary">
                  <li>1. Développer le composant ici (MODULATION)</li>
                  <li>2. Tester et valider toutes les fonctionnalités</li>
                  <li>3. Copier dans admin/src/components/</li>
                  <li>4. Intégrer au builder WordPress</li>
                </ol>
              </div>

              <div className="bg-bg-tertiary border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3">
                  🚀 Démarrage rapide
                </h3>
                <code className="text-accent-blue text-sm">
                  npm run dev
                </code>
                <p className="text-text-secondary mt-2 text-sm">
                  Le serveur démarre sur http://localhost:5173
                </p>
              </div>
            </div>
          )}

          {activeComponent === 'boxmodelinput' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Box Model Input</h2>
              <p className="text-text-secondary mb-6">
                Composant de saisie visuelle pour padding, margin, border-width et border-radius avec représentation box model CSS.
              </p>

              {/* Margin Example */}
              <div className="bg-bg-secondary border border-border rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Margin</h3>
                <div className="max-w-md">
                  <BoxModelInput
                    top={marginValues.top}
                    right={marginValues.right}
                    bottom={marginValues.bottom}
                    left={marginValues.left}
                    onChange={handleMarginChange}
                  />
                </div>
                <div className="mt-4 p-4 bg-bg-tertiary rounded-lg">
                  <p className="text-xs text-text-muted mb-2">Valeurs actuelles:</p>
                  <code className="text-xs text-accent-blue">
                    {formatCSSValue('margin', marginValues.top, marginValues.right, marginValues.bottom, marginValues.left)}
                  </code>
                </div>
              </div>

              {/* Padding Example */}
              <div className="bg-bg-secondary border border-border rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Padding</h3>
                <div className="max-w-md">
                  <BoxModelInput
                    top={paddingValues.top}
                    right={paddingValues.right}
                    bottom={paddingValues.bottom}
                    left={paddingValues.left}
                    onChange={handlePaddingChange}
                  />
                </div>
                <div className="mt-4 p-4 bg-bg-tertiary rounded-lg">
                  <p className="text-xs text-text-muted mb-2">Valeurs actuelles:</p>
                  <code className="text-xs text-accent-blue">
                    {formatCSSValue('padding', paddingValues.top, paddingValues.right, paddingValues.bottom, paddingValues.left)}
                  </code>
                </div>
              </div>

              {/* Border Width Example */}
              <div className="bg-bg-secondary border border-border rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Border Width</h3>
                <div className="max-w-md">
                  <BoxModelInput
                    top={borderWidthValues.top}
                    right={borderWidthValues.right}
                    bottom={borderWidthValues.bottom}
                    left={borderWidthValues.left}
                    onChange={handleBorderWidthChange}
                  />
                </div>
                <div className="mt-4 p-4 bg-bg-tertiary rounded-lg">
                  <p className="text-xs text-text-muted mb-2">Valeurs actuelles:</p>
                  <code className="text-xs text-accent-blue">
                    {formatCSSValue('border-width', borderWidthValues.top, borderWidthValues.right, borderWidthValues.bottom, borderWidthValues.left)}
                  </code>
                </div>
              </div>

              {/* Border Radius Example */}
              <div className="bg-bg-secondary border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Border Radius</h3>
                <p className="text-xs text-text-muted mb-3">T = Top-Left, R = Top-Right, B = Bottom-Right, L = Bottom-Left</p>
                <div className="max-w-md">
                  <BoxModelInput
                    top={borderRadiusValues.top}
                    right={borderRadiusValues.right}
                    bottom={borderRadiusValues.bottom}
                    left={borderRadiusValues.left}
                    onChange={handleBorderRadiusChange}
                  />
                </div>
                <div className="mt-4 p-4 bg-bg-tertiary rounded-lg">
                  <p className="text-xs text-text-muted mb-2">Valeurs actuelles:</p>
                  <code className="text-xs text-accent-blue">
                    {formatBorderRadiusValue(borderRadiusValues.top, borderRadiusValues.right, borderRadiusValues.bottom, borderRadiusValues.left)}
                  </code>
                </div>
              </div>
            </div>
          )}

          {activeComponent === 'colorpicker' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Color Picker</h2>
              <p className="text-text-secondary mb-6">
                Composant en cours de développement...
              </p>
            </div>
          )}

          {activeComponent === 'rangeslider' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Range Slider</h2>
              <p className="text-text-secondary mb-6">
                Composant en cours de développement...
              </p>
            </div>
          )}

          {activeComponent === 'unitinput' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Unit Input</h2>
              <p className="text-text-secondary mb-6">
                Composant de saisie avec label et sélection d'unité (px, %, rem, em, etc.).
              </p>

              {/* Width Example with slider */}
              <div className="bg-bg-secondary border border-border rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Width (avec slider)</h3>
                <UnitInput
                  label="Width"
                  value={widthValue}
                  unit={widthUnit}
                  onChange={setWidthValue}
                  onUnitChange={setWidthUnit}
                  showSlider={true}
                  min={0}
                  max={500}
                />
                <div className="mt-4 p-4 bg-bg-tertiary rounded-lg">
                  <p className="text-xs text-text-muted mb-2">Valeur actuelle:</p>
                  <code className="text-xs text-accent-blue">
                    {widthValue !== '' ? `width: ${widthValue}${widthUnit};` : ''}
                  </code>
                </div>
              </div>

              {/* Height Example */}
              <div className="bg-bg-secondary border border-border rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Height (avec slider et min/max)</h3>
                <UnitInput
                  label="Height"
                  value={heightValue}
                  unit={heightUnit}
                  onChange={setHeightValue}
                  onUnitChange={setHeightUnit}
                  units={['px', '%', 'vh', 'vw']}
                  showSlider={true}
                  min={10}
                  max={200}
                  step={5}
                />
                <div className="mt-4 p-4 bg-bg-tertiary rounded-lg">
                  <p className="text-xs text-text-muted mb-2">Valeur actuelle:</p>
                  <code className="text-xs text-accent-blue">
                    {heightValue !== '' ? `height: ${heightValue}${heightUnit};` : ''}
                  </code>
                </div>
              </div>

              {/* Sans label */}
              <div className="bg-bg-secondary border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Sans label</h3>
                <UnitInput
                  value={widthValue}
                  unit={widthUnit}
                  onChange={setWidthValue}
                  onUnitChange={setWidthUnit}
                />
                <div className="mt-4 p-4 bg-bg-tertiary rounded-lg">
                  <p className="text-xs text-text-muted mb-2">Valeur actuelle:</p>
                  <code className="text-xs text-accent-blue">
                    {widthValue !== '' ? `${widthValue}${widthUnit}` : ''}
                  </code>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
