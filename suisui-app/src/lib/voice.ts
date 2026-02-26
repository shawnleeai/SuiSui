"use client";

export interface VoiceConfig {
  lang: string;
  rate: number;
  pitch: number;
  volume: number;
  voiceId?: string;
}

const defaultConfig: VoiceConfig = {
  lang: "zh-CN",
  rate: 0.9,
  pitch: 1.1,
  volume: 1.0,
};

class TTSEngine {
  private synth: SpeechSynthesis | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private config: VoiceConfig = defaultConfig;
  private isSpeaking: boolean = false;
  private onStartCallback?: () => void;
  private onEndCallback?: () => void;

  constructor() {
    if (typeof window !== "undefined") {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices() {
    if (this.synth) {
      this.voices = this.synth.getVoices().filter(v => v.lang.includes("zh") || v.lang.includes("CN"));
    }
  }

  private findBestVoice(voiceId?: string): SpeechSynthesisVoice | null {
    if (voiceId && this.voices.length > 0) {
      const found = this.voices.find(v => v.voiceURI === voiceId);
      if (found) return found;
    }
    
    return this.voices.find(v => v.lang === "zh-CN") || this.voices[0] || null;
  }

  configure(config: Partial<VoiceConfig>) {
    this.config = { ...this.config, ...config };
  }

  speak(text: string, onStart?: () => void, onEnd?: () => void): void {
    if (!this.synth) {
      console.warn("Speech synthesis not supported");
      return;
    }

    this.stop();
    this.onStartCallback = onStart;
    this.onEndCallback = onEnd;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = this.config.lang;
    utterance.rate = this.config.rate;
    utterance.pitch = this.config.pitch;
    utterance.volume = this.config.volume;

    const voice = this.findBestVoice(this.config.voiceId);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.onStartCallback?.();
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.onEndCallback?.();
    };

    utterance.onerror = () => {
      this.isSpeaking = false;
      this.onEndCallback?.();
    };

    this.synth.speak(utterance);
  }

  stop(): void {
    if (this.synth && this.isSpeaking) {
      this.synth.cancel();
      this.isSpeaking = false;
    }
  }

  pause(): void {
    if (this.synth) {
      this.synth.pause();
    }
  }

  resume(): void {
    if (this.synth) {
      this.synth.resume();
    }
  }

  getIsSpeaking(): boolean {
    return this.isSpeaking;
  }

  getAvailableVoices(): SpeechSynthesisVoice[] {
    return this.voices;
  }

  isSupported(): boolean {
    return typeof window !== "undefined" && !!window.speechSynthesis;
  }
}

let ttsInstance: TTSEngine | null = null;

export function getTTS(): TTSEngine {
  if (!ttsInstance) {
    ttsInstance = new TTSEngine();
  }
  return ttsInstance;
}

export function speak(text: string, onStart?: () => void, onEnd?: () => void) {
  getTTS().speak(text, onStart, onEnd);
}

export function stopSpeaking() {
  getTTS().stop();
}

export function isSpeaking(): boolean {
  return getTTS().getIsSpeaking();
}

export function isSupported(): boolean {
  return getTTS().isSupported();
}

export { TTSEngine };
