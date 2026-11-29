# Shusfuss React

Migración progresiva del prototipo Shusfuss a una aplicación React actual. Este directorio es independiente del proyecto heredado; no copia `bower_components`, `node_modules`, proxies ni servicios de FIWARE.

## Estado de la migración

- React 19 + TypeScript + Vite.
- Interfaz inicial en español con navegación Inicio / Patrones / Accesorios 3D.
- Catálogo local de patrones paramétricos para cuerpos, vestidos, chaquetas, faldas, pantalones, mangas y cuellos; al cambiar medidas el SVG se actualiza en el navegador.
- Descarga del patrón como SVG.
- Visor 3D con accesorios de muestra generados localmente y exportación STL.
- Sin FIWARE, OAuth, Swift, WStore, PHP proxy, inicio de sesión ni carrito remoto.
- Las piezas 3D que antes se obtenían del almacenamiento externo y la interfaz de programación Blockly todavía no se han migrado.
- El catálogo de prendas toma como referencia secciones de *The Kintzel dress cutting system* (1896). Los trazos SVG son adaptaciones esquemáticas propias y no reproducciones exactas ni patrones validados para confección.
- Se añadieron variantes inspiradas en *Manual de Patronaje* (SENA-JICA, patronaje básico): faldas base de una y dos pinzas, sirena, envolvente, media campana, con vuelo y pliegues; pantalones clásico y jean; camisas clásica y slim-fit; blusa con almilla; chaquetas sastre y con corte de vuelo; mangas sastre, kimono, ranglán y tulipán; cuellos cascada, nerú y bebé; capota y vestidos de noche y corte francés.
- Los patrones son guías visuales: no incluyen márgenes de costura y deben verificarse con una prueba de ajuste antes de cortar tela.
- La revisión visual de las 36 vistas y su correspondencia con las páginas del manual está documentada en [`doc_ref/validacion-manual-patronaje.md`](./doc_ref/validacion-manual-patronaje.md); no constituye una validación para confección.
- Los manuales PDF de referencia no se incluyen en este repositorio.

## Requisitos

- Node.js `^22.12.0`, `^24.0.0` o `>=26.0.0`.
- npm compatible.
- Navegador moderno con WebGL para el visor 3D.

## Desarrollo

```powershell
npm install
npm run dev
```

Para validar tipos y crear la compilación de producción:

```powershell
npm test
npm run typecheck
npm run build
npm run preview
```

## Estructura

```text
shusfuss2/
├── index.html             Entrada de Vite
├── package.json           Dependencias y comandos
├── package-lock.json      Lockfile de npm
├── tsconfig.json          Configuración TypeScript
├── vite.config.ts         Vite + plugin de React
└── src/
    ├── main.tsx           Inicio de React
    ├── App.tsx            Navegación, formularios y vistas
    ├── patterns.ts        Catálogo, medidas y geometría paramétrica SVG
    ├── patterns.test.ts   Pruebas del catálogo y geometría
    ├── AccessoryPreview.tsx Visor Three.js y exportación STL
    ├── vite-env.d.ts      Tipos de módulos Vite
    └── styles.css         Estilos adaptables
```

## Dependencias

El proyecto reemplaza AngularJS, jQuery, Bootstrap, Raphael, jsPDF, JSTS, OpenJSCAD heredado, Blockly y Bower con:

- React y React DOM para la interfaz.
- TypeScript para tipado estático.
- Vite para desarrollo y compilación.
- Three.js para el visor y la exportación STL.
- SVG nativo para dibujar y descargar patrones 2D.

Las versiones se fijan en `package.json` y `package-lock.json`.
