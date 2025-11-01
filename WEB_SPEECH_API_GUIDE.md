# Web Speech API Integration Guide for AgriSaarthi

## 🎙️ **Overview**

The Web Speech API provides speech recognition and text-to-speech capabilities for web applications. AgriSaarthi uses this API to enable voice interactions in multiple languages.

## 🏗️ **Architecture**

### **Core Components**
1. **SpeechRecognition** - Converts speech to text
2. **SpeechSynthesis** - Converts text to speech
3. **Language Detection** - Automatic language switching
4. **Error Handling** - Robust error management

## 🔧 **Implementation**

### **1. Browser Compatibility Check**

```javascript
const checkSpeechSupport = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const speechSynthesis = window.speechSynthesis;
  
  return {
    recognition: !!SpeechRecognition,
    synthesis: !!speechSynthesis,
    isSecure: window.isSecureContext || window.location.protocol === 'http:'
  };
};
```

**Browser Support**:
- ✅ Chrome/Chromium (Best support)
- ✅ Edge (Good support)
- ⚠️ Firefox (Limited support)
- ❌ Safari (No support for recognition)

### **2. Speech Recognition Setup**

```javascript
class SpeechService {
  constructor() {
    this.recognition = null;
    this.synthesis = window.speechSynthesis;
    this.isListening = false;
    this.currentLanguage = 'en';
  }

  initializeSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.warn('Speech recognition not supported');
      return false;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.maxAlternatives = 1;

    // Event handlers
    this.recognition.onresult = this.handleResult.bind(this);
    this.recognition.onerror = this.handleError.bind(this);
    this.recognition.onend = this.handleEnd.bind(this);

    return true;
  }
}
```

### **3. Language Configuration**

```javascript
setLanguage(languageCode) {
  if (this.recognition) {
    this.recognition.lang = this.getRecognitionLanguage(languageCode);
  }
  this.currentLanguage = languageCode;
}

getRecognitionLanguage(code) {
  const languageMap = {
    'en': 'en-US',
    'hi': 'hi-IN',
    'ta': 'ta-IN',
    'te': 'te-IN',
    'kn': 'kn-IN',
    'ml': 'ml-IN',
    'bn': 'bn-IN',
    'mr': 'mr-IN',
    'gu': 'gu-IN',
    'pa': 'pa-IN',
    'ur': 'ur-PK',
    'ar': 'ar-SA',
    'fr': 'fr-FR',
    'es': 'es-ES',
    'sw': 'sw-KE'
  };
  
  return languageMap[code] || 'en-US';
}
```

### **4. Speech Recognition Process**

```javascript
startListening(callbacks = {}) {
  if (!this.recognition) {
    if (!this.initializeSpeechRecognition()) {
      callbacks.onError?.('Speech recognition not supported');
      return false;
    }
  }

  // Security check
  if (!window.isSecureContext && window.location.protocol !== 'http:') {
    callbacks.onError?.('Speech recognition requires HTTPS or localhost');
    return false;
  }

  this.callbacks = callbacks;
  this.isListening = true;
  
  try {
    this.recognition.start();
    callbacks.onStart?.();
  } catch (error) {
    this.isListening = false;
    callbacks.onError?.('Microphone access denied');
    return false;
  }
  
  return true;
}

handleResult(event) {
  const transcript = event.results[0][0].transcript;
  const confidence = event.results[0][0].confidence;
  
  this.callbacks.onResult?.(transcript, confidence);
}

handleError(event) {
  this.isListening = false;
  const errorMessage = this.getErrorMessage(event.error);
  this.callbacks.onError?.(errorMessage);
}

handleEnd() {
  this.isListening = false;
  this.callbacks.onEnd?.();
}
```

### **5. Text-to-Speech Implementation**

```javascript
speak(text, language = 'en') {
  if (!this.synthesis) {
    console.warn('Speech synthesis not supported');
    return;
  }

  // Stop any current speech
  this.synthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = this.getSynthesisLanguage(language);
  utterance.rate = 0.9;
  utterance.pitch = 1;
  utterance.volume = 1;

  // Find appropriate voice
  const voices = this.synthesis.getVoices();
  const voice = this.findBestVoice(voices, language);
  if (voice) {
    utterance.voice = voice;
  }

  // Event handlers
  utterance.onstart = () => this.isSpeaking = true;
  utterance.onend = () => this.isSpeaking = false;
  utterance.onerror = () => this.isSpeaking = false;

  this.synthesis.speak(utterance);
  return utterance;
}
```

### **6. Voice Selection Algorithm**

```javascript
findBestVoice(voices, language) {
  // First, try exact match
  let voice = voices.find(v => v.lang === language);
  if (voice) return voice;
  
  // Then try language family match
  const langCode = language.split('-')[0];
  voice = voices.find(v => v.lang.startsWith(langCode));
  if (voice) return voice;
  
  // Language-specific fallbacks
  const fallbacks = {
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
  
  if (fallbacks[langCode]) {
    return fallbacks[langCode];
  }
  
  // Default to first available voice
  return voices[0];
}
```

### **7. Error Handling**

```javascript
getErrorMessage(errorType) {
  const errorMessages = {
    'network': 'Network error: Speech service unavailable. Check internet connection.',
    'not-allowed': 'Microphone access denied. Please allow microphone permissions.',
    'no-speech': 'No speech detected. Please try speaking again.',
    'audio-capture': 'Microphone not found. Check microphone connection.',
    'service-not-allowed': 'Speech recognition service not available.',
    'aborted': 'Speech recognition was aborted.',
    'language-not-supported': 'Language not supported for speech recognition.'
  };
  
  return errorMessages[errorType] || `Speech recognition error: ${errorType}`;
}
```

## 🎯 **Integration with React Components**

### **1. Voice Recognition Component**

```javascript
const VoiceRecognition = ({ onResult, onError }) => {
  const { currentLanguage } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  const startListening = () => {
    speechService.startListening({
      onResult: (text, confidence) => {
        setTranscript(text);
        setIsListening(false);
        onResult?.(text, confidence);
      },
      onError: (error) => {
        setIsListening(false);
        onError?.(error);
      },
      onEnd: () => {
        setIsListening(false);
      }
    });
    setIsListening(true);
  };

  return (
    <div className="voice-recognition">
      <button
        onClick={isListening ? stopListening : startListening}
        className={`voice-button ${isListening ? 'listening' : ''}`}
      >
        <Mic className="h-6 w-6" />
      </button>
      {transcript && (
        <p className="transcript">You said: {transcript}</p>
      )}
    </div>
  );
};
```

### **2. Text-to-Speech Integration**

```javascript
const SpeechButton = ({ text, language }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = () => {
    if (isSpeaking) {
      speechService.stopSpeaking();
      setIsSpeaking(false);
    } else {
      const utterance = speechService.speak(text, language);
      setIsSpeaking(true);
      
      utterance.onend = () => setIsSpeaking(false);
    }
  };

  return (
    <button onClick={handleSpeak} className="speech-button">
      {isSpeaking ? <VolumeX /> : <Volume2 />}
    </button>
  );
};
```

## 🔒 **Security Considerations**

### **1. HTTPS Requirement**
```javascript
const checkSecureContext = () => {
  if (!window.isSecureContext && window.location.protocol !== 'http:') {
    throw new Error('Speech recognition requires HTTPS or localhost');
  }
};
```

### **2. Permission Handling**
```javascript
const requestMicrophonePermission = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(track => track.stop());
    return true;
  } catch (error) {
    return false;
  }
};
```

## 🌐 **Multi-language Support**

### **Language Configuration Matrix**

| Language | Recognition Code | Synthesis Code | Voice Availability |
|----------|------------------|----------------|-------------------|
| English  | en-US           | en-US          | ✅ Excellent      |
| Hindi    | hi-IN           | hi-IN          | ✅ Good           |
| Tamil    | ta-IN           | ta-IN          | ✅ Good           |
| Telugu   | te-IN           | te-IN          | ⚠️ Limited        |
| Kannada  | kn-IN           | kn-IN          | ⚠️ Limited        |
| Malayalam| ml-IN           | ml-IN          | ⚠️ Limited        |
| Bengali  | bn-IN           | bn-IN          | ⚠️ Limited        |
| Marathi  | mr-IN           | mr-IN          | ⚠️ Limited        |
| Gujarati | gu-IN           | gu-IN          | ⚠️ Limited        |
| Punjabi  | pa-IN           | pa-IN          | ⚠️ Limited        |
| Urdu     | ur-PK           | ur-PK          | ⚠️ Limited        |

## 🐛 **Common Issues & Solutions**

### **1. Network Errors**
```javascript
// Solution: Implement retry mechanism
const retryRecognition = (maxRetries = 3) => {
  let attempts = 0;
  
  const attempt = () => {
    speechService.startListening({
      onError: (error) => {
        if (error.includes('network') && attempts < maxRetries) {
          attempts++;
          setTimeout(attempt, 1000 * attempts);
        } else {
          handleFinalError(error);
        }
      }
    });
  };
  
  attempt();
};
```

### **2. Microphone Permission Issues**
```javascript
// Solution: Clear permission guidance
const handlePermissionError = () => {
  const instructions = [
    'Click the microphone icon in your browser address bar',
    'Select "Allow" for microphone access',
    'Refresh the page and try again'
  ];
  
  showPermissionDialog(instructions);
};
```

### **3. Browser Compatibility**
```javascript
// Solution: Feature detection and fallbacks
const initializeWithFallback = () => {
  if (!speechService.isRecognitionSupported()) {
    showTextInputFallback();
    return;
  }
  
  if (!speechService.isSynthesisSupported()) {
    disableTextToSpeech();
    return;
  }
  
  initializeFullSpeechFeatures();
};
```

## 📊 **Performance Optimization**

### **1. Voice Loading**
```javascript
// Preload voices for better performance
const preloadVoices = () => {
  const loadVoices = () => {
    const voices = speechSynthesis.getVoices();
    if (voices.length > 0) {
      cacheVoices(voices);
    } else {
      speechSynthesis.onvoiceschanged = loadVoices;
    }
  };
  
  loadVoices();
};
```

### **2. Recognition Optimization**
```javascript
// Optimize recognition settings
const optimizeRecognition = () => {
  recognition.continuous = false; // Better for short commands
  recognition.interimResults = false; // Reduce processing
  recognition.maxAlternatives = 1; // Single result
};
```

## 🎯 **Best Practices**

### **1. User Experience**
- Provide clear visual feedback during listening
- Show transcription in real-time when possible
- Offer text input as fallback
- Handle errors gracefully with helpful messages

### **2. Performance**
- Cache voice selections
- Minimize API calls
- Use appropriate recognition settings
- Implement proper cleanup

### **3. Accessibility**
- Support keyboard navigation
- Provide alternative input methods
- Clear error messages
- Respect user preferences

## 🚀 **Future Enhancements**

### **1. Advanced Features**
- Continuous conversation mode
- Voice command recognition
- Custom wake words
- Noise cancellation

### **2. AI Integration**
- Natural language processing
- Intent recognition
- Context awareness
- Personalized responses

---

**Web Speech API Integration Complete!** 🎙️

This guide provides everything needed to implement robust speech recognition and synthesis in AgriSaarthi, supporting multiple languages and handling various edge cases for a smooth user experience.