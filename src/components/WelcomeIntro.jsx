import React, { useEffect, useState } from "react";
import NodeGraph from "./NodeGraph";

function playChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 — soft ascending arpeggio
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = now + i * 0.12;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.7);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.75);
    });
    setTimeout(() => ctx.close().catch(() => {}), 1200);
  } catch {}
}

export default function WelcomeIntro() {
  const [show, setShow] = useState(() => {
    try { return sessionStorage.getItem("moin-intro-seen") !== "1"; } catch { return true; }
  });
  const [exiting, setExiting] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [show]);

  function dismiss(delay) {
    try { sessionStorage.setItem("moin-intro-seen", "1"); } catch {}
    setExiting(true);
    setTimeout(() => setShow(false), delay);
  }

  function enter() {
    playChime();
    if (window.speechSynthesis) {
      setTimeout(() => {
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(
            "Welcome to Mohammad Moinuddin's portfolio. How may I help you?"
          );
          utter.rate = 1.0;
          utter.pitch = 1.0;
          const voices = window.speechSynthesis.getVoices();
          const preferred = voices.find((v) => /en-US|en-GB|en-IN/i.test(v.lang) && /female|zira|samantha|google us english/i.test(v.name));
          if (preferred) utter.voice = preferred;
          utter.onstart = () => setSpeaking(true);
          utter.onend = () => setSpeaking(false);
          window.speechSynthesis.speak(utter);
        } catch {}
      }, 480);
    }
    dismiss(1600);
  }

  function skip() {
    dismiss(500);
  }

  if (!show) return null;

  const name = "MOHAMMAD MOINUDDIN";

  return (
    <div className={`intro-overlay ${exiting ? "intro-exit" : ""}`}>
      <NodeGraph />
      <div className="intro-orb-wrap">
        <div className={`intro-orb ${speaking ? "intro-orb-speaking" : ""}`}>
          <div className="orb-wave"><span /><span /><span /><span /><span /></div>
        </div>
      </div>
      <div className="intro-name">
        {name.split("").map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 32}ms` }}>{ch === " " ? "\u00A0" : ch}</span>
        ))}
      </div>
      <p className="intro-tagline">Welcome to Mohammad Moinuddin's portfolio. How may I help you?</p>
      <div className="intro-actions">
        <button className="btn btn-primary" onClick={enter}>🔊 Enter portfolio</button>
        <button className="intro-skip" onClick={skip}>Skip intro</button>
      </div>
    </div>
  );
}
