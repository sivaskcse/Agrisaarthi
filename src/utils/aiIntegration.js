// aiIntegration.js
import axios from "axios";

// ------------------
// API Keys & Config
// ------------------
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const GOOGLE_TRANSLATE_API_KEY = import.meta.env.VITE_GOOGLE_TRANSLATE_API_KEY;

// ------------------
// Helper Functions
// ------------------
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = (error) => reject(error);
  });
};

export const validateImageFile = (file) => {
  const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  const maxSize = 10 * 1024 * 1024; // 10MB

  if (!validTypes.includes(file.type)) {
    throw new Error(
      "Invalid file type. Please upload JPG, PNG, or WEBP images."
    );
  }

  if (file.size > maxSize) {
    throw new Error("File too large. Please upload images smaller than 10MB.");
  }

  return true;
};

// ------------------
// AI Service Class
// ------------------
export class AIService {
  constructor() {
    this.openaiClient = axios.create({
      baseURL: "https://api.openai.com/v1",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
    });
  }

  // ------------------
  // Google Translate
  // ------------------
  async translateText(text, targetLanguage, sourceLanguage = "auto") {
    try {
      if (
        !GOOGLE_TRANSLATE_API_KEY ||
        GOOGLE_TRANSLATE_API_KEY === "your-google-api-key"
      ) {
        return text;
      }

      const response = await axios.post(
        `https://translation.googleapis.com/language/translate/v2?key=${GOOGLE_TRANSLATE_API_KEY}`,
        {
          q: text,
          target: targetLanguage,
          source: sourceLanguage,
          format: "text",
        }
      );

      return response.data.data.translations[0].translatedText;
    } catch (error) {
      console.error("Translation error:", error);
      return text;
    }
  }

  // ------------------
  // OpenAI Chat for Agriculture Advice
  // ------------------
  async getChatResponse(message, language = "en", context = {}) {
    try {
      if (!OPENAI_API_KEY || OPENAI_API_KEY === "your-openai-api-key") {
        return this.getFallbackResponse(message, language);
      }

      const systemPrompt = this.getSystemPrompt(language, context);

      const response = await this.openaiClient.post("/chat/completions", {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
        max_tokens: 500,
        temperature: 0.7,
      });

      let responseText = response.data.choices[0].message.content;

      if (language !== "en") {
        responseText = await this.translateText(responseText, language, "en");
      }

      return { response: responseText, language, timestamp: new Date() };
    } catch (error) {
      console.error("OpenAI API Error:", error);
      return this.getFallbackResponse(message, language);
    }
  }

  // ------------------
  // Local Disease Prediction (Flask)
  // ------------------
  async predictLocalDisease(imageFile, language = "en") {
    try {
      const imageBase64 = await fileToBase64(imageFile);
      const formData = new FormData();
      formData.append("file", imageFile);

      const response = await axios.post(
        "http://127.0.0.1:5000/api/predict",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      let result = response.data;

      if (language !== "en") {
        if (result.treatment)
          result.treatment = await this.translateText(
            result.treatment,
            language,
            "en"
          );
        if (result.prevention)
          result.prevention = await this.translateText(
            result.prevention,
            language,
            "en"
          );
      }

      return result;
    } catch (error) {
      console.error("Local Disease Prediction API Error:", error);
      return this.getFallbackDiagnosis(language);
    }
  }

  // ------------------
  // Utility Methods
  // ------------------
  getSystemPrompt(language, context) {
    const prompts = {
      en: `You are AgriSaarthi, an expert agricultural AI assistant. Provide helpful, accurate advice about farming, crops, diseases, and agricultural practices in English. Keep responses concise and practical. Always respond in English only. User location: ${
        context.location || "Unknown"
      }`,
      hi: `आप एग्रीसाथी हैं, एक विशेषज्ञ कृषि AI सहायक। खेती, फसलों, बीमारियों और कृषि प्रथाओं के बारे में हिंदी में सहायक, सटीक सलाह प्रदान करें। उत्तर संक्षिप्त और व्यावहारिक रखें। हमेशा केवल हिंदी में उत्तर दें। उपयोगकर्ता स्थान: ${
        context.location || "अज्ञात"
      }`,
      ta: `நீங்கள் அக்ரிசாத்தி, ஒரு நிபுணர் விவசாய AI உதவியாளர். விவசாயம், பயிர்கள், நோய்கள் மற்றும் விவசாய நடைமுறைகள் பற்றி தமிழில் உதவிகரமான, துல்லியமான ஆலோசனை வழங்குங்கள். பதில்களை சுருக்கமாகவும் நடைமுறையாகவும் வைத்துக் கொள்ளுங்கள். எப்போதும் தமிழில் மட்டுமே பதிலளிக்கவும். பயனர் இடம்: ${
        context.location || "தெரியாது"
      }`,
    };
    return prompts[language] || prompts.en;
  }

  calculateSeverity(probability) {
    if (probability >= 0.8) return "high";
    if (probability >= 0.6) return "medium";
    if (probability >= 0.3) return "low";
    return "very low";
  }

  getFallbackResponse(message, language) {
    const fallbacks = {
      en: "I'm here to help with your agricultural questions. Could you please rephrase your question or try again?",
      hi: "मैं आपके कृषि प्रश्नों में मदद के लिए यहाँ हूँ। कृपया अपना प्रश्न दोबारा पूछें या फिर से कोशिश करें?",
      ta: "உங்கள் விவசாய கேள்விகளுக்கு உதவ நான் இங்கே இருக்கிறேன். தயவுசெய்து உங்கள் கேள்வியை மீண்டும் கேட்கவும் அல்லது மீண்டும் முயற்சிக்கவும்?",
    };
    return {
      response: fallbacks[language] || fallbacks.en,
      language,
      timestamp: new Date(),
    };
  }

  getFallbackDiagnosis(language) {
    const fallbacks = {
      en: {
        disease: "Unable to analyze image",
        confidence: 0.0,
        severity: "unknown",
        treatment:
          "Please consult with a local agricultural expert for proper diagnosis.",
        prevention:
          "Maintain good agricultural practices and monitor plants regularly.",
      },
      hi: {
        disease: "छवि का विश्लेषण करने में असमर्थ",
        confidence: 0.0,
        severity: "अज्ञात",
        treatment: "उचित निदान के लिए कृपया स्थानीय कृषि विशेषज्ञ से सलाह लें।",
        prevention:
          "अच्छी कृषि प्रथाओं को बनाए रखें और नियमित रूप से पौधों की निगरानी करें।",
      },
      ta: {
        disease: "படத்தை பகுப்பாய்வு செய்ய முடியவில்லை",
        confidence: 0.0,
        severity: "தெரியாது",
        treatment: "சரியான நோயறிதலுக்கு உள்ளூர் விவசாய நிபுணரை அணுகவும்.",
        prevention:
          "நல்ல விவசாய நடைமுறைகளை பராமரித்து தாவரங்களை தொடர்ந்து கண்காணிக்கவும்.",
      },
    };
    return fallbacks[language] || fallbacks.en;
  }
}

// ------------------
// Singleton Export
// ------------------
export const aiService = new AIService();
