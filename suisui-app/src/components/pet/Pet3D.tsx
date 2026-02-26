"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useAppStore, type PetState } from "@/lib/store";

interface Pet3DProps {
  onInteraction?: () => void;
}

interface PetConfig {
  name: string;
  bodyColor: string;
  bodyColor2?: string;
  earColor: string;
  cheekColor: string;
  eyeColor: string;
  noseColor: string;
  accentColor: string;
  sparkColor: string;
  earType: "pointed" | "round" | "floppy" | "triangle";
  hasTail: boolean;
  tailType?: "bushy" | "curl" | "short";
}

const defaultConfig: PetConfig = {
  name: "奶牛猫",
  bodyColor: "#FFFFFF",
  bodyColor2: "#2D3436",
  earColor: "#FFB6C1",
  cheekColor: "#FFB6C1",
  eyeColor: "#2D3436",
  noseColor: "#FF9999",
  accentColor: "#FFD700",
  sparkColor: "#FFD700",
  earType: "pointed",
  hasTail: true,
  tailType: "bushy",
};

const petConfigs: Record<string, PetConfig> = {
  cat: {
    name: "奶牛猫",
    bodyColor: "#FFFFFF",
    bodyColor2: "#2D3436",
    earColor: "#FFB6C1",
    cheekColor: "#FFB6C1",
    eyeColor: "#2D3436",
    noseColor: "#FF9999",
    accentColor: "#FFD700",
    sparkColor: "#FFD700",
    earType: "pointed",
    hasTail: true,
    tailType: "bushy",
  },
  bear: {
    name: "蜜糖熊",
    bodyColor: "#F5DEB3",
    bodyColor2: "#DEB887",
    earColor: "#D2691E",
    cheekColor: "#FFDAB9",
    eyeColor: "#2D3436",
    noseColor: "#8B4513",
    accentColor: "#FFD700",
    sparkColor: "#FFD700",
    earType: "round",
    hasTail: true,
    tailType: "short",
  },
  panda: {
    name: "团子",
    bodyColor: "#FFFFFF",
    bodyColor2: "#2D3436",
    earColor: "#2D3436",
    cheekColor: "#FFB6C1",
    eyeColor: "#2D3436",
    noseColor: "#2D3436",
    accentColor: "#90EE90",
    sparkColor: "#90EE90",
    earType: "round",
    hasTail: true,
    tailType: "short",
  },
  dog: {
    name: "柴柴",
    bodyColor: "#F4A460",
    bodyColor2: "#FFFFFF",
    earColor: "#CD853F",
    cheekColor: "#FFDAB9",
    eyeColor: "#2D3436",
    noseColor: "#2D3436",
    accentColor: "#FFD700",
    sparkColor: "#FFD700",
    earType: "triangle",
    hasTail: true,
    tailType: "curl",
  },
  fox: {
    name: "狐狸",
    bodyColor: "#FF7F50",
    bodyColor2: "#FFFFFF",
    earColor: "#FF7F50",
    cheekColor: "#FFFFFF",
    eyeColor: "#2D3436",
    noseColor: "#2D3436",
    accentColor: "#FFFFFF",
    sparkColor: "#FF6347",
    earType: "triangle",
    hasTail: true,
    tailType: "bushy",
  },
};

function getPetConfig(petType: string): PetConfig {
  return petConfigs[petType] || defaultConfig;
}

// 眼睛组件 - 更可爱的设计
function CuteEyes({
  config,
  petState,
  blinkRef,
}: {
  config: PetConfig;
  petState: PetState;
  blinkRef: React.RefObject<number>;
}) {
  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const leftPupilRef = useRef<THREE.Mesh>(null);
  const rightPupilRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // 眨眼动画
    if (leftEyeRef.current && rightEyeRef.current) {
      const blinkCycle = Math.sin(time * 0.5);
      if (blinkCycle > 0.95 && blinkRef.current && blinkRef.current === 0) {
        blinkRef.current = time;
      }
      const blinkProgress = blinkRef.current ? Math.min(1, (time - blinkRef.current) * 10) : 0;
      if (blinkProgress < 1 && blinkRef.current && time - blinkRef.current < 0.15) {
        leftEyeRef.current.scale.y = 0.1;
        rightEyeRef.current.scale.y = 0.1;
      } else {
        leftEyeRef.current.scale.y = 1;
        rightEyeRef.current.scale.y = 1;
        if (blinkProgress >= 1) blinkRef.current = 0;
      }
    }

    // 眼睛跟随光标效果（轻微）
    if (leftPupilRef.current && rightPupilRef.current) {
      const offsetX = Math.sin(time * 0.3) * 0.01;
      const offsetY = Math.cos(time * 0.4) * 0.005;
      leftPupilRef.current.position.x = -0.12 + offsetX;
      rightPupilRef.current.position.x = 0.12 + offsetX;
      leftPupilRef.current.position.y = 0.92 + offsetY;
      rightPupilRef.current.position.y = 0.92 + offsetY;
    }
  });

  const isHappy = petState === "happy" || petState === "eating";
  const isSleeping = petState === "sleeping";
  const isShy = petState === "shy";

  // 开心时显示弯弯的眯眯眼
  if (isHappy) {
    return (
      <>
        {/* 左眯眯眼 */}
        <mesh position={[-0.12, 0.9, 0.36]} rotation={[0, 0, 0.2]}>
          <torusGeometry args={[0.04, 0.015, 8, 16, Math.PI]} />
          <meshBasicMaterial color={config.eyeColor} />
        </mesh>
        {/* 右眯眯眼 */}
        <mesh position={[0.12, 0.9, 0.36]} rotation={[0, 0, -0.2]}>
          <torusGeometry args={[0.04, 0.015, 8, 16, Math.PI]} />
          <meshBasicMaterial color={config.eyeColor} />
        </mesh>
        {/* 星星眼特效 */}
        <mesh position={[-0.08, 0.95, 0.36]}>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshBasicMaterial color="white" />
        </mesh>
        <mesh position={[0.16, 0.95, 0.36]}>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshBasicMaterial color="white" />
        </mesh>
      </>
    );
  }

  // 睡觉时显示闭眼
  if (isSleeping) {
    return (
      <>
        <mesh position={[-0.12, 0.9, 0.36]} rotation={[0, 0, 0]}>
          <capsuleGeometry args={[0.015, 0.05, 4, 8]} />
          <meshBasicMaterial color={config.eyeColor} />
        </mesh>
        <mesh position={[0.12, 0.9, 0.36]} rotation={[0, 0, 0]}>
          <capsuleGeometry args={[0.015, 0.05, 4, 8]} />
          <meshBasicMaterial color={config.eyeColor} />
        </mesh>
        {/* Zzz */}
        <mesh position={[0.25, 1.1, 0.3]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#87CEEB" transparent opacity={0.7} />
        </mesh>
      </>
    );
  }

  // 害羞时眼睛看向旁边
  if (isShy) {
    return (
      <>
        <group ref={leftEyeRef}>
          <mesh position={[-0.12, 0.9, 0.35]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>
          <mesh ref={leftPupilRef} position={[-0.1, 0.9, 0.4]}>
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshBasicMaterial color={config.eyeColor} />
          </mesh>
        </group>
        <group ref={rightEyeRef}>
          <mesh position={[0.12, 0.9, 0.35]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>
          <mesh ref={rightPupilRef} position={[0.14, 0.9, 0.4]}>
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshBasicMaterial color={config.eyeColor} />
          </mesh>
        </group>
      </>
    );
  }

  // 正常眼睛
  return (
    <>
      <group ref={leftEyeRef}>
        <mesh position={[-0.12, 0.9, 0.35]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh ref={leftPupilRef} position={[-0.12, 0.9, 0.4]}>
          <sphereGeometry args={[0.03, 12, 12]} />
          <meshBasicMaterial color={config.eyeColor} />
        </mesh>
        {/* 眼睛高光 */}
        <mesh position={[-0.14, 0.92, 0.4]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshBasicMaterial color="white" />
        </mesh>
      </group>
      <group ref={rightEyeRef}>
        <mesh position={[0.12, 0.9, 0.35]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh ref={rightPupilRef} position={[0.12, 0.9, 0.4]}>
          <sphereGeometry args={[0.03, 12, 12]} />
          <meshBasicMaterial color={config.eyeColor} />
        </mesh>
        {/* 眼睛高光 */}
        <mesh position={[0.1, 0.92, 0.4]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshBasicMaterial color="white" />
        </mesh>
      </group>
    </>
  );
}

// 耳朵组件
function CuteEars({ config }: { config: PetConfig }) {
  const leftEarRef = useRef<THREE.Mesh>(null);
  const rightEarRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    // 耳朵微微抖动
    if (leftEarRef.current && rightEarRef.current) {
      leftEarRef.current.rotation.z = -0.2 + Math.sin(time * 2) * 0.05;
      rightEarRef.current.rotation.z = 0.2 + Math.sin(time * 2 + 0.5) * 0.05;
    }
  });

  const renderEars = () => {
    switch (config.earType) {
      case "pointed": // 猫耳
        return (
          <>
            <mesh ref={leftEarRef} position={[-0.22, 0.7, 0]} rotation={[0, 0, -0.3]}>
              <coneGeometry args={[0.1, 0.2, 8]} />
              <meshStandardMaterial color={config.bodyColor} />
              <mesh position={[0, -0.05, 0.04]} rotation={[0.2, 0, 0]}>
                <coneGeometry args={[0.05, 0.1, 8]} />
                <meshStandardMaterial color={config.earColor} />
              </mesh>
            </mesh>
            <mesh ref={rightEarRef} position={[0.22, 0.7, 0]} rotation={[0, 0, 0.3]}>
              <coneGeometry args={[0.1, 0.2, 8]} />
              <meshStandardMaterial color={config.bodyColor} />
              <mesh position={[0, -0.05, 0.04]} rotation={[0.2, 0, 0]}>
                <coneGeometry args={[0.05, 0.1, 8]} />
                <meshStandardMaterial color={config.earColor} />
              </mesh>
            </mesh>
          </>
        );
      case "round": // 熊耳/熊猫耳
        return (
          <>
            <mesh ref={leftEarRef} position={[-0.25, 0.72, 0]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color={config.earColor} />
            </mesh>
            <mesh ref={rightEarRef} position={[0.25, 0.72, 0]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color={config.earColor} />
            </mesh>
          </>
        );
      case "triangle": // 柴柴/狐狸耳
        return (
          <>
            <mesh ref={leftEarRef} position={[-0.2, 0.75, 0]} rotation={[0.1, 0, -0.3]}>
              <coneGeometry args={[0.08, 0.22, 4]} />
              <meshStandardMaterial color={config.earColor} />
              {config.bodyColor2 && (
                <mesh position={[0, -0.03, 0.03]} rotation={[0.2, 0, 0]}>
                  <coneGeometry args={[0.04, 0.1, 4]} />
                  <meshStandardMaterial color={config.bodyColor2} />
                </mesh>
              )}
            </mesh>
            <mesh ref={rightEarRef} position={[0.2, 0.75, 0]} rotation={[0.1, 0, 0.3]}>
              <coneGeometry args={[0.08, 0.22, 4]} />
              <meshStandardMaterial color={config.earColor} />
              {config.bodyColor2 && (
                <mesh position={[0, -0.03, 0.03]} rotation={[0.2, 0, 0]}>
                  <coneGeometry args={[0.04, 0.1, 4]} />
                  <meshStandardMaterial color={config.bodyColor2} />
                </mesh>
              )}
            </mesh>
          </>
        );
      default:
        return null;
    }
  };

  return <>{renderEars()}</>;
}

// 尾巴组件
function CuteTail({
  config,
  petType,
  petState,
}: {
  config: PetConfig;
  petType: string;
  petState: PetState;
}) {
  const tailRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!tailRef.current) return;
    const time = state.clock.elapsedTime;

    // 尾巴摇摆动画
    const wagSpeed = petState === "happy" ? 8 : 2;
    const wagAmount = petState === "happy" ? 0.4 : 0.15;
    tailRef.current.rotation.y = Math.sin(time * wagSpeed) * wagAmount;
  });

  if (!config.hasTail) return null;

  const renderTail = () => {
    switch (config.tailType) {
      case "bushy": // 蓬松尾巴（猫、狐狸）
        return (
          <mesh position={[0, 0.2, -0.45]} rotation={[0.5, 0, 0]}>
            <sphereGeometry args={[0.18, 12, 12]} />
            <meshStandardMaterial color={config.bodyColor} roughness={0.9} />
          </mesh>
        );
      case "curl": // 卷尾巴（柴柴）
        return (
          <mesh position={[0, 0.15, -0.4]} rotation={[1, 0, 0]}>
            <torusGeometry args={[0.1, 0.04, 8, 16, Math.PI * 1.5]} />
            <meshStandardMaterial color={config.earColor} />
          </mesh>
        );
      case "short": // 短尾巴（熊、熊猫）
        return (
          <mesh position={[0, 0.25, -0.42]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color={config.earColor || config.bodyColor} />
          </mesh>
        );
      default:
        return null;
    }
  };

  return <group ref={tailRef}>{renderTail()}</group>;
}

// 主体灵宠组件
function CutePet({ petType, petState }: { petType: string; petState: PetState }) {
  const groupRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Mesh>(null);
  const blinkRef = useRef<number>(0);
  const config = getPetConfig(petType);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    try {
      switch (petState) {
        case "idle":
          // 轻微呼吸动画
          groupRef.current.position.y = Math.sin(time * 1.5) * 0.03;
          if (bodyRef.current) {
            const breathe = 1 + Math.sin(time * 2) * 0.02;
            bodyRef.current.scale.set(breathe, 1 + Math.sin(time * 2) * 0.015, breathe);
          }
          break;
        case "happy":
          // 开心跳跃
          groupRef.current.position.y = Math.abs(Math.sin(time * 6)) * 0.2;
          groupRef.current.rotation.z = Math.sin(time * 4) * 0.1;
          break;
        case "hungry":
          // 饿了摇晃
          groupRef.current.rotation.z = Math.sin(time * 3) * 0.08;
          groupRef.current.position.y = Math.sin(time * 2) * 0.02;
          break;
        case "eating":
          // 吃东西动画
          if (bodyRef.current) {
            const scale = 1 + Math.sin(time * 8) * 0.05;
            bodyRef.current.scale.setScalar(scale);
          }
          groupRef.current.position.y = Math.sin(time * 4) * 0.02;
          break;
        case "sleeping":
          // 睡觉轻轻摇晃
          groupRef.current.position.y = Math.sin(time * 0.8) * 0.02;
          groupRef.current.rotation.z = Math.sin(time * 0.5) * 0.03;
          break;
        case "shy":
          // 害羞扭捏
          groupRef.current.position.x = Math.sin(time * 2) * 0.05;
          groupRef.current.rotation.z = Math.sin(time * 1.5) * 0.05;
          break;
        case "angry":
          // 生气抖动
          groupRef.current.rotation.z = Math.sin(time * 10) * 0.02;
          break;
      }
    } catch (e) {
      console.error("Animation error:", e);
    }
  });

  const showSparks = petState === "happy" || petState === "eating";
  const showHeart = petState === "happy";
  const showShy = petState === "shy";

  // 熊猫特殊渲染（黑眼圈）
  const isPanda = petType === "panda";

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2}>
        {/* 耳朵 */}
        <CuteEars config={config} />

        {/* 身体 */}
        <mesh ref={bodyRef} position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.4, 20, 20]} />
          <meshStandardMaterial color={config.bodyColor} roughness={0.7} />
        </mesh>

        {/* 熊猫黑色身体部分 */}
        {isPanda && (
          <mesh position={[0, 0.3, -0.25]}>
            <sphereGeometry args={[0.35, 16, 16]} />
            <meshStandardMaterial color="#2D3436" roughness={0.7} />
          </mesh>
        )}

        {/* 头部 */}
        <mesh ref={headRef} position={[0, 0.82, 0.05]}>
          <sphereGeometry args={[0.38, 20, 20]} />
          <meshStandardMaterial color={config.bodyColor} roughness={0.7} />
        </mesh>

        {/* 眼睛 */}
        <CuteEyes config={config} petState={petState} blinkRef={blinkRef} />

        {/* 熊猫黑眼圈 */}
        {isPanda && (
          <>
            <mesh position={[-0.12, 0.9, 0.32]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial color="#2D3436" />
            </mesh>
            <mesh position={[0.12, 0.9, 0.32]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial color="#2D3436" />
            </mesh>
          </>
        )}

        {/* 鼻子 */}
        <mesh position={[0, 0.78, 0.4]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial color={config.noseColor} roughness={0.5} />
        </mesh>

        {/* 嘴巴 */}
        {petState === "happy" || petState === "eating" ? (
          // 开心嘴巴
          <mesh position={[0, 0.72, 0.38]} rotation={[0.3, 0, 0]}>
            <torusGeometry args={[0.04, 0.012, 8, 16, Math.PI]} />
            <meshBasicMaterial color="#FF6B6B" />
          </mesh>
        ) : petState === "hungry" ? (
          // 饿了嘴巴
          <mesh position={[0, 0.74, 0.38]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshBasicMaterial color="#2D3436" />
          </mesh>
        ) : (
          // 普通微笑
          <mesh position={[0, 0.75, 0.38]} rotation={[-0.2, 0, 0]}>
            <torusGeometry args={[0.03, 0.008, 8, 16, Math.PI]} />
            <meshBasicMaterial color="#FF9999" />
          </mesh>
        )}

        {/* 腮红 */}
        {(petState === "happy" || petState === "shy" || petState === "idle") && (
          <>
            <mesh position={[-0.22, 0.8, 0.28]}>
              <circleGeometry args={[0.05, 16]} />
              <meshBasicMaterial
                color={config.cheekColor}
                transparent
                opacity={petState === "shy" ? 0.8 : 0.5}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh position={[0.22, 0.8, 0.28]}>
              <circleGeometry args={[0.05, 16]} />
              <meshBasicMaterial
                color={config.cheekColor}
                transparent
                opacity={petState === "shy" ? 0.8 : 0.5}
                side={THREE.DoubleSide}
              />
            </mesh>
          </>
        )}

        {/* 小手 */}
        <mesh position={[-0.32, 0.35, 0.2]} rotation={[0.5, 0.3, -0.4]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial color={config.bodyColor} roughness={0.7} />
        </mesh>
        <mesh position={[0.32, 0.35, 0.2]} rotation={[0.5, -0.3, 0.4]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial color={config.bodyColor} roughness={0.7} />
        </mesh>

        {/* 小脚 */}
        <mesh position={[-0.15, -0.08, 0.15]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial color={config.bodyColor} roughness={0.7} />
        </mesh>
        <mesh position={[0.15, -0.08, 0.15]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial color={config.bodyColor} roughness={0.7} />
        </mesh>

        {/* 尾巴 */}
        <CuteTail config={config} petType={petType} petState={petState} />

        {/* 特效 */}
        {showSparks && (
          <Sparkles
            count={petState === "happy" ? 20 : 10}
            scale={2.5}
            size={3}
            speed={0.5}
            color={config.sparkColor}
            opacity={0.7}
          />
        )}

        {showHeart && (
          <>
            <Sparkles
              count={8}
              scale={3}
              size={4}
              speed={0.3}
              color="#FF69B4"
              opacity={0.8}
            />
          </>
        )}

        {showShy && (
          <Sparkles
            count={5}
            scale={2}
            size={2}
            speed={0.2}
            color="#FFB6C1"
            opacity={0.6}
          />
        )}
      </Float>
    </group>
  );
}

function PetCanvas() {
  const petState = useAppStore((s) => s.petState);
  const petType = useAppStore((s) => s.petType) || "cat";

  return (
    <Canvas
      camera={{ position: [0, 0.8, 3], fov: 45 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      {/* 柔和的环境光 */}
      <ambientLight intensity={0.6} />

      {/* 主光源 */}
      <directionalLight position={[5, 8, 5]} intensity={0.8} castShadow />

      {/* 补光 */}
      <pointLight position={[-3, 3, 3]} intensity={0.3} color="#FFF5E6" />
      <pointLight position={[3, 2, 4]} intensity={0.25} color="#FFE4C4" />

      {/* 底部反光 */}
      <pointLight position={[0, -2, 2]} intensity={0.15} color="#E8E8E0" />

      <Suspense fallback={null}>
        <CutePet petType={petType} petState={petState} />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2}
        autoRotate={petState === "idle"}
        autoRotateSpeed={0.3}
      />
    </Canvas>
  );
}

export default function Pet3D({ onInteraction }: Pet3DProps) {
  return (
    <div
      onClick={onInteraction}
      style={{ width: "100%", height: "100%", cursor: "pointer" }}
    >
      <PetCanvas />
    </div>
  );
}

export { petConfigs };
