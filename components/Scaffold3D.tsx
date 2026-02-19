
import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Grid, Center, PerspectiveCamera } from '@react-three/drei';
import { CalculationResult } from '../types';
import { RefreshCw } from 'lucide-react';
import * as THREE from 'three';

interface Scaffold3DProps {
  calculation: CalculationResult;
}

const BAY_LENGTH = 3.0;
const BAY_WIDTH = 1.0;
const LIFT_HEIGHT = 2.0;

const MetalMaterial = ({ color = "#a0a0a0" }: { color?: string }) => (
  <meshStandardMaterial color={color} roughness={0.3} metalness={0.8} />
);

const WoodMaterial = () => (
  <meshStandardMaterial color="#8b5a2b" roughness={0.9} metalness={0.1} />
);

const CaptureHandler = () => {
  const { gl, scene, camera } = useThree();

  useEffect(() => {
    const handleCapture = () => {
      gl.render(scene, camera);
      const dataUrl = gl.domElement.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `DKS_Scaffold_Capture_${new Date().getTime()}.png`;
      link.href = dataUrl;
      link.click();
    };

    window.addEventListener('dks-capture-3d', handleCapture);
    return () => window.removeEventListener('dks-capture-3d', handleCapture);
  }, [gl, scene, camera]);

  return null;
};

const Structure = ({ calculation }: { calculation: CalculationResult }) => {
  const { baysLength, baysDepth, lifts } = calculation;
  
  const components = useMemo(() => {
    const els: React.ReactNode[] = [];
    let keyCounter = 0;

    for (let x = 0; x <= baysLength; x++) {
      for (let z = 0; z <= baysDepth; z++) {
        for (let y = 0; y < lifts; y++) {
          els.push(
            <mesh key={`std-${keyCounter++}`} position={[x * BAY_LENGTH, (y * LIFT_HEIGHT) + (LIFT_HEIGHT / 2), z * BAY_WIDTH]}>
              <cylinderGeometry args={[0.04, 0.04, LIFT_HEIGHT, 12]} />
              <MetalMaterial color="#fcd34d" />
            </mesh>
          );
          if (y === 0) {
             els.push(
              <mesh key={`base-${keyCounter++}`} position={[x * BAY_LENGTH, 0.15, z * BAY_WIDTH]}>
                <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
                <MetalMaterial color="#555" />
              </mesh>
            );
            els.push(
               <mesh key={`baseplate-${keyCounter++}`} position={[x * BAY_LENGTH, 0.02, z * BAY_WIDTH]}>
                 <boxGeometry args={[0.2, 0.04, 0.2]} />
                 <MetalMaterial color="#555" />
               </mesh>
            );
          }
        }
      }
    }

    for (let y = 1; y <= lifts; y++) {
      const h = y * LIFT_HEIGHT;
      for (let x = 0; x < baysLength; x++) {
        for (let z = 0; z <= baysDepth; z++) {
          els.push(
            <mesh key={`led-${keyCounter++}`} position={[(x * BAY_LENGTH) + (BAY_LENGTH / 2), h, z * BAY_WIDTH]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.035, 0.035, BAY_LENGTH, 8]} />
              <MetalMaterial />
            </mesh>
          );
          if (z === 0 || z === baysDepth) {
             els.push(
                <mesh key={`gr-mid-${keyCounter++}`} position={[(x * BAY_LENGTH) + (BAY_LENGTH / 2), h + 0.5, z * BAY_WIDTH]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.025, 0.025, BAY_LENGTH, 8]} />
                  <MetalMaterial />
                </mesh>
             );
             els.push(
                <mesh key={`gr-top-${keyCounter++}`} position={[(x * BAY_LENGTH) + (BAY_LENGTH / 2), h + 1.0, z * BAY_WIDTH]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.025, 0.025, BAY_LENGTH, 8]} />
                  <MetalMaterial />
                </mesh>
             );
             els.push(
                <mesh key={`tb-${keyCounter++}`} position={[(x * BAY_LENGTH) + (BAY_LENGTH / 2), h + 0.1, z * BAY_WIDTH]}>
                  <boxGeometry args={[BAY_LENGTH, 0.15, 0.02]} />
                  <WoodMaterial />
                </mesh>
             );
          }
        }
      }

      for (let x = 0; x <= baysLength; x++) {
        for (let z = 0; z < baysDepth; z++) {
          els.push(
            <mesh key={`tra-${keyCounter++}`} position={[x * BAY_LENGTH, h, (z * BAY_WIDTH) + (BAY_WIDTH / 2)]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.035, 0.035, BAY_WIDTH, 8]} />
              <MetalMaterial />
            </mesh>
          );
          if (x === 0 || x === baysLength) {
             els.push(
                <mesh key={`gr-side-mid-${keyCounter++}`} position={[x * BAY_LENGTH, h + 0.5, (z * BAY_WIDTH) + (BAY_WIDTH / 2)]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.025, 0.025, BAY_WIDTH, 8]} />
                  <MetalMaterial />
                </mesh>
             );
             els.push(
                <mesh key={`gr-side-top-${keyCounter++}`} position={[x * BAY_LENGTH, h + 1.0, (z * BAY_WIDTH) + (BAY_WIDTH / 2)]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.025, 0.025, BAY_WIDTH, 8]} />
                  <MetalMaterial />
                </mesh>
             );
          }
        }
      }

      for (let x = 0; x < baysLength; x++) {
        for (let z = 0; z < baysDepth; z++) {
          const plankWidth = 0.3;
          const gap = 0.02;
          const startZ = (z * BAY_WIDTH) + 0.05;
          for(let k=0; k<3; k++) {
             els.push(
              <mesh key={`plank-${keyCounter++}`} position={[(x * BAY_LENGTH) + (BAY_LENGTH / 2), h + 0.03, startZ + (k * (plankWidth + gap)) + (plankWidth/2)]}>
                <boxGeometry args={[BAY_LENGTH - 0.1, 0.05, plankWidth]} />
                <MetalMaterial color="#cdcdcd" />
              </mesh>
            );
          }
        }
      }
      
      for (let x = 0; x < baysLength; x++) {
         if (x % 2 === 0) {
            const start = new THREE.Vector3(x * BAY_LENGTH, h - LIFT_HEIGHT, baysDepth * BAY_WIDTH);
            const end = new THREE.Vector3((x + 1) * BAY_LENGTH, h, baysDepth * BAY_WIDTH);
            const mid = start.clone().add(end).multiplyScalar(0.5);
            const len = start.distanceTo(end);
             els.push(
              <mesh key={`diag-${keyCounter++}`} position={[mid.x, mid.y, mid.z + 0.05]} rotation={[0, 0, Math.atan(LIFT_HEIGHT/BAY_LENGTH)]}>
                 <cylinderGeometry args={[0.025, 0.025, len, 8]} />
                 <MetalMaterial />
              </mesh>
            );
         } else {
             const start = new THREE.Vector3(x * BAY_LENGTH, h, baysDepth * BAY_WIDTH);
             const end = new THREE.Vector3((x + 1) * BAY_LENGTH, h - LIFT_HEIGHT, baysDepth * BAY_WIDTH);
             const mid = start.clone().add(end).multiplyScalar(0.5);
             const len = start.distanceTo(end);
             els.push(
              <mesh key={`diag-${keyCounter++}`} position={[mid.x, mid.y, mid.z + 0.05]} rotation={[0, 0, -Math.atan(LIFT_HEIGHT/BAY_LENGTH)]}>
                 <cylinderGeometry args={[0.025, 0.025, len, 8]} />
                 <MetalMaterial />
              </mesh>
            );
         }
      }
    }
    return els;
  }, [baysLength, baysDepth, lifts]);

  return <group>{components}</group>;
};

const Scaffold3D: React.FC<Scaffold3DProps> = ({ calculation }) => {
  const controlsRef = useRef<any>(null);

  const resetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <div className="w-full h-full relative group">
      <Canvas 
        shadows 
        gl={{ preserveDrawingBuffer: true }} 
      >
        <color attach="background" args={['#f8fafc']} />
        <PerspectiveCamera makeDefault position={[10, 10, 15]} fov={50} />
        <OrbitControls ref={controlsRef} makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
        <Environment preset="city" />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 10]} intensity={1.5} castShadow />
        
        <Center top>
          <Structure calculation={calculation} />
        </Center>

        <Grid infiniteGrid sectionColor="#ef4444" cellColor="#cbd5e1" sectionSize={3} cellSize={1} />
        
        <CaptureHandler />
      </Canvas>

      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
         <button 
           onClick={resetCamera}
           className="bg-white p-3 rounded-2xl shadow-xl text-slate-600 hover:text-red-600 hover:bg-red-50 transition-all border border-slate-200"
           title="Réinitialiser la vue"
         >
           <RefreshCw className="w-5 h-5" />
         </button>
      </div>
      
      <div className="absolute bottom-6 left-6 bg-white/80 backdrop-blur text-slate-900 px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl border border-white pointer-events-none opacity-0 group-hover:opacity-100 transition-all">
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-600"></div> Rotation : Clic Gauche</span>
          <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div> Déplacement : Clic Droit</span>
          <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div> Zoom : Molette</span>
        </div>
      </div>
    </div>
  );
};

export default Scaffold3D;
