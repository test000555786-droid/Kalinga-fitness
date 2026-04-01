// src/sections/hero/Hero.jsx
import { Suspense, useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Torus, Box, MeshDistortMaterial, Stars } from '@react-three/drei';
import { ArrowRight, Play, Star, Users, Clock } from 'lucide-react';
import Button from '@/components/ui/Button';
import { GYM_INFO } from '@/utils/constants';
import { heroTextReveal, staggerContainer } from '@/utils/animations';
import { FiArrowDownCircle } from 'react-icons/fi';

// ─── 3D Energy Orbs ─────────────────────────────────
function EnergyOrb({ position, color, size = 1, speed = 1 }) {
  const meshRef = useRef(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.3 * speed;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 * speed;
  });
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position}>
        <Sphere args={[size, 32, 32]}>
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.7}
          />
        </Sphere>
      </mesh>
    </Float>
  );
}

function GoldTorus({ position, rotation }) {
  const ref = useRef(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.5;
    ref.current.rotation.z = state.clock.elapsedTime * 0.3;
  });
  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.5}>
      <mesh ref={ref} position={position} rotation={rotation}>
        <Torus args={[1.2, 0.25, 32, 64]}>
          <meshStandardMaterial
            color="#FFD700"
            metalness={1}
            roughness={0.1}
            emissive="#FF8C00"
            emissiveIntensity={0.3}
          />
        </Torus>
      </mesh>
    </Float>
  );
}

function HeroScene() {
  return (
    <>
      <Stars radius={80} depth={50} count={3000} factor={4} fade speed={1} />
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#FFD700" />
      <pointLight position={[-10, -5, -5]} intensity={1} color="#FF8C00" />
      <pointLight position={[0, 0, 5]} intensity={1.5} color="#ffffff" />

      <EnergyOrb position={[-4, 1.5, -3]} color="#FFD700" size={0.8} speed={0.8} />
      <EnergyOrb position={[5, -1, -4]}  color="#FF8C00" size={0.6} speed={1.2} />
      <EnergyOrb position={[3, 3, -5]}   color="#FFE44D" size={1.0} speed={0.6} />
      <EnergyOrb position={[-3, -2, -5]} color="#FFA500" size={0.5} speed={1.4} />

      <GoldTorus position={[4.5, 2, -3]}  rotation={[0.5, 0, 0.3]} />
      <GoldTorus position={[-5, -1, -4]}  rotation={[0.2, 0.5, 0]} />
    </>
  );
}

// ─── Stat Badge ──────────────────────────────────────
function StatBadge({ icon: Icon, value, label, delay }) {
  return (
    <motion.div
      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass border border-white/10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="w-8 h-8 rounded-lg bg-yellow-400/20 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-yellow-400" />
      </div>
      <div className="text-left">
        <div className="font-heading font-bold text-white text-sm leading-none">{value}</div>
        <div className="text-white/50 text-xs mt-0.5">{label}</div>
      </div>
    </motion.div>
  );
}

// ─── Main Hero ────────────────────────────────────────
export default function Hero() {
  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-black"
    >
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 75 }} dpr={[1, 1.5]}>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/60 via-black/40 to-black" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/80 via-transparent to-black/40" />

      {/* Radial glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 z-[1] w-[900px] h-[500px] opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,215,0,0.25) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 z-[1] grid-pattern opacity-20" />

      {/* Content */}
      <div className="container-custom relative z-10 pt-28 pb-20">
        <div className="max-w-5xl">

          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            <span className="font-heading font-semibold text-yellow-400 text-sm uppercase tracking-widest">
              Bhubaneswar's #1 Fitness Destination
            </span>
          </motion.div>

          {/* Headline */}
          <div className="overflow-hidden mb-2 mt-2">
            <motion.h1
              className="text-hero text-white leading-none"
              variants={heroTextReveal}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              TRANSFORM<br />
              <span className="text-gold-gradient inline-block">YOUR BODY.</span>
            </motion.h1>
          </div>

          <div className="overflow-hidden mb-8">
            <motion.h2
              className="font-display text-white/30"
              style={{ fontSize: 'clamp(2rem, 6vw, 5.5rem)', lineHeight: '0.9' }}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              TRANSFORM YOUR LIFE.
            </motion.h2>
          </div>

          {/* Subtext */}
          <motion.p
            className="font-body text-white/60 text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            Professional trainers. Clean environment. Budget-friendly pricing.
            Join <span className="text-yellow-400 font-semibold">438+ members</span> already transforming at Bhubaneswar's most trusted gym.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-4 mb-14"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <Button
              variant="primary"
              size="lg"
              iconRight={<ArrowRight className="w-5 h-5" />}
              onClick={() => handleScroll('#pricing')}
              className="shadow-[0_0_40px_rgba(255,215,0,0.4)]"
            >
              Join Now
            </Button>
            <Button
              variant="outline"
              size="lg"
              icon={<Play className="w-4 h-4 fill-current" />}
              onClick={() => handleScroll('#contact')}
            >
              Book Free Trial
            </Button>
          </motion.div>

          {/* Stats Badges */}
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <StatBadge icon={Star}  value="4.3 ⭐ Rated"    label="438 Reviews"          delay={0.7} />
            <StatBadge icon={Users} value="438+ Members"     label="Active & growing"      delay={0.8} />
            <StatBadge icon={Clock} value="30–120 min"       label="Avg. session time"     delay={0.9} />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/40 hover:text-yellow-400 transition-colors duration-300"
        onClick={() => handleScroll('#trust')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.2, duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll down"
      >
        <FiArrowDownCircle className="w-8 h-8" />
      </motion.button>
    </section>
  );
}
