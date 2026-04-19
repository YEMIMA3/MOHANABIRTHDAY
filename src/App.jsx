import React, { useEffect, useState, useRef } from "react";

// ── Import your video from src/assets ──
// Replace "your-video.mp4" with your actual file name
import memoryVideo from "./assets/babes.mp4";

const LETTER = `My dear Babes 💖,

హలో మేడమ్… ఏమిటీ, పుట్టినరోజు శుభాకాంక్షలు అనుకున్నావా? కాదురా 😁
నీకు ఒకటి చెప్పనా… మన అందరి జీవితంలో ఒక వ్యక్తి ఉంటాడు… లోకం అంతా తిరిగినా, చివరికి చేరుకోవాల్సింది ఇంటికే. ఎంత మందితో స్నేహం చేసినా, తిరిగి రావాల్సింది వాళ్ల దగ్గరికి. ఆ వ్యక్తిని వదలలేం… 

మనము మొదటిసారి కలిసిన రోజు 8th class. అప్పట్లో మనకి అంతగా పరిచయం కూడా లేదు, complete strangers లా ఉన్నాం. కానీ మెల్లగా మనం ఒకరినొకరం అర్థం చేసుకోవడం ప్రారంభించాం. 10th class వచ్చేసరికి ఎప్పుడు ఇంత దగ్గరయ్యామో నాకు కూడా తెలియదు.

ఎందుకు ఇంత దగ్గరయ్యామో తెలియదు, కానీ నిన్ను చూసి నేనే ఈ universe ని నమ్మడం start చేశాను. మనం తిట్టుకున్నాం, కొట్టుకున్నాం, కొన్ని సార్లు మాట్లాడుకోలేదు కూడా. అయినా నువ్వు ఎక్కడికీ వెళ్లలేదని నాకు తెలుసు, నేను ఎక్కడికీ వెళ్లలేదని నీకు తెలుసు.

2018లో ఆ ఆరెంజ్ తొక్కలతో 😂 మొదలైన మన ప్రయాణం… ఇలాగే కొనసాగాలి… ఇంకా చాలా సంవత్సరాలు అలాగే ఉండాలి.

ప్రతి సంవత్సరం కేక్ తీసుకుని నీ ఇంటికి వచ్చేదాన్ని… ఈసారి కేక్ తీసుకుని రాలేకపోయినా, ఈ message పంపిస్తున్నాను.

నీ పిచ్చి అంతా నాకే సొంతం అని ఆశిస్తున్నాను… 💖

పుట్టినరోజు శుభాకాంక్షలు నా బంగారం… I lub youuu ❤

Forever yours,
Nee pichidhiiii 💌`;

// ── Floating hearts background ──
function FloatingHearts() {
  const hearts = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${5 + Math.random() * 90}%`,
    delay: `${Math.random() * 6}s`,
    duration: `${5 + Math.random() * 5}s`,
    size: `${14 + Math.random() * 18}px`,
    opacity: 0.15 + Math.random() * 0.25,
  }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
      {hearts.map((h) => (
        <div
          key={h.id}
          style={{
            position: "absolute",
            bottom: "-40px",
            left: h.left,
            fontSize: h.size,
            opacity: h.opacity,
            animation: `floatUp ${h.duration} ${h.delay} infinite ease-in`,
          }}
        >
          ❤️
        </div>
      ))}
      <style>{`
        @keyframes floatUp {
          0%   { transform: translateY(0) rotate(-10deg); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(-110vh) rotate(10deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ── Confetti burst ──
function Confetti({ active }) {
  const pieces = Array.from({ length: 48 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    color: ["#ff6b9d", "#ffb6c1", "#ff8fab", "#ff1493", "#ffd700", "#ff69b4"][i % 6],
    delay: `${Math.random() * 0.8}s`,
    duration: `${1.2 + Math.random() * 1}s`,
    size: `${6 + Math.random() * 8}px`,
  }));
  if (!active) return null;
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 100, overflow: "hidden" }}>
      {pieces.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            top: "-10px",
            left: p.left,
            width: p.size,
            height: p.size,
            borderRadius: "2px",
            background: p.color,
            animation: `confettiFall ${p.duration} ${p.delay} ease-in forwards`,
          }}
        />
      ))}
      <style>{`
        @keyframes confettiFall {
          0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ── Letter (step 2) ──
function Letter({ onDone }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const idx = useRef(0);

  useEffect(() => {
    idx.current = 0;
    const iv = setInterval(() => {
      idx.current++;
      setDisplayed(LETTER.slice(0, idx.current));
      if (idx.current >= LETTER.length) {
        clearInterval(iv);
        setDone(true);
        setTimeout(onDone, 2000);
      }
    }, 28);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(135deg,#1a0008 0%,#3d0018 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "2rem", boxSizing: "border-box",
    }}>
      <div style={{
        background: "linear-gradient(135deg,#fff8fa,#fff0f4)",
        borderRadius: "16px", padding: "2rem 1.75rem",
        maxWidth: "420px", width: "100%",
        boxShadow: "0 20px 60px #00000077",
        fontFamily: "Georgia, serif",
        border: "1px solid #ffb6c155",
        position: "relative", overflow: "hidden",
      }}>
        {/* decorative corner */}
        <div style={{ position: "absolute", top: 0, right: 0, width: "60px", height: "60px",
          background: "linear-gradient(135deg,#ff6b9d33,transparent)", borderRadius: "0 16px 0 100%" }} />

        <p style={{
          color: "#3d0018", fontSize: "0.95rem", lineHeight: "1.85",
          whiteSpace: "pre-wrap", margin: 0, minHeight: "12rem",
        }}>
          {displayed}
          {!done && <span style={{ animation: "blink 0.8s infinite", borderRight: "2px solid #e74c3c", marginLeft: "1px" }}>&nbsp;</span>}
        </p>

        {done && (
          <div style={{ textAlign: "center", marginTop: "1rem", fontSize: "1.5rem", animation: "fadeIn 0.8s ease" }}>
            💖 💌 💖
          </div>
        )}
      </div>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
}

// ── Video (step 3) ──
function MemoryVideo({ onDone }) {
  const videoRef = useRef(null);

  return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(135deg,#1a0008,#3d0018)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: "2rem", boxSizing: "border-box", gap: "1.25rem",
    }}>
      <p style={{ color: "#ffb6c1", fontFamily: "Georgia, serif", fontSize: "1.15rem", letterSpacing: "0.06em" }}>
        Our Memories 💕
      </p>
      <div style={{
        width: "100%", maxWidth: "400px", borderRadius: "16px", overflow: "hidden",
        boxShadow: "0 20px 60px #00000088",
        border: "3px solid #ff6b9d55",
      }}>
        <video
          ref={videoRef}
          src={memoryVideo}
          autoPlay
          playsInline
          controls
          onEnded={onDone}
          style={{ width: "100%", display: "block", maxHeight: "70vh", background: "#000" }}
        />
      </div>
      <button
        onClick={onDone}
        style={{
          padding: "0.6rem 1.75rem",
          background: "transparent", border: "1px solid #ff6b9d88",
          borderRadius: "999px", color: "#ffb6c1",
          fontFamily: "Georgia, serif", fontSize: "0.85rem",
          cursor: "pointer", letterSpacing: "0.05em",
          transition: "all 0.25s",
        }}
        onMouseEnter={(e) => { e.target.style.background = "#ff6b9d22"; }}
        onMouseLeave={(e) => { e.target.style.background = "transparent"; }}
      >
        Skip →
      </button>
    </div>
  );
}

// ── Final declaration (step 4) ──
function FinalStep({ onReplay }) {
  const [showPromise, setShowPromise] = useState(false);

  useEffect(() => { setTimeout(() => setShowPromise(true), 2200); }, []);

  return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(135deg,#1a0008,#3d0018)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: "2rem", boxSizing: "border-box", textAlign: "center", gap: "1.5rem",
    }}>
      <div style={{ animation: "heartbeat 1.2s ease infinite", fontSize: "4rem" }}>❤️</div>

      <h1 style={{
        fontFamily: "Georgia, serif", color: "#ff6b9d",
        fontSize: "clamp(2rem, 8vw, 3rem)", margin: 0, letterSpacing: "0.04em",
        animation: "fadeSlideUp 1s ease",
      }}>
        I Love You
      </h1>

      {showPromise && (
        <div style={{
          background: "linear-gradient(135deg,#3d0018,#5c0025)",
          border: "1px solid #ff6b9d55", borderRadius: "16px",
          padding: "1.5rem 2rem", maxWidth: "340px",
          animation: "fadeSlideUp 0.8s ease",
          fontFamily: "Georgia, serif",
        }}>
          <p style={{ color: "#ffb6c1", fontSize: "1rem", lineHeight: "1.75", margin: 0 }}>
            I promise you, my love — <br />
            <span style={{ color: "#ff8fab", fontStyle: "italic" }}>I will never leave you.</span><br /><br />
            You are my forever. 🌹
          </p>
        </div>
      )}

      <button
        onClick={onReplay}
        style={{
          marginTop: "1rem", padding: "0.75rem 2rem",
          background: "transparent", border: "1px solid #ff6b9d88",
          borderRadius: "999px", color: "#ffb6c1",
          fontFamily: "Georgia, serif", fontSize: "0.9rem",
          cursor: "pointer", letterSpacing: "0.05em",
          transition: "all 0.25s",
        }}
        onMouseEnter={(e) => { e.target.style.background = "#ff6b9d22"; }}
        onMouseLeave={(e) => { e.target.style.background = "transparent"; }}
      >
        ↩ Replay
      </button>

      <style>{`
        @keyframes heartbeat {
          0%,100% { transform: scale(1); }
          14%     { transform: scale(1.2); }
          28%     { transform: scale(1); }
          42%     { transform: scale(1.15); }
          70%     { transform: scale(1); }
        }
        @keyframes fadeSlideUp {
          from { opacity:0; transform:translateY(20px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </div>
  );
}

// ── Main App ──
export default function App() {
  // steps: 0 = card front, 2 = letter, 3 = slideshow, 4 = final
  const [step, setStep] = useState(0);
  const [cardOpen, setCardOpen] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const handleCardClick = () => {
    if (step !== 0) return;
    setCardOpen(true);
    setTimeout(() => setStep(2), 900); // after flip animation
  };

  const handleReset = () => {
    setStep(0);
    setCardOpen(false);
    setConfetti(false);
  };

  // fire confetti when we hit final step
  useEffect(() => {
    if (step === 4) { setConfetti(true); setTimeout(() => setConfetti(false), 3500); }
  }, [step]);

  return (
    <>
      <FloatingHearts />
      <Confetti active={confetti} />

      {/* ── STEP 0: Greeting Card ── */}
      {step === 0 && (
        <div style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg,#1a0008 0%,#3d0018 60%,#1a0008 100%)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: "1.5rem", boxSizing: "border-box",
          position: "relative", zIndex: 1,
        }}>
          <p style={{
            color: "#ffb6c1", fontFamily: "Georgia, serif",
            fontSize: "1.25rem", letterSpacing: "0.1em",
            marginBottom: "1.5rem", opacity: 0.9,
          }}>
            for you, my love 💌
          </p>

          {/* Card container with 3-D flip */}
          <div
            onClick={handleCardClick}
            style={{
              width: "min(88vw, 320px)", height: "420px",
              perspective: "1200px", cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <div style={{
              width: "100%", height: "100%", position: "relative",
              transformStyle: "preserve-3d",
              transform: cardOpen ? "rotateY(180deg)" : "rotateY(0deg)",
              transition: "transform 0.85s cubic-bezier(0.4,0,0.2,1)",
            }}>

              {/* FRONT */}
              <div style={{
                position: "absolute", inset: 0, backfaceVisibility: "hidden",
                background: "linear-gradient(135deg,#b5003c 0%,#e8174a 45%,#ff6b9d 100%)",
                borderRadius: "18px",
                boxShadow: "0 30px 80px #00000099, inset 0 1px 0 #ffffff22",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                gap: "1rem", border: "1px solid #ffffff22",
              }}>
                {/* Decorative lines */}
                <div style={{ position: "absolute", inset: "16px", borderRadius: "12px", border: "1px solid #ffffff22" }} />
                <div style={{ position: "absolute", inset: "28px", borderRadius: "8px", border: "1px dashed #ffffff11" }} />

                <div style={{ fontSize: "3rem", animation: "pulse 2s ease-in-out infinite" }}>💌</div>
                <h2 style={{
                  fontFamily: "Georgia, serif", color: "#fff",
                  fontSize: "clamp(1.4rem,5vw,1.75rem)", textAlign: "center",
                  letterSpacing: "0.08em", margin: 0,
                  textShadow: "0 2px 8px #00000055",
                }}>
                  Happy Birthday
                </h2>
                <div style={{ display: "flex", gap: "8px", fontSize: "1.5rem" }}>
                  🎈 🎂 🎈
                </div>
                <p style={{ color: "#ffffff99", fontFamily: "Georgia, serif", fontSize: "0.8rem", marginTop: "0.5rem" }}>
                  tap to open ✨
                </p>
              </div>

              {/* BACK (shown briefly during flip then step changes) */}
              <div style={{
                position: "absolute", inset: 0, backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                background: "linear-gradient(135deg,#fff8fa,#fff0f4)",
                borderRadius: "18px",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <div style={{ fontSize: "2rem" }}>💖</div>
              </div>
            </div>
          </div>

          <p style={{ color: "#ff8fab88", fontSize: "1rem", marginTop: "1.5rem", fontFamily: "Georgia, serif" }}>
            made with love, just for you
          </p>
        </div>
      )}

      {/* ── STEP 2: Letter ── */}
      {step === 2 && <Letter onDone={() => setStep(3)} />}

      {/* ── STEP 3: Memory Video ── */}
      {step === 3 && <MemoryVideo onDone={() => setStep(4)} />}

      {/* ── STEP 4: Final ── */}
      {step === 4 && <FinalStep onReplay={handleReset} />}

      <style>{`
        @keyframes pulse {
          0%,100% { transform: scale(1); }
          50%      { transform: scale(1.12); }
        }
        * { -webkit-tap-highlight-color: transparent; }
        body { margin: 0; }
      `}</style>
    </>
  );
}
