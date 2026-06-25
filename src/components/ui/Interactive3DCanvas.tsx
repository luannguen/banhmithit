import { useState, useRef, useCallback, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Image, Stars, Float, PerspectiveCamera, Environment, useGLTF, Center } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { motion, AnimatePresence } from "framer-motion";
import { useDrag } from "@use-gesture/react";
import { useProducts } from "../../features/products/hooks/useProducts";
import type { ProductDTO } from "../../features/products/data/types";
import { useSpring, animated } from "@react-spring/three";
import * as THREE from "three";

// ── 3D GLB Model Renderer ─────────────────────────────────────────────────────
interface ProductModel3DProps {
  modelUrl: string;
  isActive: boolean;
}

const ProductModel3D = ({ modelUrl, isActive }: ProductModel3DProps) => {
  const { scene } = useGLTF(modelUrl);
  const groupRef = useRef<THREE.Group>(null);

  // Clone scene so each instance is independent
  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  // Auto-compute bounding box and normalize scale to fit ~2 units
  const normalizedScale = useMemo(() => {
    const box = new THREE.Box3().setFromObject(clonedScene);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    return maxDim > 0 ? 2.0 / maxDim : 1;
  }, [clonedScene]);

  // Auto-rotate when active
  useFrame((_, delta) => {
    if (groupRef.current && isActive) {
      groupRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <Center>
      <group ref={groupRef} scale={normalizedScale}>
        <primitive object={clonedScene} />
      </group>
    </Center>
  );
};

// ── Card Item in the 3D Carousel ──────────────────────────────────────────────
interface CardProps {
  product: ProductDTO;
  index: number;
  total: number;
  activeIndex: number;
  onClick: (i: number) => void;
}

const BanhMiCard = ({ product, index, activeIndex, onClick }: CardProps) => {
  // Layout: fan out cards in a slight arc in front of camera
  const SPREAD = 3.2;
  const offset = index - activeIndex;
  
  // Active card is centered, others fanned left/right
  const targetX = offset * SPREAD;
  const targetZ = -Math.abs(offset) * 1.5; // Cards behind faded back
  const targetRotY = -offset * 0.3;
  const targetScale = index === activeIndex ? 1.15 : 0.8;
  const targetOpacity = Math.abs(offset) > 1.5 ? 0 : (index === activeIndex ? 1 : 0.5);

  const { posX, posZ, rotY, scale } = useSpring({
    posX: targetX,
    posZ: targetZ,
    rotY: targetRotY,
    scale: targetScale,
    config: { mass: 1, tension: 170, friction: 26 }
  });

  const isActive = index === activeIndex;

  return (
    // @ts-ignore
    <animated.group
      position-x={posX}
      position-y={0}
      position-z={posZ}
      rotation-y={rotY}
      scale={scale}
      onClick={() => onClick(index)}
    >
      <Float
        speed={isActive ? 2 : 0}
        rotationIntensity={isActive ? 0.05 : 0}
        floatIntensity={isActive ? 0.3 : 0}
      >
        {/* 3D Model or 2D Image */}
        {product.modelUrl ? (
          <group position={[0, 0.2, 0]}>
            <ProductModel3D modelUrl={product.modelUrl} isActive={isActive} />

            {/* Circular platform under the 3D model */}
            <mesh position={[0, -1.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[1.5, 64]} />
              <meshStandardMaterial
                color="#0e0e0e"
                transparent
                opacity={isActive ? 0.8 : 0.4}
                roughness={0.2}
                metalness={0.8}
              />
            </mesh>

            {/* Glowing ring around platform */}
            {isActive && (
              <mesh position={[0, -1.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[1.45, 1.55, 64]} />
                <meshStandardMaterial
                  color="#f97316"
                  transparent
                  opacity={0.6}
                  emissive="#f97316"
                  emissiveIntensity={1.5}
                />
              </mesh>
            )}
          </group>
        ) : (
          <>
            {/* Main Image Panel */}
            <Image
              url={product.image}
              transparent
              opacity={targetOpacity}
              scale={[3.2, 2.1]}
              position={[0, 0.2, 0]}
              toneMapped={false}
              // @ts-ignore
              radius={0.06}
            />

            {/* Backing card / glass panel */}
            <mesh position={[0, 0.2, -0.05]}>
              <planeGeometry args={[3.35, 2.25]} />
              <meshStandardMaterial
                color="#0a0a0a"
                transparent
                opacity={isActive ? 0.7 : 0.4}
                roughness={0.3}
                metalness={0.6}
              />
            </mesh>

            {/* Active glow border */}
            {isActive && (
              <mesh position={[0, 0.2, -0.06]}>
                <planeGeometry args={[3.5, 2.4]} />
                <meshStandardMaterial
                  color="#f97316"
                  transparent
                  opacity={0.15}
                  emissive="#f97316"
                  emissiveIntensity={0.3}
                />
              </mesh>
            )}
          </>
        )}
      </Float>
    </animated.group>
  );
};

// ── Scene content ──────────────────────────────────────────────────────────────
interface SceneProps {
  products: ProductDTO[];
  activeIndex: number;
  onCardClick: (i: number) => void;
}

const Scene = ({ products, activeIndex, onCardClick }: SceneProps) => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={40} />
      <color attach="background" args={["#050505"]} />

      <Environment preset="city" />
      <ambientLight intensity={0.4} />
      <spotLight
        position={[0, 8, 6]}
        intensity={2.5}
        color="#ffcc88"
        penumbra={1}
        angle={0.4}
        castShadow
      />
      <pointLight position={[-5, 0, 3]} intensity={0.8} color="#ff6622" />

      <Stars radius={80} depth={60} count={2000} factor={2.5} saturation={0.5} fade speed={0.8} />

      {/* Cards */}
      {products.map((product, i) => (
        <BanhMiCard
          key={product.id}
          product={product}
          index={i}
          total={products.length}
          activeIndex={activeIndex}
          onClick={onCardClick}
        />
      ))}

      {/* Post FX */}
      <EffectComposer>
        <Bloom luminanceThreshold={0.4} luminanceSmoothing={0.8} height={300} intensity={0.8} />
        <Vignette eskil={false} offset={0.2} darkness={0.9} />
      </EffectComposer>
    </>
  );
};

// ── Dot indicators ─────────────────────────────────────────────────────────────
const DotIndicators = ({
  total,
  active,
  onDotClick,
}: {
  total: number;
  active: number;
  onDotClick: (i: number) => void;
}) => (
  <div className="flex gap-3 justify-center mt-4">
    {Array.from({ length: total }).map((_, i) => (
      <button
        key={i}
        onClick={() => onDotClick(i)}
        className={`transition-all duration-300 rounded-full ${
          i === active
            ? "w-8 h-2 bg-orange-500"
            : "w-2 h-2 bg-white/30 hover:bg-white/60"
        }`}
      />
    ))}
  </div>
);

// ── Main Component ─────────────────────────────────────────────────────────────
export const Interactive3DCanvas = () => {
  const { products, isLoading } = useProducts();
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const clamp = useCallback(
    (idx: number) => Math.max(0, Math.min(products.length - 1, idx)),
    [products.length]
  );

  const goNext = () => setActiveIndex(i => clamp(i + 1));
  const goPrev = () => setActiveIndex(i => clamp(i - 1));
  const goTo  = (i: number) => setActiveIndex(clamp(i));

  // Drag/Swipe to navigate
  const bind = useDrag(
    ({ swipe: [swipeX] }) => {
      if (swipeX !== 0) {
        if (swipeX < 0) goNext();
        else goPrev();
      }
    },
    { swipe: { velocity: 0.2, distance: 50 }, filterTaps: true }
  );

  if (isLoading)
    return (
      <div className="w-full h-screen flex items-center justify-center bg-black">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-white/60 tracking-widest text-sm uppercase">Preparing 3D Experience</p>
        </div>
      </div>
    );

  if (!products.length) return null;

  const active = products[activeIndex];

  return (
    <div
      ref={containerRef}
      {...bind()}
      className="relative w-full h-screen bg-[#050505] overflow-hidden cursor-grab active:cursor-grabbing select-none touch-none"
    >
      {/* ── 3D Canvas ─────────────────── */}
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
        className="!absolute inset-0"
      >
        <Scene products={products} activeIndex={activeIndex} onCardClick={goTo} />
      </Canvas>

      {/* ── Top Label ─────────────────── */}
      <div className="absolute top-8 left-0 right-0 flex flex-col items-center pointer-events-none z-10">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs tracking-[0.35em] text-white/40 uppercase font-light"
        >
          Premium Banh Mi Collection
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-2 flex items-center gap-2 text-white/25 text-xs"
        >
          <span>← Drag or tap arrows →</span>
        </motion.div>
      </div>

      {/* ── Left Arrow ─────────────────── */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: activeIndex === 0 ? 0.2 : 1, x: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={goPrev}
        disabled={activeIndex === 0}
        className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-20
          w-12 h-12 rounded-full bg-white/8 hover:bg-white/20
          backdrop-blur-md border border-white/15
          flex items-center justify-center text-white
          transition-colors duration-200 pointer-events-auto"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </motion.button>

      {/* ── Right Arrow ─────────────────── */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: activeIndex === products.length - 1 ? 0.2 : 1, x: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={goNext}
        disabled={activeIndex === products.length - 1}
        className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-20
          w-12 h-12 rounded-full bg-white/8 hover:bg-white/20
          backdrop-blur-md border border-white/15
          flex items-center justify-center text-white
          transition-colors duration-200 pointer-events-auto"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </motion.button>

      {/* ── Product Info Card ─────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex flex-col items-center pb-10 px-6 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="w-full max-w-sm text-center"
          >
            {/* Tags */}
            <div className="flex gap-2 justify-center mb-3">
              {active.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-orange-500/20 border border-orange-500/40 rounded-full text-orange-400 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-1">
              {active.name}
            </h2>

            <div className="text-2xl font-bold text-orange-400 mb-2">
              {new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(active.price)}
            </div>

            <p className="text-neutral-400 text-sm leading-relaxed mb-5 max-w-xs mx-auto">
              {active.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dot indicators */}
        <DotIndicators total={products.length} active={activeIndex} onDotClick={goTo} />

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="pointer-events-auto mt-5 px-10 py-3.5 rounded-full
            bg-gradient-to-r from-orange-500 to-amber-400
            text-black font-bold text-base
            shadow-[0_0_24px_rgba(249,115,22,0.5)]
            hover:shadow-[0_0_32px_rgba(249,115,22,0.7)]
            transition-shadow duration-300"
        >
          Order Now
        </motion.button>
      </div>
    </div>
  );
};
