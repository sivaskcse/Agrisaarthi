import React, { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useApp } from "../../contexts/AppContext";
import { useAuth } from "../../contexts/AuthContext";
import {
  aiService,
  fileToBase64,
  validateImageFile,
} from "../../utils/aiIntegration";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../config/firebase";
import {
  Upload,
  Camera,
  X,
  Loader,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

const ImageDiagnosis = () => {
  const { t } = useTranslation();
  const { currentLanguage, userLocation } = useApp();
  const { currentUser } = useAuth();
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [diagnosis, setDiagnosis] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleImageSelect = (file) => {
    try {
      validateImageFile(file);
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
      setDiagnosis(null);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    handleImageSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    handleImageSelect(file);
  };

  const clearImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setDiagnosis(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDiagnosis = async () => {
    if (!selectedImage) return;

    setIsDiagnosing(true);
    setError("");

    try {
      // Call only your local Flask API
      const diagnosisResult = await aiService.predictLocalDisease(
        selectedImage,
        currentLanguage.code
      );

      setDiagnosis(diagnosisResult);

      // Save to Firestore if user is logged in
      if (currentUser) {
        await addDoc(collection(db, "queries"), {
          userId: currentUser.uid,
          type: "image",
          text: `Plant disease diagnosis - ${diagnosisResult.disease}`,
          response: `Disease: ${diagnosisResult.disease}, Confidence: ${(
            diagnosisResult.confidence * 100
          ).toFixed(1)}%`,
          diagnosis: diagnosisResult,
          language: currentLanguage.code,
          location: userLocation?.formatted || "",
          createdAt: new Date(),
        });
      }
    } catch (error) {
      console.error("Error diagnosing image:", error);
      setError(
        t("diagnosisError") || "Failed to analyze image. Please try again."
      );
    } finally {
      setIsDiagnosing(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "low":
        return "text-green-600 bg-green-100";
      case "medium":
        return "text-yellow-600 bg-yellow-100";
      case "high":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {t("diagnosisTitle")}
        </h2>
        <p className="text-gray-600">{t("diagnosisSubtitle")}</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Image Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? "border-green-500 bg-green-50"
            : "border-gray-300 hover:border-green-400"
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {imagePreview ? (
          <div className="relative">
            <img
              src={imagePreview}
              alt="Selected crop"
              className="max-w-full max-h-64 mx-auto rounded-lg shadow-md"
            />
            <button
              onClick={clearImage}
              className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center space-x-4">
              <Upload className="h-12 w-12 text-gray-400" />
              <Camera className="h-12 w-12 text-gray-400" />
            </div>
            <div>
              <p className="text-lg font-medium text-gray-700">
                {t("dropImageHere") ||
                  "Drop your plant image here or click to browse"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {t("supportedFormats") || "Supports JPG, PNG, WEBP (max 10MB)"}
              </p>
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors"
            >
              {t("selectImage") || "Select Image"}
            </button>
          </div>
        )}
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="hidden"
      />

      {/* Action Buttons */}
      {selectedImage && (
        <div className="flex justify-center space-x-4 mt-6">
          <button
            onClick={clearImage}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
          >
            {t("clearImage") || "Clear Image"}
          </button>
          <button
            onClick={handleDiagnosis}
            disabled={isDiagnosing}
            className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {isDiagnosing && <Loader className="h-4 w-4 animate-spin" />}
            <span>
              {isDiagnosing
                ? t("analyzing") || "Analyzing..."
                : t("diagnosePlant") || "Diagnose Plant"}
            </span>
          </button>
        </div>
      )}

      {/* Diagnosis Results */}
      {diagnosis && (
        <div className="mt-8 p-6 bg-gray-50 rounded-lg">
          {diagnosis.error ? (
            <div className="flex items-center space-x-2 text-red-600">
              <AlertCircle className="h-5 w-5" />
              <span>{diagnosis.error}</span>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Plant Information */}
              {diagnosis.plantInfo && (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2">
                    {t("plantIdentified") || "Plant Identified"}
                  </h4>
                  <div className="text-blue-700">
                    <p>
                      <strong>{t("plantName")}:</strong>{" "}
                      {diagnosis.plantInfo.name}
                    </p>
                    {diagnosis.plantInfo.commonNames &&
                      diagnosis.plantInfo.commonNames.length > 0 && (
                        <p>
                          <strong>{t("commonNames")}:</strong>{" "}
                          {diagnosis.plantInfo.commonNames.join(", ")}
                        </p>
                      )}
                    <p>
                      <strong>{t("identificationConfidence")}:</strong>{" "}
                      {(diagnosis.plantInfo.probability * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              )}

              {/* Disease Detection */}
              <div className="flex items-start space-x-3">
                {diagnosis.isHealthy ? (
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5" />
                ) : (
                  <AlertCircle className="h-6 w-6 text-orange-500 mt-0.5" />
                )}
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {t("diseaseDetected") || "Disease Detected"}
                  </h3>
                  <p className="text-gray-600">{diagnosis.disease}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm text-gray-500">
                      {t("confidence")}:
                    </span>
                    <span className="text-sm font-medium">
                      {(diagnosis.confidence * 100).toFixed(1)}%
                    </span>
                    {diagnosis.severity !== "none" && (
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(
                          diagnosis.severity
                        )}`}
                      >
                        {diagnosis.severity?.toUpperCase()}
                      </span>
                    )}
                    {diagnosis.isHealthy && (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        HEALTHY
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Treatment Recommendations */}
              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-800 mb-2">
                  {t("treatmentRecommendations") || "Treatment Recommendations"}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {diagnosis.treatment}
                </p>
              </div>

              {/* Prevention Tips */}
              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-800 mb-2">
                  {t("preventionTips") || "Prevention Tips"}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {diagnosis.prevention}
                </p>
              </div>

              {/* Similar Images */}
              {diagnosis.similarImages &&
                diagnosis.similarImages.length > 0 && (
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      {t("similarImages") || "Similar Images"}
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {diagnosis.similarImages
                        .slice(0, 6)
                        .map((image, index) => (
                          <img
                            key={index}
                            src={image.url}
                            alt={`Similar plant ${index + 1}`}
                            className="w-full h-20 object-cover rounded-lg border border-gray-200"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        ))}
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ImageDiagnosis;
