import React, { useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import { FaMicrophone, FaVolumeUp, FaExchangeAlt } from "react-icons/fa";

/* ── Background placeholder — swap with your own asset ── */
const BG_IMAGE = "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1600&q=85";

const LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "French", flag: "🇫🇷" },
  { code: "es", label: "Spanish", flag: "🇪🇸" },
  { code: "de", label: "German", flag: "🇩🇪" },
  { code: "hi", label: "Hindi", flag: "🇮🇳" },
  { code: "ta", label: "Tamil", flag: "🇮🇳" },
];

const Translator = () => {
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("ta");
  const [transcribedText, setTranscribedText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isListening, setIsListening] = useState(false);

  let recognition;

  const startListening = () => {
    setIsListening(true);
    recognition = new window.webkitSpeechRecognition();
    recognition.lang = sourceLang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = async (event) => {
      const speechText = event.results[0][0].transcript;
      setTranscribedText(speechText);
      try {
        const response = await axios.get(`https://api.mymemory.translated.net/get?q=${speechText}&langpair=${sourceLang}|${targetLang}`);
        setTranslatedText(response.data.responseData.translatedText);
      } catch (error) {
        console.error("Translation error:", error);
      }
    };

    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const speakText = () => {
    if ("speechSynthesis" in window) {
      const speech = new SpeechSynthesisUtterance(translatedText);
      speech.lang = targetLang;
      window.speechSynthesis.speak(speech);
    } else {
      alert("Speech synthesis not supported in this browser.");
    }
  };

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
  };

  const getFlagFor = (code) => LANGUAGES.find((l) => l.code === code)?.flag || "🌐";

  const selectStyle = {
    width: "100%",
    padding: "14px 40px 14px 44px",
    borderRadius: "16px",
    border: "1.5px solid #e0eaff",
    background: "white",
    fontSize: "15px",
    fontWeight: 600,
    color: "#1e293b",
    outline: "none",
    appearance: "none",
    WebkitAppearance: "none",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(29,78,216,0.06)",
    fontFamily: "inherit",
  };

  return (
    <>
      <Header />

      <div className="relative min-h-screen flex flex-col">
        <img src={BG_IMAGE} alt="Travel background" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "rgba(255,255,255,0.18)" }} />

        <div className="relative z-10 flex flex-col items-center px-4 pt-12 pb-16 min-h-screen">
          {/* Title */}
          <h1 className="text-5xl font-extrabold text-gray-900 mb-10 drop-shadow-sm tracking-tight" style={{ textShadow: "0 2px 12px rgba(255,255,255,0.60)" }}>
            Voice Translator
          </h1>

          {/* ── Main card ── */}
          <div
            className="w-full max-w-2xl rounded-3xl px-8 py-8"
            style={{
              background: "rgba(255,255,255,0.82)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              boxShadow: "0 16px 48px rgba(29,78,216,0.13), 0 4px 16px rgba(0,0,0,0.08)",
              border: "1px solid rgba(255,255,255,0.75)",
            }}>
            {/* ── Language selectors row ── */}
            <div className="flex items-end gap-3 mb-7">
              {/* Source */}
              <div className="flex-1">
                <label className="block text-sm font-bold text-gray-700 mb-2" style={{ letterSpacing: "0.01em" }}>
                  Source Language:
                </label>
                <div className="relative">
                  {/* Flag */}
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg pointer-events-none select-none">{getFlagFor(sourceLang)}</span>
                  <select
                    value={sourceLang}
                    onChange={(e) => setSourceLang(e.target.value)}
                    style={selectStyle}
                    onFocus={(e) => (e.target.style.border = "1.5px solid #3b82f6")}
                    onBlur={(e) => (e.target.style.border = "1.5px solid #e0eaff")}>
                    {LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                  {/* Chevron */}
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Swap button */}
              <button
                onClick={swapLanguages}
                className="flex items-center justify-center flex-shrink-0 mb-0.5 transition-all duration-200 hover:scale-110 active:scale-95"
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "16px",
                  background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)",
                  boxShadow: "0 4px 16px rgba(29,78,216,0.32)",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}>
                <FaExchangeAlt style={{ fontSize: "18px" }} />
              </button>

              {/* Target */}
              <div className="flex-1">
                <label className="block text-sm font-bold text-gray-700 mb-2" style={{ letterSpacing: "0.01em" }}>
                  Target Language:
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg pointer-events-none select-none">{getFlagFor(targetLang)}</span>
                  <select
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    style={selectStyle}
                    onFocus={(e) => (e.target.style.border = "1.5px solid #3b82f6")}
                    onBlur={(e) => (e.target.style.border = "1.5px solid #e0eaff")}>
                    {LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            {/* ── You said ── */}
            <div className="mb-5">
              <h2 className="text-base font-extrabold text-gray-800 mb-2">You said:</h2>
              <div
                className="w-full rounded-2xl px-5 py-4 min-h-[90px] text-sm font-medium text-gray-700 leading-relaxed"
                style={{
                  background: "rgba(241,245,249,0.90)",
                  border: "1.5px solid #e2e8f0",
                  color: transcribedText ? "#1e293b" : "#94a3b8",
                }}>
                {transcribedText || "Tap 'Record' to speak…"}
              </div>
            </div>

            {/* ── Translated ── */}
            <div className="mb-7">
              <h2 className="text-base font-extrabold text-gray-800 mb-2">Translated:</h2>
              <div
                className="w-full rounded-2xl px-5 py-4 min-h-[80px] text-sm font-medium leading-relaxed flex items-start justify-between gap-3"
                style={{
                  background: "rgba(220,252,231,0.75)",
                  border: "1.5px solid #bbf7d0",
                  color: translatedText ? "#166534" : "#45a468",
                }}>
                <span className="flex-1">{translatedText || "Translation will appear here…"}</span>
                <button
                  onClick={speakText}
                  className="flex-shrink-0 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "14px",
                    background: "linear-gradient(135deg,#16a34a,#22c55e)",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                    boxShadow: "0 4px 12px rgba(22,163,74,0.30)",
                  }}>
                  <FaVolumeUp style={{ fontSize: "16px" }} />
                </button>
              </div>
            </div>

            {/* ── Record button ── */}
            <button
              onClick={startListening}
              className="w-full flex items-center justify-center gap-3 font-extrabold text-white text-base transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                padding: "18px",
                borderRadius: "20px",
                background: isListening ? "linear-gradient(135deg,#ef4444,#dc2626)" : "linear-gradient(135deg,#1d4ed8,#1d8ce0)",
                boxShadow: isListening ? "0 8px 24px rgba(239,68,68,0.35)" : "0 8px 24px rgba(29,78,216,0.35)",
                border: "none",
                cursor: "pointer",
                letterSpacing: "0.02em",
              }}>
              <FaMicrophone
                style={{
                  fontSize: "18px",
                  animation: isListening ? "pulse 1s infinite" : "none",
                }}
              />
              {isListening ? "Listening…" : "Start Recording"}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.15); }
        }
      `}</style>
    </>
  );
};

export default Translator;
