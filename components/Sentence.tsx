"use client";

type Props = {
  data: any;
  onWordClick: (word: any, position: { x: number; y: number }) => void;
};

export default function Sentence({ data, onWordClick }: Props) {
  const words = data.sentence.split(/\s+/).filter(Boolean);

  return (
    <div className="sentence">
      {words.map((rawWord: string, i: number) => {
        const clean = rawWord
          .toLowerCase()
          .replace(/[^a-z0-9äöüß]/gi, "");

        const entry = data.dictionary?.[clean];

        return (
          <span
            key={i}
            className="word cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();

              const rect = e.currentTarget.getBoundingClientRect();

              onWordClick(
                {
                  word: clean,
                  info: entry?.info || "Not found",
                  meaning: entry?.meaning || "No translation",
                },
                {
                  x: rect.left + rect.width / 2,
                  y: rect.top,
                }
              );
            }}
          >
            {rawWord}{" "}
          </span>
        );
      })}
    </div>
  );
}