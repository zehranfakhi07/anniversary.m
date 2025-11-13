import React, { useEffect, useRef, useState } from "react";
import textConfig from "../textConfig";

type Bg = "blue" | "pink" | "mint" | "lilac";
type Sticker = "heart" | "star" | "cloud" | "sparkle";

const stickerEmoji: Record<Sticker, string> = {
  heart: "💗",
  star: "✨",
  cloud: "☁️",
  sparkle: "🌟",
};

const bgStyles: Record<Bg, { bgColor: string }> = {
  blue: { bgColor: "#CDE8FF" },
  pink: { bgColor: "#FFDCE6" },
  mint: { bgColor: "#DFFCE6" },
  lilac: { bgColor: "#EBDDFE" },
};

interface ActivityPageProps {
  herName?: string;
  onNext?: () => void;
}

export default function ActivityPage({
  herName = "[Her Name]",
  onNext
}: ActivityPageProps) {
  const [message, setMessage] = useState("");
  const [bg, setBg] = useState<Bg>("pink");
  const [sticker, setSticker] = useState<Sticker>("heart");
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [pulse, setPulse] = useState(false);
  const [confetti, setConfetti] = useState(false);

  // handle animations
  useEffect(() => {
    if (!pulse) return;
    const t = setTimeout(() => setPulse(false), 900);
    return () => clearTimeout(t);
  }, [pulse]);

  const popConfetti = () => {
    setConfetti(true);
    setTimeout(() => setConfetti(false), 1000);
  };

  const downloadPreviewAsJpg = async (fileName = `card-${Date.now()}.jpg`) => {
    if (!previewRef.current) return;
    setDownloading(true);
    setPulse(true);
    popConfetti();
    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(previewRef.current, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
      });
      const dataURL = canvas.toDataURL("image/jpeg", 0.92);
      const link = document.createElement("a");
      link.href = dataURL;
      link.download = fileName;
      link.click();
    } catch (err) {
      console.error("html2canvas failed:", err);
      alert("Please install html2canvas (npm install html2canvas)");
    } finally {
      setDownloading(false);
    }
  };

  const clearAll = () => {
    setMessage("");
    setBg("pink");
    setSticker("heart");
  };

  return (
    <div className="font-display relative min-h-screen flex flex-col items-center px-4 sm:px-6 md:px-8 py-6">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-full bg-[#f04299] flex items-center justify-center text-white text-base font-bold shadow-sm">
            💌
          </div>
          <div>
            <h2 className="text-[#f04299] text-lg font-bold leading-tight">
              {textConfig.activity.headerTitle}
            </h2>
            <div className="text-xs text-[#9a4c73]">
              {textConfig.activity.headerSubtitle}
            </div>
          </div>
        </div>

        {/* Main Panel */}
        <div className="bg-[#FFF8E7] rounded-2xl p-4 sm:p-5 md:p-6 border border-pink-200 shadow-md">
          {/* Card Preview */}
          <div className="flex justify-center">
            <div
              ref={previewRef}
              className={`relative w-[80vw] max-w-[340px] sm:w-[68vw] md:w-72 rounded-xl shadow-md transform transition-all ${
                pulse ? "animate-pulse-card" : "animate-entrance"
              }`}
              style={{
                background: bgStyles[bg].bgColor,
                aspectRatio: "3 / 4",
                padding: "1rem",
              }}
            >
              {confetti && (
                <div className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-visible">
                  <div className="confetti-container">
                    <span className="confetti c1" />
                    <span className="confetti c2" />
                    <span className="confetti c3" />
                    <span className="confetti c4" />
                    <span className="confetti c5" />
                  </div>
                </div>
              )}

              {/* Sticker */}
              <div className="absolute left-3 top-3 text-3xl animate-bounce-slow">
                {stickerEmoji[sticker]}
              </div>

              {/* Message */}
              <div className="w-full h-full flex flex-col items-center justify-center text-center px-2">
                <p className="font-handwritten text-base sm:text-lg text-[#1b0d14] whitespace-pre-wrap leading-relaxed">
                  {message || textConfig.activity.defaultCardText}
                </p>
              </div>

              {/* Sparkle */}
              <div className="absolute right-3 bottom-4 text-lg opacity-80 animate-float-slow">
                ✨
              </div>
            </div>
          </div>

          {/* Buttons (outside card) */}
          <div className="flex justify-center gap-3 mt-4">
            <button
              onClick={() => downloadPreviewAsJpg()}
              disabled={downloading}
              className="px-5 py-2.5 rounded-full bg-[#f04299] text-white text-sm font-semibold shadow hover:scale-105 transform transition"
            >
              {downloading ? textConfig.activity.downloadingText : textConfig.activity.downloadButton}
            </button>

            <button
              onClick={clearAll}
              className="px-4 py-2.5 rounded-full bg-[#9be7c4] text-[#07411a] text-sm font-medium shadow hover:brightness-95"
            >
              {textConfig.activity.clearButton}
            </button>
          </div>

          {/* Controls */}
          <div className="mt-4">
            <label className="block text-sm text-[#9a4c73] mb-2">
              {textConfig.activity.createTitle}
            </label>
            <textarea
              id="card-input"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={textConfig.activity.placeholder}
              rows={3}
              className="w-full rounded-lg border border-pink-100 p-3 text-sm sm:text-base font-handwritten placeholder:text-[#CDB4DB]/70 focus:outline-none resize-none bg-transparent"
            />

            <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="text-sm text-[#9a4c73]">{textConfig.activity.chooseBackgroundLabel}</div>
                <div className="flex gap-2">
                  {(["blue", "pink", "mint", "lilac"] as Bg[]).map((b) => (
                    <button
                      key={b}
                      onClick={() => setBg(b)}
                      className={`w-10 h-7 rounded-lg border-2 ${
                        bg === b ? "border-pink-300 scale-105" : "border-transparent"
                      } transform transition`}
                      style={{ background: bgStyles[b].bgColor }}
                      aria-pressed={bg === b}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-sm text-[#9a4c73]">{textConfig.activity.pickStickerLabel}</div>
                <div className="flex gap-2">
                  {(["heart", "star", "cloud", "sparkle"] as Sticker[]).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSticker(s)}
                      className={`px-2 py-1 rounded-lg border ${
                        sticker === s
                          ? "border-pink-300 bg-white/60 scale-105"
                          : "border-transparent bg-white/30"
                      } transition`}
                      aria-pressed={sticker === s}
                    >
                      <span className="text-xl">{stickerEmoji[s]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <div className="flex justify-center mt-6">
            <button
              onClick={onNext}
              className="mt-4 inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#f04299] text-white font-semibold shadow-md transition-all transform hover:scale-105 active:scale-95 hover:shadow-pink-300/50 focus:outline-none focus:ring-4 focus:ring-pink-300"
            >
              {textConfig.activity.continueButton}
            </button>
          </div>
        </div>
      </div>

      {/* Animations & Styles */}
      <style>{`
        @keyframes float-slow { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-6px);} }
        @keyframes entrance { from { opacity: 0; transform: translateY(10px) scale(0.98);} to { opacity: 1; transform: translateY(0) scale(1);} }
        @keyframes pulse-card { 0% { box-shadow: 0 8px 18px rgba(240,66,153,0.06);} 50% { box-shadow: 0 18px 36px rgba(240,66,153,0.12); transform: scale(1.02);} 100% { box-shadow: 0 8px 18px rgba(240,66,153,0.06); transform: scale(1);} }
        @keyframes confetti-fall { 0% { transform: translateY(-10px) rotate(0deg); opacity: 1 } 100% { transform: translateY(80px) rotate(240deg); opacity: 0 } }

        .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
        .animate-entrance { animation: entrance 420ms cubic-bezier(.2,.9,.2,1) forwards; }
        .animate-pulse-card { animation: pulse-card 900ms ease forwards; }

        .confetti-container { position: relative; width: 120px; height: 0; pointer-events: none; overflow: visible; }
        .confetti { position: absolute; top: 0; left: 50%; width: 8px; height: 12px; border-radius: 2px; opacity: 0.95; transform-origin: center; }
        .confetti.c1 { background: #FFB6C1; left: 35%; animation: confetti-fall 1100ms linear forwards; }
        .confetti.c2 { background: #FFD700; left: 45%; animation: confetti-fall 1000ms linear forwards; animation-delay: 50ms; }
        .confetti.c3 { background: #A2D2FF; left: 55%; animation: confetti-fall 1200ms linear forwards; animation-delay: 80ms; }
        .confetti.c4 { background: #9BE7C4; left: 65%; animation: confetti-fall 1000ms linear forwards; animation-delay: 120ms; }
        .confetti.c5 { background: #EBDDFE; left: 50%; animation: confetti-fall 1150ms linear forwards; animation-delay: 30ms; }
      `}</style>
    </div>
  );
}
