import { lazy, Suspense, useMemo, useRef, useState } from 'react';
import type { AccessoryKind } from './AccessoryPreview';
import {
  createInitialMeasurements,
  createPatternShape,
  patternOptions,
  type PatternKind,
} from './patterns';

type View = 'overview' | 'patterns' | 'accessories';

const AccessoryPreview = lazy(() => import('./AccessoryPreview'));

const viewTitles: Record<View, string> = {
  overview: 'Diseño hecho a medida.',
  patterns: 'Tu próximo patrón.',
  accessories: 'Dale forma al detalle.',
};

function downloadSvg(svg: SVGSVGElement | null, kind: PatternKind) {
  if (!svg) return;
  const source = new XMLSerializer().serializeToString(svg);
  const file = new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${source}`], {
    type: 'image/svg+xml;charset=utf-8',
  });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = `shusfuss-${kind}-patron.svg`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function App() {
  const [view, setView] = useState<View>('overview');
  const [patternKind, setPatternKind] = useState<PatternKind>('vest');
  const [accessoryKind, setAccessoryKind] = useState<AccessoryKind>('plate');
  const [measures, setMeasures] = useState(createInitialMeasurements);
  const svgRef = useRef<SVGSVGElement>(null);
  const selectedPattern = patternOptions.find(
    (pattern) => pattern.id === patternKind,
  )!;
  const patternShape = useMemo(
    () => createPatternShape(patternKind, measures[patternKind]),
    [patternKind, measures],
  );

  const updateMeasure = (id: string, value: number) => {
    setMeasures((current) => ({
      ...current,
      [patternKind]: { ...current[patternKind], [id]: value },
    }));
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a
          aria-label="Shusfuss, inicio"
          className="wordmark"
          href="#inicio"
          onClick={(event) => {
            event.preventDefault();
            setView('overview');
          }}
        >
          shusfuss<span className="wordmark-dot">.</span>
        </a>
        <nav aria-label="Navegación principal" className="main-nav">
          {([
            ['overview', 'Inicio'],
            ['patterns', 'Patrones'],
            ['accessories', 'Accesorios 3D'],
          ] as Array<[View, string]>).map(([id, label]) => (
            <button
              aria-current={view === id ? 'page' : undefined}
              className={view === id ? 'nav-link active' : 'nav-link'}
              key={id}
              onClick={() => setView(id)}
              type="button"
            >
              {label}
            </button>
          ))}
        </nav>
        <span className="topbar-note">ESTUDIO DIGITAL · 01</span>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> PATRONES, A TU MANERA</p>
            <h1>{viewTitles[view]}</h1>
            <p className="hero-description">
              Un espacio para explorar formas, ajustar medidas y convertir tus
              ideas en piezas que puedes llevar al mundo real.
            </p>
            <div className="hero-actions">
              <button
                className="button button-dark"
                onClick={() => setView('patterns')}
                type="button"
              >
                Explorar patrones <span aria-hidden="true">↗</span>
              </button>
              <span className="edition-label">NUEVA EDICIÓN&nbsp; / &nbsp;2026</span>
            </div>
          </div>
          <div aria-hidden="true" className="hero-art">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-shape shape-main" />
            <div className="art-shape shape-small" />
            <div className="art-cross">✳</div>
            <span className="art-caption">FORM FOLLOWS<br />FEELING</span>
            <span className="art-index">S / 001</span>
          </div>
        </section>

        {view === 'overview' && (
          <section aria-label="Secciones del estudio" className="feature-grid">
            <button
              className="feature-card feature-pattern"
              onClick={() => setView('patterns')}
              type="button"
            >
              <span className="feature-index">01 / CONFECCIÓN</span>
              <span className="feature-symbol" aria-hidden="true">⌁</span>
              <span className="feature-title">Patrones 2D</span>
              <span className="feature-copy">Medidas personalizadas. Trazo inmediato.</span>
              <span className="feature-arrow" aria-hidden="true">↗</span>
            </button>
            <button
              className="feature-card feature-accessory"
              onClick={() => setView('accessories')}
              type="button"
            >
              <span className="feature-index">02 / OBJETOS</span>
              <span className="feature-symbol" aria-hidden="true">◈</span>
              <span className="feature-title">Accesorios 3D</span>
              <span className="feature-copy">Rota, explora y prepara para imprimir.</span>
              <span className="feature-arrow" aria-hidden="true">↗</span>
            </button>
            <div className="feature-note">
              <span className="eyebrow">UN ESTUDIO MÁS SIMPLE</span>
              <p>Todo el diseño ocurre en tu navegador. Sin cuenta, sin servicios externos.</p>
              <span className="note-mark">✳</span>
            </div>
          </section>
        )}

        {view === 'patterns' && (
          <section className="workbench">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ESTUDIO / 01</span>
                <h2>Patrones a medida</h2>
              </div>
              <span className="measurement-note">MEDIDAS EN CM</span>
            </div>
            <div className="pattern-layout">
              <aside className="controls-card">
                <label className="field-label" htmlFor="pattern-select">TIPO DE PRENDA</label>
                <select
                  id="pattern-select"
                  onChange={(event) => setPatternKind(event.target.value as PatternKind)}
                  value={patternKind}
                >
                  {([
                    'Cuerpos y vestidos',
                    'Faldas',
                    'Mangas',
                    'Pantalones',
                    'Cuellos y complementos',
                  ] as const).map((category) => (
                    <optgroup key={category} label={category}>
                      {patternOptions
                        .filter((option) => option.category === category)
                        .map((option) => (
                          <option key={option.id} value={option.id}>{option.title}</option>
                        ))}
                    </optgroup>
                  ))}
                </select>
                <p className="control-description">{selectedPattern.description}</p>
                <div className="measure-list">
                  {selectedPattern.measures.map((measure) => (
                    <label className="measure-field" key={measure.id}>
                      <span>{measure.label}</span>
                      <span className="measure-input-wrap">
                        {measure.options ? (
                          <select
                            aria-label={measure.label}
                            onChange={(event) => updateMeasure(measure.id, Number(event.target.value))}
                            value={measures[patternKind][measure.id]}
                          >
                            {measure.options.map((option) => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            max={measure.max}
                            min={measure.min}
                            onChange={(event) => {
                              const value = Number(event.target.value);
                              if (Number.isFinite(value)) {
                                updateMeasure(
                                  measure.id,
                                  Math.max(measure.min, Math.min(measure.max, value)),
                                );
                              }
                            }}
                            step={measure.step}
                            type="number"
                            value={measures[patternKind][measure.id]}
                          />
                        )}
                        <span>{measure.id === 'goreCount' ? 'uds.' : 'cm'}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <button
                  className="button button-dark button-wide"
                  onClick={() => downloadSvg(svgRef.current, patternKind)}
                  type="button"
                >
                  Descargar patrón SVG <span aria-hidden="true">↓</span>
                </button>
                <p className="fine-print">
                  Guía visual orientativa, no validada para confección. Comprueba las medidas,
                  añade márgenes de costura y realiza una prueba en tela antes de cortar.
                </p>
              </aside>
              <div className="pattern-preview">
                <div className="preview-toolbar">
                  <div>
                    <span className="eyebrow">VISTA PREVIA / TRAZO ADAPTABLE</span>
                    <h2>{selectedPattern.title}</h2>
                  </div>
                  <span className="preview-status"><span className="status-dot" /> ACTUALIZADO</span>
                </div>
                <div className="pattern-canvas">
                  <svg
                    aria-label={`Patrón de ${selectedPattern.title}`}
                    className="pattern-svg"
                    height={patternShape.height}
                    ref={svgRef}
                    role="img"
                    viewBox={`0 0 ${patternShape.width} ${patternShape.height}`}
                    width={patternShape.width}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      fill="#fbfaf7"
                      height={patternShape.height}
                      width={patternShape.width}
                    />
                    <defs>
                      <pattern
                        height="24"
                        id="grid"
                        patternUnits="userSpaceOnUse"
                        width="24"
                      >
                        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e9e5dc" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect fill="url(#grid)" height={patternShape.height} width={patternShape.width} />
                    {patternShape.paths.map((path, index) => (
                      <path
                        className={path.kind === 'outline' ? 'pattern-outline' : 'pattern-detail'}
                        d={path.d}
                        fill="none"
                        key={`${path.kind}-${index}`}
                        stroke={path.kind === 'outline' ? '#b9654d' : '#687b62'}
                        strokeDasharray={path.kind === 'detail' ? '6 4' : undefined}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={path.kind === 'outline' ? 2 : 1.25}
                        vectorEffect="non-scaling-stroke"
                      />
                    ))}
                    {patternShape.labels.map((label) => (
                      <text
                        className="pattern-label"
                        key={label.text}
                        textAnchor="middle"
                        x={label.x}
                        y={label.y}
                        fill="#77746e"
                        fontFamily="monospace"
                        fontSize="10"
                      >
                        {label.text}
                      </text>
                    ))}
                    <text
                      className="pattern-scale"
                      fill="#89867f"
                      fontFamily="monospace"
                      fontSize="8"
                      x="18"
                      y={patternShape.height - 18}
                    >
                      SHUSFUSS · PATRÓN DIGITAL · CM
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </section>
        )}

        {view === 'accessories' && (
          <section className="workbench">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ESTUDIO / 02</span>
                <h2>Accesorios en volumen</h2>
              </div>
              <span className="measurement-note">MODELOS DE MUESTRA LOCALES</span>
            </div>
            <Suspense fallback={<div className="preview-card preview-loading">Cargando visor 3D…</div>}>
              <AccessoryPreview kind={accessoryKind} onChange={setAccessoryKind} />
            </Suspense>
            <p className="fine-print accessory-note">
              Las piezas de esta versión son modelos de muestra generados localmente;
              aún no se han migrado los diseños que antes se cargaban desde el almacenamiento externo.
            </p>
          </section>
        )}
      </main>

      <footer className="footer">
        <a
          className="wordmark footer-mark"
          href="#inicio"
          onClick={(event) => {
            event.preventDefault();
            setView('overview');
          }}
        >
          shusfuss<span className="wordmark-dot">.</span>
        </a>
        <span>DISEÑO PARAMÉTRICO, HECHO MÁS CERCANO.</span>
        <span>© SHUSFUSS · 2026</span>
      </footer>
    </div>
  );
}

export default App;
