"use client";

type Props = {
  script: string;
  setScript: (val: string) => void;
  onRun: () => void;
};

export default function Editor({ script, setScript, onRun }: Props) {
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => setScript(e.target?.result as string);
    reader.readAsText(file);
  };

  const handleDownload = () => {
    const blob = new Blob([script], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "german_script.json";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <>
      <textarea
        value={script}
        onChange={(e) => setScript(e.target.value)}
        placeholder='Paste your JSON here. Example format:
{
  "sentence": "Der Hund läuft schnell.",
  "dictionary": {
    "der": { "info": "article, masculine", "meaning": "the" },
    "hund": { "info": "noun, masculine", "meaning": "dog" },
    "läuft": { "info": "verb", "meaning": "runs" },
    "schnell": { "info": "adverb", "meaning": "fast/quickly" }
  }
}'
      />

      <div className="button-group">
        <button className="btn" onClick={onRun}>
          Translate
        </button>
        <button className="btn-secondary" onClick={handleDownload}>
          Save
        </button>

        <label className="btn-secondary" style={{ cursor: "pointer" }}>
          Load
          <input type="file" hidden onChange={handleFile} />
        </label>
      </div>
    </>
  );
}