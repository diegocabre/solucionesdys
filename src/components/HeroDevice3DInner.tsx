"use client";

import { Canvas } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useRef, useEffect } from "react";
import * as THREE from "three";

export function HeroDevice3DInner() {
  const phoneRef = useRef<THREE.Mesh>(null);

  // Auto-rotación suave + pausa al hover
  useEffect(() => {
    if (!phoneRef.current) return;
    let frame: number;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      phoneRef.current!.rotation.y += 0.0015;
      phoneRef.current!.rotation.x = Math.sin(Date.now() * 0.0003) * 0.05;
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 3.2], fov: 22 }}
      gl={{ preserveDrawingBuffer: true, antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", maxWidth: 320, maxHeight: 680 }}
      className="max-w-xs mx-auto hidden lg:block"
    >
      <color attach="background" args={[0, 0, 0]} />

      {/* Luces sutiles para el material del teléfono */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[1.5, 2, 2.5]} intensity={0.8} />
      <directionalLight position={[-1, -1, -2]} intensity={0.3} />

      {/* Marco del teléfono (cuerpo) */}
      <mesh ref={phoneRef} rotation={[-0.05, 0.15, 0]}>
        {/* Cuerpo */}
        <boxGeometry args={[0.58, 1.15, 0.07]} />
        <meshStandardMaterial
          color="#111111"
          roughness={0.25}
          metalness={0.15}
        />

        {/* Pantalla (cara frontal ligeramente adelantada) */}
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[0.5, 1.02]} />
          <meshBasicMaterial color="#0a0a0a" />
        </mesh>

        {/* Iframe real de la demo incrustado en la pantalla */}
        <Html
          transform
          position={[0, 0, 0.04]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={0.56}
          style={{
            width: 300,
            height: 612,
            borderRadius: 20,
            overflow: "hidden",
            transform: "translateZ(1px)" // evita z-fighting
          }}
          fullscreen={false}
        >
          <iframe
            src="/restaurantes?embed=1"
            title="Demo Mesonero — prueba real"
            style={{
              width: "100%",
              height: "100%",
              border: 0,
              borderRadius: 20,
              background: "#000"
            }}
            sandbox="allow-scripts allow-same-origin allow-forms allow-pointer-lock"
            allow="accelerometer; gyroscope"
          />
        </Html>
      </mesh>
    </Canvas>
  );
}