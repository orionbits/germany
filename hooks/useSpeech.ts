"use client";

export function useSpeech() {
  const speak = (word: string) => {
    if (!("speechSynthesis" in window)) {
      console.warn("Speech synthesis not supported");
      return;
    }

    // Cancel any ongoing speech
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "de-DE";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    // Small delay to ensure cancel completes
    setTimeout(() => {
      speechSynthesis.speak(utterance);
    }, 50);
  };

  return { speak };
}