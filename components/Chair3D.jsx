'use client';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const MODEL = '/models/barber_chair.glb';
const TARGET = 3.6; // размер модели в сценах

function Chair({ speed }) {
  const { scene } = useGLTF(MODEL);
  const spin = useRef();

  const { object, scale, floor } = useMemo(() => {
    const clone = scene.clone(true);
    clone.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    clone.position.sub(center);
    clone.traverse((o) => {
      if (o.isMesh && o.material) {
        o.material.envMapIntensity = 1.4;
        o.castShadow = true;
      }
    });
    const s = TARGET / Math.max(size.x, size.y, size.z);
    return { object: clone, scale: s, floor: (-size.y * s) / 2 };
  }, [scene]);

  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.y += delta * speed;
  });

  return (
    <>
      <group ref={spin} rotation={[0, -0.6, 0]}>
        <group scale={scale}>
          <primitive object={object} />
        </group>
      </group>
      <ContactShadows position={[0, floor - 0.02, 0]} opacity={0.65} scale={9} blur={2.6} far={3} color="#000" />
    </>
  );
}

export default function Chair3D() {
  const [speed, setSpeed] = useState(0.22); // рад/с, один оборот примерно за 28 секунд

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setSpeed(0);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.3, 7], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
      }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 3]} intensity={2.2} color="#ffe2b0" />
      <directionalLight position={[-5, 2, -3]} intensity={1.2} color="#ff9a7a" />
      <Suspense fallback={null}>
        <Chair speed={speed} />
        {/* Свет-студия без загрузки внешних HDRI */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={4} position={[0, 5, 0]} scale={[10, 4, 1]} rotation-x={Math.PI / 2} color="#fff0d0" />
          <Lightformer form="rect" intensity={3} position={[-5, 1, 2]} scale={[6, 3, 1]} color="#c9a45c" />
          <Lightformer form="rect" intensity={2} position={[5, 2, -2]} scale={[6, 3, 1]} color="#ff8a6a" />
          <Lightformer form="ring" intensity={2} position={[0, 1, -6]} scale={5} color="#ffffff" />
        </Environment>
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 2.6} maxPolarAngle={Math.PI / 1.9} rotateSpeed={0.6} />
    </Canvas>
  );
}

useGLTF.preload(MODEL);
