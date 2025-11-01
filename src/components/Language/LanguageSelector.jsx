import React, { useEffect } from "react";
import { Globe } from "lucide-react";

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "kn", label: "Kannada" },
  { code: "te", label: "Telugu" },
  { code: "ta", label: "Tamil" },
  { code: "bn", label: "Bengali" },
  { code: "ml", label: "Malayalam" },
];

const LanguageSelector = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };
  }, []);

  const changeLanguage = (lang) => {
    const select = document.querySelector(".goog-te-combo");
    if (select) {
      select.value = lang;
      select.dispatchEvent(new Event("change"));
    }
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      {/* Button */}
      <button
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "#15803d", // green-700
          color: "white",
          padding: "8px 12px",
          borderRadius: "8px",
          cursor: "pointer",
          border: "none",
        }}
      >
        <Globe size={16} />
        <span style={{ fontSize: "14px" }}>Language</span>
      </button>

      {/* Dropdown */}
      <div
        style={{
          position: "absolute",
          top: "100%",
          right: 0,
          marginTop: "8px",
          width: "160px",
          backgroundColor: "white",
          borderRadius: "8px",
          boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
          zIndex: 50,
        }}
      >
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => changeLanguage(lang.code)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "8px 16px",
              fontSize: "14px",
              color: "#374151", // gray-700
              backgroundColor: "transparent",
              border: "none",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.target.style.backgroundColor = "#f3f4f6") // hover effect
            }
            onMouseLeave={(e) =>
              (e.target.style.backgroundColor = "transparent")
            }
          >
            {lang.label}
          </button>
        ))}
      </div>

      {/* Hidden Google widget */}
      <div id="google_translate_element" style={{ display: "none" }} />
    </div>
  );
};

export default LanguageSelector;
