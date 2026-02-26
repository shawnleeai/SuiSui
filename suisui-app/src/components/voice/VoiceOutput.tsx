"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { speak, stopSpeaking, isSupported } from "@/lib/voice";

interface VoiceOutputProps {
  text: string;
  isVisible: boolean;
  onComplete?: () => void;
}

export default function VoiceOutput({ text, isVisible, onComplete }: VoiceOutputProps) {
  const [isCurrentlySpeaking, setIsSpeaking] = useState(false);
  const textRef = useRef(text);

  useEffect(() => {
    textRef.current = text;
  }, [text]);

  useEffect(() => {
    if (isVisible && text && isSupported()) {
      speak(text, 
        () => setIsSpeaking(true), 
        () => {
          setIsSpeaking(false);
          onComplete?.();
        }
      );
    }
    
    return () => {
      stopSpeaking();
    };
  }, [text, isVisible, onComplete]);

  const handleToggle = () => {
    if (isCurrentlySpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else if (text) {
      speak(text, () => setIsSpeaking(true), () => setIsSpeaking(false));
    }
  };

  if (!isSupported()) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleToggle}
      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
        isCurrentlySpeaking
          ? "bg-[#FF9F40] text-white animate-pulse"
          : "bg-gray-100 text-[#636E72] hover:bg-gray-200"
      }`}
      title={isCurrentlySpeaking ? "停止朗读" : "朗读文字"}
    >
      {isCurrentlySpeaking ? (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        >
          🔊
        </motion.div>
      ) : (
        <span className="text-sm">🔈</span>
      )}
    </motion.button>
  );
}
