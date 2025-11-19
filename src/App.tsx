import { useCallback, useMemo, useRef, useState } from "react";
import { PartyForm } from "./components/PartyForm";
import { Verdict } from "./components/Verdict";
import type { PartyFormData } from "./types";

type Stage = "form" | "processing" | "verdict";

const punchlines = [
  "Relax kid, fix your X growth graph first — the party can wait 😂",
  "Bro, focus on getting some followers on X before asking for party entry 😂",
  "Chill kiddo, level up your X account first, then we’ll talk about parties 😂",
  "Forget the party for now, go rescue your X engagement — it’s on life support 😂",
  "Go kid, focus on growing your X account instead of checking for party 😂"
];

export default function App() {
  const [stage, setStage] = useState<Stage>("form");
  const [verdictMessage, setVerdictMessage] = useState<string>("");
  const timerRef = useRef<number | null>(null);

  const isSubmitting = useMemo(() => stage === "processing", [stage]);

  const reset = useCallback(() => {
    setStage("form");
    setVerdictMessage("");
  }, []);

  const handleSubmit = useCallback((data: PartyFormData) => {
    // Clear any existing timers to avoid overlapping verdicts.
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    setStage("processing");
    timerRef.current = window.setTimeout(() => {
      const message =
        punchlines[Math.floor(Math.random() * punchlines.length)];
      setVerdictMessage(message);
      setStage("verdict");
    }, 1200);
  }, []);

  return (
    <div className="app-shell">
      <div className="card">
        {stage === "form" && (
          <PartyForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
        )}
        {stage === "processing" && (
          <Verdict
            status="processing"
            message=""
            detail=""
            score={null}
            onRestart={reset}
          />
        )}
        {stage === "verdict" && (
          <Verdict
            status="ready"
            message={verdictMessage}
            detail=""
            score={null}
            onRestart={reset}
          />
        )}
      </div>
    </div>
  );
}
