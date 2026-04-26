import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

type Props = {
  focus: "email" | "password" | null;
};

const HumanAvatar: React.FC<Props> = ({ focus }) => {
  const { scene } = useGLTF("/human.glb");
  const ref = useRef<any>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (!ref.current) return;

    // 👤 idle breathing motion
    ref.current.position.y = Math.sin(t * 2) * 0.05;

    // 👀 EMAIL → active looking mode
    if (focus === "email") {
      ref.current.rotation.y = Math.sin(t) * 0.2;
      ref.current.scale.set(1.02, 1.02, 1.02);
    }

    // 😳 PASSWORD → shy / head down feel
    if (focus === "password") {
      ref.current.rotation.x = 0.2;
      ref.current.scale.set(0.98, 0.98, 0.98);
    }

    // 😐 idle
    if (!focus) {
      ref.current.rotation.x = 0;
      ref.current.scale.set(1, 1, 1);
    }
  });

  return <primitive ref={ref} object={scene} scale={1.5} />;
};

export default HumanAvatar;