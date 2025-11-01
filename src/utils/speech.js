export class SpeechService {
  constructor() {
    this.recognition = null;
    this.synthesis = window.speechSynthesis;
    this.isListening = false;
    this.isSpeaking = false;
    this.callbacks = {};
    this.currentLanguage = 'en';
  }

  initializeSpeechRecognition() {
    if ('webkitSpeechRecognition' in window) {
      this.recognition = new webkitSpeechRecognition();
    } else if ('SpeechRecognition' in window) {
      this.recognition = new SpeechRecognition();
    } else {
      console.warn('Speech recognition not supported');
      return false;
    }

    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.maxAlternatives = 1;

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (this.callbacks.onResult) {
        this.callbacks.onResult(transcript);
      }
    };

    this.recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (this.callbacks.onError) {
        this.callbacks.onError(event.error);
      }
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (this.callbacks.onEnd) {
        this.callbacks.onEnd();
      }
    };

    return true;
  }

  setLanguage(languageCode) {
    if (this.recognition) {
      this.recognition.lang = languageCode;
    }
    this.currentLanguage = languageCode;
  }

  startListening(callbacks = {}) {
    if (!this.recognition) {
      if (!this.initializeSpeechRecognition()) {
        if (callbacks.onError) {
          callbacks.onError('Speech recognition not supported. Please use Chrome browser with HTTPS or localhost.');
        }
        return false;
      }
    }

    // Check if we're in a secure context (HTTPS or localhost)
    if (!window.isSecureContext && window.location.protocol !== 'http:') {
      if (callbacks.onError) {
        callbacks.onError('Speech recognition requires HTTPS or localhost.');
      }
      return false;
    }

    this.callbacks = callbacks;
    this.isListening = true;
    
    try {
      this.recognition.start();
    } catch (error) {
      this.isListening = false;
      if (callbacks.onError) {
        callbacks.onError('Please allow microphone access and try again.');
      }
      return false;
    }
    
    return true;
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }

  speak(text, language = 'en') {
    if (!this.synthesis) {
      console.warn('Speech synthesis not supported');
      return;
    }

    // Stop any current speech
    this.synthesis.cancel();
    this.isSpeaking = true;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Handle speech events
    utterance.onstart = () => {
      this.isSpeaking = true;
    };
    
    utterance.onend = () => {
      this.isSpeaking = false;
    };
    
    utterance.onerror = () => {
      this.isSpeaking = false;
    };

    // Find appropriate voice
    const voices = this.synthesis.getVoices();
    const voice = this.findBestVoice(voices, language);
    if (voice) {
      utterance.voice = voice;
    }

    this.synthesis.speak(utterance);
    
    return utterance;
  }

  stopSpeaking() {
    if (this.synthesis) {
      this.synthesis.cancel();
      this.isSpeaking = false;
    }
  }

  // Find the best voice for the given language
  findBestVoice(voices, language) {
    // First, try to find exact match
    let voice = voices.find(v => v.lang === language);
    if (voice) return voice;
    
    // Then try to find language family match (e.g., 'en' for 'en-US')
    const langCode = language.split('-')[0];
    voice = voices.find(v => v.lang.startsWith(langCode));
    if (voice) return voice;
    
    // Language-specific fallbacks
    const languageFallbacks = {
      'hi': voices.find(v => v.lang.includes('hi') || v.name.toLowerCase().includes('hindi')),
      'ta': voices.find(v => v.lang.includes('ta') || v.name.toLowerCase().includes('tamil')),
      'te': voices.find(v => v.lang.includes('te') || v.name.toLowerCase().includes('telugu')),
      'kn': voices.find(v => v.lang.includes('kn') || v.name.toLowerCase().includes('kannada')),
      'ml': voices.find(v => v.lang.includes('ml') || v.name.toLowerCase().includes('malayalam')),
      'bn': voices.find(v => v.lang.includes('bn') || v.name.toLowerCase().includes('bengali')),
      'mr': voices.find(v => v.lang.includes('mr') || v.name.toLowerCase().includes('marathi')),
      'gu': voices.find(v => v.lang.includes('gu') || v.name.toLowerCase().includes('gujarati')),
      'pa': voices.find(v => v.lang.includes('pa') || v.name.toLowerCase().includes('punjabi')),
      'ur': voices.find(v => v.lang.includes('ur') || v.name.toLowerCase().includes('urdu'))
    };
    
    if (languageFallbacks[langCode]) {
      return languageFallbacks[langCode];
    }
    
    // Default to first available voice
    return voices[0];
  }

  // Get available voices for a language
  getAvailableVoices(language = null) {
    const voices = this.synthesis.getVoices();
    if (!language) return voices;
    
    const langCode = language.split('-')[0];
    return voices.filter(v => v.lang.startsWith(langCode));
  }

  // Check if speech synthesis is supported
  isSupported() {
    return 'speechSynthesis' in window;
  }

  // Check if speech recognition is supported
  isRecognitionSupported() {
    return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  }
}

export const speechService = new SpeechService();