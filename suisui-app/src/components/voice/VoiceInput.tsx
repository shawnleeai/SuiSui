"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface EnhancedVoiceInputProps {
  onResult: (text: string) => void;
  disabled?: boolean;
}

export default function EnhancedVoiceInput({ onResult, disabled }: EnhancedVoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState<"idle" | "listening" | "processing">("idle");
  const recognitionRef = useRef<unknown>(null);

  const isSupported = typeof window !== "undefined" && 
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  const startListening = useCallback(() => {
    if (disabled || !isSupported) return;

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new SR() as any;
    recognition.lang = "zh-CN";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsListening(true);
      setStatus("listening");
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const results = event.results;
      const lastResult = results[results.length - 1];
      
      if (lastResult.isFinal) {
        const text = lastResult[0].transcript.trim();
        if (text) {
          setStatus("processing");
          onResult(text);
        }
        setTimeout(() => {
          setIsListening(false);
          setStatus("idle");
        }, 500);
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
      setStatus("idle");
    };

    recognition.onend = () => {
      if (status === "listening") {
        setIsListening(false);
        setStatus("idle");
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [disabled, isSupported, onResult, status]);

  const stopListening = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = recognitionRef.current as any;
    if (recognition) {
      recognition.stop();
    }
    setIsListening(false);
    setStatus("idle");
  }, []);

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!isSupported) {
    return (
      <motion.button
        whileTap={{ scale: 0.9 }}
        disabled
        className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 text-gray-400 cursor-not-allowed"
      >
        🎤
      </motion.button>
    );
  }

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={toggleListening}
        disabled={disabled}
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
          isListening
            ? "bg-[#FF6B6B] text-white"
            : "bg-gray-100 text-[#636E72] hover:bg-gray-200"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        {isListening ? (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            🎤
          </motion.div>
        ) : (
          "🎤"
        )}
      </motion.button>
      
      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-[#FF6B6B] text-white text-xs rounded-full whitespace-nowrap"
          >
            正在听...
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
