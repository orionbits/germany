"use client";

type Props = {
  theme: string;
  toggleTheme: () => void;
};

export default function Header({ theme, toggleTheme }: Props) {
  return (
    <div className="header">
      <h1>German Reader</h1>
      <button className="btn-secondary" onClick={toggleTheme}>
        {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
      </button>
    </div>
  );
}