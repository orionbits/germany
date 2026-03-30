"use client";

import { useEffect, useRef, useState } from "react";
import { useSpeech } from "@/hooks/useSpeech";
import Editor from "@/components/Editor";
import Sentence from "@/components/Sentence";
import FloatingTooltip from "@/components/FloatingTooltip";
import Header from "@/components/Header";

type DictionaryEntry = {
  info: string;
  meaning: string;
};

type ScriptData = {
  sentence: string;
  dictionary: Record<string, DictionaryEntry>;
};

export default function Home() {
  const [script, setScript] = useState("");
  const [data, setData] = useState<ScriptData | null>(null);
  const [tooltip, setTooltip] = useState<any>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);
  const { speak } = useSpeech();

  // 🔄 Load saved data
  useEffect(() => {
    const savedScript = localStorage.getItem("savedScript");
    const savedTheme = localStorage.getItem("theme") as "dark" | "light";

    if (savedScript) setScript(savedScript);
    if (savedTheme) setTheme(savedTheme);

    setMounted(true);
  }, []);

  // 🎨 Apply theme
  useEffect(() => {
    if (!mounted) return;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  // 🧠 Parse JSON
  const handleRun = () => {
    try {
      const parsed: ScriptData = JSON.parse(script);

      const normalized: Record<string, DictionaryEntry> = {};
      Object.keys(parsed.dictionary).forEach((key) => {
        normalized[key.toLowerCase()] = parsed.dictionary[key];
      });

      parsed.dictionary = normalized;

      setData(parsed);
      localStorage.setItem("savedScript", script);
    } catch {
      alert("Invalid JSON! Please check your format.");
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

const handleWordClick = (wordData: any, position: { x: number; y: number }) => {
  if (tooltip?.word === wordData.word) {
    setTooltip(null);
    return;
  }

  setTooltip({
    word: wordData.word,
    info: wordData.info,
    meaning: wordData.meaning,
    x: position.x,
    y: position.y,
  });

  speak(wordData.word);
};

useEffect(() => {
  if (!tooltip) return;

  const handleMouseMove = () => {
    setTooltip(null);
  };

  window.addEventListener("mousemove", handleMouseMove);

  return () => {
    window.removeEventListener("mousemove", handleMouseMove);
  };
}, [tooltip]);

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <div className="container">
        <Header theme={theme} toggleTheme={toggleTheme} />

        {/* INPUT MODE */}
        {!data && (
          <Editor script={script} setScript={setScript} onRun={handleRun} />
        )}

        {/* READER MODE */}
        {data && (
          <div className="reader">
            <Sentence
              data={data}
              onWordClick={handleWordClick}
            />

            <button className="btn-secondary mt-6" onClick={() => setData(null)}>
              ← Back to Editor
            </button>
          </div>
        )}

        {/* TOOLTIP */}
        <FloatingTooltip tooltip={tooltip} />
      </div>
    </div>
  );
}