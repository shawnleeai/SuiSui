"use client";

import { useRef, Suspense, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Sparkles, Html } from "@react-three/drei";
import * as THREE from "three";
import { useAppStore, type PetState } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";

interface Pet3DProps {
  onInteraction?: () => void;
}

// 加载状态
function PetLoading() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
          style={{
            background: 'linear-gradient(135deg, #A8E6CF 0%, #F0F4C3 100%)',
            boxShadow: '0 8px 32px rgba(168, 230, 207, 0.4)',
          }}
        >
          🌱
        </motion.div>
        <span className="text-sm text-gray-400 font-medium">加载中...</span>
      </div>
    </Html>
  );
}

// 圆润可爱的萌芽精灵 - 全新设计
function CuteSprout({ petState }: { petState: PetState }) {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const heartRef = useRef<THREE.Mesh>(null);
  const bodyRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    // 整体呼吸起伏
    const breathe = 1 + Math.sin(time * 2) * 0.02;
    groupRef.current.scale.set(breathe, breathe, breathe);

    // 根据状态调整动画
    switch (petState) {
      case "happy":
        // 开心跳跃
        groupRef.current.position.y = Math.abs(Math.sin(time * 8)) * 0.12;
        groupRef.current.rotation.z = Math.sin(time * 6) * 0.05;
        // 眼睛眯成弯月
        if (leftEyeRef.current && rightEyeRef.current) {
          leftEyeRef.current.scale.y = 0.6 + Math.sin(time * 10) * 0.1;
          rightEyeRef.current.scale.y = 0.6 + Math.sin(time * 10) * 0.1;
        }
        // 心脏跳动
        if (heartRef.current) {
          heartRef.current.scale.setScalar(1.2 + Math.sin(time * 10) * 0.15);
        }
        break;

      case "hungry":
        // 虚弱摇晃
        groupRef.current.rotation.z = Math.sin(time * 2) * 0.08;
        groupRef.current.position.y = Math.sin(time * 1.5) * 0.02;
        // 眼睛变得可怜
        if (leftEyeRef.current && rightEyeRef.current) {
          leftEyeRef.current.scale.y = 1.2;
          rightEyeRef.current.scale.y = 1.2;
        }
        break;

      case "eating":
        // 咀嚼动作
        groupRef.current.position.y = Math.sin(time * 4) * 0.03;
        if (bodyRef.current) {
          bodyRef.current.scale.set(1.02, 0.98, 1.02);
        }
        break;

      case "sleeping":
        // 轻柔呼吸
        groupRef.current.position.y = Math.sin(time * 0.8) * 0.015;
        groupRef.current.rotation.z = Math.sin(time * 0.5) * 0.02;
        break;

      case "shy":
        // 害羞扭动
        groupRef.current.rotation.y = Math.sin(time * 2) * 0.15;
        groupRef.current.position.x = Math.sin(time * 1.5) * 0.02;
        break;

      case "idle":
      default:
        // 待机 - 自然呼吸
        groupRef.current.position.y = Math.sin(time * 1.5) * 0.012;
        if (leftEyeRef.current && rightEyeRef.current) {
          leftEyeRef.current.scale.y = 1;
          rightEyeRef.current.scale.y = 1;
        }
        // 偶尔眨眼
        const blink = Math.sin(time * 0.8);
        if (blink > 0.97) {
          if (leftEyeRef.current) leftEyeRef.current.scale.y = 0.1;
          if (rightEyeRef.current) rightEyeRef.current.scale.y = 0.1;
        }
        break;
    }
  });

  const isHappy = petState === "happy" || petState === "eating";
  const isSleeping = petState === "sleeping";
  const isShy = petState === "shy";
  const isHungry = petState === "hungry";

  // 颜色定义
  const bodyColor = "#A8E6CF";      // 薄荷绿
  const bellyColor = "#F1F8E9";     // 浅米绿
  const eyeColor = "#FF8F00";       // 金黄色
  const blushColor = "#FFAB91";     // 珊瑚粉
  const heartColor = "#FFD54F";     // 金黄色心形
  const leafColor = "#81C784";      // 嫩叶绿

  return (
    <group ref={groupRef}>
      {/* 底部光晕 */}
      <mesh position={[0, -0.85, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1, 32]} />
        <meshBasicMaterial
          color="#FFD54F"
          transparent
          opacity={0.2}
        />
      </mesh>

      <Float speed={1.2} rotationIntensity={0.02} floatIntensity={0.08}>
        {/* ===== 身体部分 ===== */}
        <group ref={headRef}>
          {/* 主体 - 圆润椭球 */}
          <mesh ref={bodyRef} position={[0, 0, 0]}>
            <sphereGeometry args={[0.75, 64, 64]} scale={[1, 0.95, 0.9]} />
            <meshStandardMaterial
              color={bodyColor}
              roughness={0.35}
              metalness={0.1}
            />
          </mesh>

          {/* 肚子 - 浅色圆形区域 */}
          <mesh position={[0, -0.2, 0.55]}>
            <circleGeometry args={[0.45, 32]} />
            <meshStandardMaterial
              color={bellyColor}
              roughness={0.5}
            />
          </mesh>

          {/* ===== 头顶的小草/叶子 ===== */}
          {/* 左叶子 */}
          <mesh position={[-0.18, 0.68, 0]} rotation={[0, 0, -0.4]}>
            <capsuleGeometry args={[0.08, 0.35, 8, 16]} />
            <meshStandardMaterial color={leafColor} roughness={0.4} />
          </mesh>
          {/* 右叶子 */}
          <mesh position={[0.18, 0.68, 0]} rotation={[0, 0, 0.4]}>
            <capsuleGeometry args={[0.08, 0.35, 8, 16]} />
            <meshStandardMaterial color={leafColor} roughness={0.4} />
          </mesh>
          {/* 中间小草 */}
          <mesh position={[0, 0.72, 0]}>
            <capsuleGeometry args={[0.06, 0.25, 8, 16]} />
            <meshStandardMaterial color={leafColor} roughness={0.4} />
          </mesh>

          {/* ===== 眼睛 ===== */}
          {!isSleeping ? (
            <>
              {/* 左眼 */}
              <group position={[-0.28, 0.05, 0.6]}>
                {/* 眼白 */}
                <mesh>
                  <circleGeometry args={[0.14, 32]} />
                  <meshBasicMaterial color="white" />
                </mesh>
                {/* 眼珠 - 金黄色 */}
                <mesh ref={leftEyeRef} position={[0, 0, 0.01]}>
                  <circleGeometry args={[0.09, 32]} />
                  <meshStandardMaterial
                    color={eyeColor}
                    emissive={eyeColor}
                    emissiveIntensity={0.3}
                  />
                </mesh>
                {/* 瞳孔 */}
                <mesh position={[0, 0, 0.02]}>
                  <circleGeometry args={[0.05, 16]} />
                  <meshBasicMaterial color="#5D4037" />
                </mesh>
                {/* 高光 */}
                <mesh position={[0.04, 0.04, 0.03]}>
                  <circleGeometry args={[0.035, 8]} />
                  <meshBasicMaterial color="white" />
                </mesh>
                <mesh position={[-0.03, -0.02, 0.025]}>
                  <circleGeometry args={[0.02, 8]} />
                  <meshBasicMaterial color="white" opacity={0.8} transparent />
                </mesh>
              </group>

              {/* 右眼 */}
              <group position={[0.28, 0.05, 0.6]}>
                <mesh>
                  <circleGeometry args={[0.14, 32]} />
                  <meshBasicMaterial color="white" />
                </mesh>
                <mesh ref={rightEyeRef} position={[0, 0, 0.01]}>
                  <circleGeometry args={[0.09, 32]} />
                  <meshStandardMaterial
                    color={eyeColor}
                    emissive={eyeColor}
                    emissiveIntensity={0.3}
                  />
                </mesh>
                <mesh position={[0, 0, 0.02]}>
                  <circleGeometry args={[0.05, 16]} />
                  <meshBasicMaterial color="#5D4037" />
                </mesh>
                <mesh position={[0.04, 0.04, 0.03]}>
                  <circleGeometry args={[0.035, 8]} />
                  <meshBasicMaterial color="white" />
                </mesh>
                <mesh position={[-0.03, -0.02, 0.025]}>
                  <circleGeometry args={[0.02, 8]} />
                  <meshBasicMaterial color="white" opacity={0.8} transparent />
                </mesh>
              </group>
            </>
          ) : (
            // 睡觉时的闭眼 - 可爱的弧线
            <>
              <mesh position={[-0.28, 0.05, 0.62]}>
                <torusGeometry args={[0.08, 0.012, 8, 16, Math.PI]} />
                <meshBasicMaterial color="#5D4037" />
              </mesh>
              <mesh position={[0.28, 0.05, 0.62]}>
                <torusGeometry args={[0.08, 0.012, 8, 16, Math.PI]} />
                <meshBasicMaterial color="#5D4037" />
              </mesh>
            </>
          )}

          {/* ===== 腮红 ===== */}
          {!isSleeping && (
            <>
              <mesh position={[-0.42, -0.15, 0.5]}>
                <circleGeometry args={[0.08, 16]} />
                <meshBasicMaterial color={blushColor} transparent opacity={isShy ? 0.6 : 0.4} />
              </mesh>
              <mesh position={[0.42, -0.15, 0.5]}>
                <circleGeometry args={[0.08, 16]} />
                <meshBasicMaterial color={blushColor} transparent opacity={isShy ? 0.6 : 0.4} />
              </mesh>
            </>
          )}

          {/* ===== 嘴巴 ===== */}
          {isHappy ? (
            // 开心 - 大笑
            <mesh position={[0, -0.22, 0.68]} rotation={[0.2, 0, 0]}>
              <circleGeometry args={[0.06, 16]} />
              <meshBasicMaterial color="#E57373" />
            </mesh>
          ) : isHungry ? (
            // 饿了 - 小嘴
            <mesh position={[0, -0.25, 0.65]}>
              <circleGeometry args={[0.025, 8]} />
              <meshBasicMaterial color="#8D6E63" />
            </mesh>
          ) : isSleeping ? (
            // 睡觉 - 小圆嘴
            <mesh position={[0, -0.2, 0.62]}>
              <circleGeometry args={[0.02, 8]} />
              <meshBasicMaterial color="#8D6E63" />
            </mesh>
          ) : (
            // 平时 - 微笑弧线
            <mesh position={[0, -0.2, 0.65]} rotation={[-0.1, 0, 0]}>
              <torusGeometry args={[0.04, 0.008, 8, 16, Math.PI]} />
              <meshBasicMaterial color="#BCAAA4" />
            </mesh>
          )}

          {/* ===== 小手 ===== */}
          <mesh position={[-0.55, -0.2, 0.25]} rotation={[0.3, 0, -0.5]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color={bodyColor} roughness={0.4} />
          </mesh>
          <mesh position={[0.55, -0.2, 0.25]} rotation={[0.3, 0, 0.5]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color={bodyColor} roughness={0.4} />
          </mesh>

          {/* ===== 小脚 ===== */}
          <mesh position={[-0.3, -0.68, 0.2]}>
            <sphereGeometry args={[0.14, 16, 16]} scale={[1, 0.7, 1]} />
            <meshStandardMaterial color="#F0F4C3" roughness={0.5} />
          </mesh>
          <mesh position={[0.3, -0.68, 0.2]}>
            <sphereGeometry args={[0.14, 16, 16]} scale={[1, 0.7, 1]} />
            <meshStandardMaterial color="#F0F4C3" roughness={0.5} />
          </mesh>

          {/* ===== 胸前心形 ===== */}
          <group position={[0, -0.25, 0.58]}>
            {/* 心形光晕 */}
            <mesh scale={1.5}>
              <circleGeometry args={[0.1, 16]} />
              <meshBasicMaterial color={heartColor} transparent opacity={0.3} />
            </mesh>
            {/* 心形主体 - 由两个圆和一个三角组成 */}
            <mesh ref={heartRef}>
              <sphereGeometry args={[0.12, 16, 16]} scale={[1.3, 1.1, 0.4]} />
              <meshStandardMaterial
                color={heartColor}
                emissive={heartColor}
                emissiveIntensity={isHappy ? 0.5 : 0.2}
                roughness={0.3}
              />
            </mesh>
            {/* 心形上的小草 */}
            <mesh position={[0, 0.1, 0.03]} rotation={[0, 0, 0]}>
              <capsuleGeometry args={[0.03, 0.12, 4, 8]} />
              <meshStandardMaterial color={leafColor} />
            </mesh>
          </group>
        </group>

        {/* ===== 特效 ===== */}
        {isHappy && (
          <Sparkles
            count={15}
            scale={3}
            size={4}
            speed={0.5}
            color="#FFD700"
            opacity={0.8}
          />
        )}

        {isShy && (
          <Sparkles
            count={8}
            scale={2}
            size={2}
            speed={0.3}
            color="#FFAB91"
            opacity={0.6}
          />
        )}
      </Float>
    </group>
  );
}

// 画布组件
function PetCanvas() {
  const petState = useAppStore((s) => s.petState);
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex items-center justify-center h-full">
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="text-8xl"
        >
          🌱
        </motion.div>
      </div>
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 0.1, 2.5], fov: 40 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
      onError={() => setHasError(true)}
    >
      {/* 环境光 */}
      <ambientLight intensity={0.75} />

      {/* 主光源 - 柔和 */}
      <directionalLight position={[5, 8, 5]} intensity={0.6} color="#FFF8E1" />

      {/* 补光 */}
      <pointLight position={[-5, 3, 3]} intensity={0.4} color="#E8F5E9" />
      <pointLight position={[5, 2, 3]} intensity={0.35} color="#F1F8E9" />

      {/* 底部暖光 */}
      <pointLight position={[0, -3, 2]} intensity={0.3} color="#FFE082" />

      <Suspense fallback={<PetLoading />}>
        <CuteSprout petState={petState} />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
        autoRotate={petState === "idle"}
        autoRotateSpeed={0.12}
      />
    </Canvas>
  );
}

// 主组件
export default function Pet3D({ onInteraction }: Pet3DProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      onClick={onInteraction}
      className="relative w-full h-full cursor-pointer"
    >
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #A8E6CF, #F0F4C3)',
              }}
            >
              🌱
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PetCanvas />
    </div>
  );
}

// 兼容配置导出
export const petConfigs = {
  sprout: {
    name: "芽芽",
    primaryColor: "#A8E6CF",
    secondaryColor: "#F0F4C3",
    bellyColor: "#F1F8E9",
    leafColor: "#81C784",
    eyeColor: "#FF8F00",
    blushColor: "#FFAB91",
    heartColor: "#FFD54F",
    accentColor: "#FFD93D",
  },
  cat: { name: "奶牛猫", primaryColor: "#FFFFFF", secondaryColor: "#2D3436", bellyColor: "#FFF5E6", leafColor: "#FFB6C1", eyeColor: "#2D3436", blushColor: "#FFB6C1", heartColor: "#FFD700", accentColor: "#FFD700" },
  bear: { name: "蜜糖熊", primaryColor: "#F5DEB3", secondaryColor: "#DEB887", bellyColor: "#FFF8F0", leafColor: "#D2691E", eyeColor: "#2D3436", blushColor: "#FFDAB9", heartColor: "#FFD700", accentColor: "#FFD700" },
  panda: { name: "团子", primaryColor: "#FFFFFF", secondaryColor: "#2D3436", bellyColor: "#FFF8F5", leafColor: "#2D3436", eyeColor: "#2D3436", blushColor: "#FFB6C1", heartColor: "#90EE90", accentColor: "#90EE90" },
  dog: { name: "柴柴", primaryColor: "#F4A460", secondaryColor: "#FFFFFF", bellyColor: "#FFF8F0", leafColor: "#CD853F", eyeColor: "#2D3436", blushColor: "#FFDAB9", heartColor: "#FFD700", accentColor: "#FFD700" },
  fox: { name: "狐狸", primaryColor: "#FF7F50", secondaryColor: "#FFFFFF", bellyColor: "#FFF8F5", leafColor: "#FF7F50", eyeColor: "#2D3436", blushColor: "#FFFFFF", heartColor: "#FFFFFF", accentColor: "#FF6347" },
};

export { petConfigs as sproutConfig };
