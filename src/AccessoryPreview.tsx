import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLExporter } from 'three/addons/exporters/STLExporter.js';

export type AccessoryKind = 'plate' | 'brooch' | 'mask';

const accessoryNames: Record<AccessoryKind, string> = {
  plate: 'Placa geométrica',
  brooch: 'Broche circular',
  mask: 'Máscara angular',
};

function createAccessory(kind: AccessoryKind): THREE.Mesh {
  const material = new THREE.MeshStandardMaterial({
    color: '#b4674f',
    metalness: 0.34,
    roughness: 0.38,
  });

  if (kind === 'brooch') {
    const geometry = new THREE.TorusGeometry(1.05, 0.28, 24, 64);
    geometry.computeVertexNormals();
    return new THREE.Mesh(geometry, material);
  }

  if (kind === 'mask') {
    const shape = new THREE.Shape();
    shape.moveTo(-1.5, 0.55);
    shape.lineTo(-0.45, 0.28);
    shape.lineTo(0, 0.62);
    shape.lineTo(0.45, 0.28);
    shape.lineTo(1.5, 0.55);
    shape.lineTo(1.15, -0.5);
    shape.lineTo(0, -0.86);
    shape.lineTo(-1.15, -0.5);
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.06,
      bevelThickness: 0.05,
    });
    geometry.center();
    return new THREE.Mesh(geometry, material);
  }

  const shape = new THREE.Shape();
  shape.moveTo(-1.35, -0.85);
  shape.lineTo(1.35, -0.85);
  shape.lineTo(1.35, 0.85);
  shape.lineTo(-1.35, 0.85);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.12,
    bevelThickness: 0.08,
  });
  geometry.center();
  return new THREE.Mesh(geometry, material);
}

function disposeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.geometry.dispose();
      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material];
      materials.forEach((material) => material.dispose());
    }
  });
}

interface AccessoryPreviewProps {
  kind: AccessoryKind;
  onChange: (kind: AccessoryKind) => void;
}

export default function AccessoryPreview({
  kind,
  onChange,
}: AccessoryPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    let controls: OrbitControls;
    let animationFrame = 0;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f0eee8');
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(4.5, 3.8, 6);

    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    } catch (initializationError) {
      setError(
        initializationError instanceof Error
          ? `No se pudo iniciar WebGL: ${initializationError.message}`
          : 'No se pudo iniciar el visor 3D en este navegador.',
      );
      return;
    }

    setError(null);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 3;
    controls.maxDistance = 11;

    scene.add(new THREE.HemisphereLight('#fff8eb', '#8e8175', 2.1));
    const keyLight = new THREE.DirectionalLight('#ffffff', 3.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const group = new THREE.Group();
    scene.add(group);
    sceneRef.current = scene;
    groupRef.current = group;

    const resizeObserver = new ResizeObserver((entries) => {
      const bounds = entries[0]?.contentRect;
      if (!bounds || bounds.width === 0 || bounds.height === 0) return;
      camera.aspect = bounds.width / bounds.height;
      camera.updateProjectionMatrix();
      renderer.setSize(bounds.width, bounds.height, false);
    });
    resizeObserver.observe(canvas.parentElement ?? canvas);

    const renderFrame = () => {
      controls.update();
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(renderFrame);
    };
    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      controls.dispose();
      disposeObject(group);
      renderer.dispose();
      sceneRef.current = null;
      groupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    group.children.forEach(disposeObject);
    group.clear();
    group.add(createAccessory(kind));
    setError(null);
  }, [kind]);

  const downloadStl = () => {
    const scene = sceneRef.current;
    if (!scene) {
      setError('El visor 3D no está disponible para exportar.');
      return;
    }
    try {
      const exporter = new STLExporter();
      const result = exporter.parse(scene, { binary: true });
      if (!(result instanceof DataView)) {
        setError('No se pudo generar el archivo STL binario.');
        return;
      }
      const buffer = result.buffer.slice(
        result.byteOffset,
        result.byteOffset + result.byteLength,
      ) as ArrayBuffer;
      const file = new Blob([buffer], { type: 'model/stl' });
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = `shusfuss-${kind}.stl`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setError(null);
    } catch (exportError) {
      setError(
        exportError instanceof Error
          ? `No se pudo exportar el STL: ${exportError.message}`
          : 'No se pudo exportar el archivo STL.',
      );
    }
  };

  return (
    <section className="preview-card" aria-label="Vista previa 3D">
      <div className="preview-toolbar">
        <div>
          <span className="eyebrow">MUESTRA LOCAL</span>
          <h2>{accessoryNames[kind]}</h2>
        </div>
        <button className="button button-dark" onClick={downloadStl} type="button">
          Exportar STL
        </button>
      </div>
      <div className="canvas-wrap">
        <canvas
          aria-label={`Modelo 3D: ${accessoryNames[kind]}. Arrastra para girar.`}
          ref={canvasRef}
        />
        {error && <p className="canvas-error" role="alert">{error}</p>}
        <span className="canvas-hint">ARRASTRA PARA GIRAR · RUEDA PARA ZOOM</span>
      </div>
      <div className="model-picker" aria-label="Accesorios de ejemplo">
        {(Object.keys(accessoryNames) as AccessoryKind[]).map((option, index) => (
          <button
            aria-pressed={kind === option}
            className={`model-option ${kind === option ? 'selected' : ''}`}
            key={option}
            onClick={() => onChange(option)}
            type="button"
          >
            <span className="model-number">0{index + 1}</span>
            {accessoryNames[option]}
          </button>
        ))}
      </div>
    </section>
  );
}
