interface VerdictProps {
  status: "processing" | "ready";
  message: string;
  detail?: string;
  score: number | null;
  onRestart: () => void;
}

export function Verdict({
  status,
  message,
  detail,
  score,
  onRestart
}: VerdictProps) {
  if (status === "processing") {
    return (
      <div className="verdict">
        <div className="badge">✨</div>
        <h2>Processing your party vibes...</h2>
        <p>
          Running advanced cake-based simulations. This is very scientific,
          please stand by.
        </p>
        <div className="progress" aria-label="Processing animation" />
      </div>
    );
  }

  return (
    <div className="verdict" role="status" aria-live="polite">
      <h2>{message}</h2>
      {detail ? <p>{detail}</p> : null}
      {typeof score === "number" ? (
        <p className="pill">Vibe score: {score}/120</p>
      ) : null}
      <div className="actions" style={{ justifyContent: "center" }}>
        <button className="button" onClick={onRestart}>
          Try again
        </button>
        <button
          className="button secondary"
          type="button"
          onClick={() => {
            const shareText =
              "I tried to check if I’m worthy for the party. You can try as well: worthy-for-party.vercel.app";
            const xUrl = new URL("https://twitter.com/intent/tweet");
            xUrl.searchParams.set("text", shareText);
            window.open(xUrl.toString(), "_blank");
          }}
        >
          Want to share the word about us on X?
        </button>
      </div>
    </div>
  );
}
