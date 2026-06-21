import { useEffect, useMemo, useState } from "react";

const DIFFICULTIES = {
  beginner: {
    label: "Beginner",
    description: "Smaller grid with a slower sequence.",
    gridSize: 3,
    startingLength: 3,
    flashTime: 700,
    gapTime: 250,
  },

  intermediate: {
    label: "Intermediate",
    description: "Larger grid with a quicker sequence.",
    gridSize: 4,
    startingLength: 4,
    flashTime: 520,
    gapTime: 200,
  },

  advanced: {
    label: "Advanced",
    description: "Largest grid with the fastest sequence.",
    gridSize: 5,
    startingLength: 5,
    flashTime: 380,
    gapTime: 150,
  },
};

const THEMES = {
  midnight: {
    label: "Midnight",
    description: "Near-black background with electric purple highlights.",

    page: "bg-[#121212] text-[#E0E0E0]",

    panel: "border-[#E0E0E0]/20 bg-[#121212] shadow-2xl shadow-black/40",

    secondaryPanel: "border-[#E0E0E0]/15 bg-[#E0E0E0]/5",

    mutedText: "text-[#E0E0E0]/75",
    faintText: "text-[#E0E0E0]/55",
    divider: "border-[#E0E0E0]/15",

    tile: "border-[#E0E0E0]/25 bg-[#E0E0E0]/10 hover:border-[#8A2BE2] hover:bg-[#8A2BE2]/20",

    activeTile:
      "scale-105 border-[#E0E0E0] bg-[#8A2BE2] shadow-[0_0_32px_rgba(138,43,226,0.65)]",

    correctTile: "border-emerald-200 bg-emerald-500 text-white",

    wrongTile: "border-red-200 bg-red-500 text-white",

    primaryButton: "bg-[#8A2BE2] text-white hover:bg-[#7A24CC]",

    secondaryButton:
      "border-[#E0E0E0]/25 bg-[#E0E0E0]/10 text-[#E0E0E0] hover:border-[#8A2BE2] hover:bg-[#8A2BE2]/20",

    selectedOption: "border-[#8A2BE2] bg-[#8A2BE2]/15 ring-2 ring-[#8A2BE2]/30",

    unselectedOption: "border-[#E0E0E0]/20 bg-[#121212] hover:border-[#8A2BE2]",

    badge: "border-[#8A2BE2]/50 bg-[#8A2BE2]/15 text-[#E0E0E0]",

    progressTrack: "bg-[#E0E0E0]/15",
    progressFill: "bg-[#8A2BE2]",

    focus: "focus-visible:outline-[#8A2BE2]",
  },

  daylight: {
    label: "Daylight",
    description: "Light background with deep blue highlights.",

    page: "bg-stone-100 text-slate-900",

    panel: "border-slate-200 bg-white shadow-xl shadow-slate-300/50",

    secondaryPanel: "border-slate-200 bg-slate-50",

    mutedText: "text-slate-600",
    faintText: "text-slate-500",
    divider: "border-slate-200",

    tile: "border-slate-300 bg-slate-200 hover:bg-slate-300",

    activeTile:
      "scale-105 border-blue-700 bg-blue-500 shadow-[0_0_0_5px_rgba(59,130,246,0.2)]",

    correctTile: "border-emerald-700 bg-emerald-500 text-white",

    wrongTile: "border-red-800 bg-red-500 text-white",

    primaryButton: "bg-blue-700 text-white hover:bg-blue-800",

    secondaryButton:
      "border-slate-300 bg-white text-slate-800 hover:bg-slate-100",

    selectedOption: "border-blue-700 bg-blue-50 ring-2 ring-blue-700/15",

    unselectedOption: "border-slate-300 bg-white hover:border-slate-500",

    badge: "border-blue-200 bg-blue-50 text-blue-800",

    progressTrack: "bg-slate-200",
    progressFill: "bg-blue-700",

    focus: "focus-visible:outline-blue-700",
  },
};

function wait(milliseconds) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function getRandomTile(totalTiles) {
  return Math.floor(Math.random() * totalTiles);
}

function createSequence(length, totalTiles) {
  return Array.from({ length }, () => getRandomTile(totalTiles));
}

function App() {
  const [themeKey, setThemeKey] = useState("midnight");
  const [difficultyKey, setDifficultyKey] = useState("beginner");

  const [screen, setScreen] = useState("setup");
  const [resultReason, setResultReason] = useState("incorrect");

  const [sequence, setSequence] = useState([]);
  const [activeTile, setActiveTile] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const [playerIndex, setPlayerIndex] = useState(0);
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [longestSequence, setLongestSequence] = useState(0);

  const [status, setStatus] = useState("Choose your settings to begin.");

  const [announcement, setAnnouncement] = useState("");

  const theme = THEMES[themeKey];
  const difficulty = DIFFICULTIES[difficultyKey];

  const progressPercentage = useMemo(() => {
    if (sequence.length === 0) {
      return 0;
    }

    return Math.min((playerIndex / sequence.length) * 100, 100);
  }, [playerIndex, sequence.length]);

  useEffect(() => {
    if (screen !== "showing" || sequence.length === 0) {
      return undefined;
    }

    let cancelled = false;

    async function displaySequence() {
      setActiveTile(null);
      setFeedback(null);
      setStatus("Watch the sequence");
      setAnnouncement("The sequence is starting.");

      await wait(650);

      for (let index = 0; index < sequence.length; index += 1) {
        if (cancelled) {
          return;
        }

        const tile = sequence[index];

        const row = Math.floor(tile / difficulty.gridSize) + 1;

        const column = (tile % difficulty.gridSize) + 1;

        setActiveTile(tile);

        setAnnouncement(
          `Sequence item ${index + 1}. Row ${row}, column ${column}.`,
        );

        await wait(difficulty.flashTime);

        if (cancelled) {
          return;
        }

        setActiveTile(null);
        await wait(difficulty.gapTime);
      }

      if (!cancelled) {
        setPlayerIndex(0);
        setStatus("Your turn");

        setAnnouncement(
          `Your turn. Repeat the sequence of ${sequence.length} tiles.`,
        );

        setScreen("input");
      }
    }

    displaySequence();

    return () => {
      cancelled = true;
    };
  }, [
    screen,
    sequence,
    difficulty.flashTime,
    difficulty.gapTime,
    difficulty.gridSize,
  ]);

  function startGame() {
    const firstSequence = createSequence(
      difficulty.startingLength,
      difficulty.gridSize ** 2,
    );

    setSequence(firstSequence);
    setRound(1);
    setScore(0);
    setLongestSequence(0);
    setPlayerIndex(0);
    setFeedback(null);
    setResultReason("incorrect");
    setStatus("Watch the sequence");
    setScreen("showing");
  }

  function handleTileClick(tileIndex) {
    if (screen !== "input") {
      return;
    }

    const expectedTile = sequence[playerIndex];

    if (tileIndex !== expectedTile) {
      setFeedback({
        tileIndex,
        type: "wrong",
      });

      setStatus("Incorrect tile");
      setAnnouncement("Incorrect tile. The game is over.");

      window.setTimeout(() => {
        setResultReason("incorrect");
        setScreen("results");
      }, 600);

      return;
    }

    setFeedback({
      tileIndex,
      type: "correct",
    });

    window.setTimeout(() => {
      setFeedback((currentFeedback) => {
        if (
          currentFeedback?.tileIndex === tileIndex &&
          currentFeedback?.type === "correct"
        ) {
          return null;
        }

        return currentFeedback;
      });
    }, 220);

    const nextPlayerIndex = playerIndex + 1;

    if (nextPlayerIndex === sequence.length) {
      const earnedPoints = sequence.length * 10;

      setPlayerIndex(nextPlayerIndex);

      setScore((currentScore) => currentScore + earnedPoints);

      setLongestSequence(sequence.length);
      setStatus("Sequence complete");

      setAnnouncement(
        `Correct. You completed a sequence of ${sequence.length} tiles.`,
      );

      setScreen("roundSuccess");
      return;
    }

    setPlayerIndex(nextPlayerIndex);

    setStatus(`${nextPlayerIndex} of ${sequence.length} correct`);
  }

  function startNextRound() {
    const nextSequence = [...sequence, getRandomTile(difficulty.gridSize ** 2)];

    setSequence(nextSequence);

    setRound((currentRound) => currentRound + 1);

    setPlayerIndex(0);
    setFeedback(null);
    setStatus("Watch the sequence");
    setScreen("showing");
  }

  function finishGame() {
    setResultReason("finished");
    setScreen("results");
  }

  function returnToSetup() {
    setSequence([]);
    setActiveTile(null);
    setFeedback(null);
    setPlayerIndex(0);
    setRound(1);
    setScore(0);
    setLongestSequence(0);

    setStatus("Choose your settings to begin.");

    setScreen("setup");
  }

  const pageClasses = `
    min-h-screen
    transition-colors
    duration-300
    ${theme.page}
  `;

  const panelClasses = `
    rounded-3xl
    border
    p-5
    sm:p-8
    ${theme.panel}
  `;

  const focusClasses = `
    focus-visible:outline
    focus-visible:outline-4
    focus-visible:outline-offset-4
    ${theme.focus}
  `;

  return (
    <div className={pageClasses}>
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <header className="relative mb-6 flex min-h-24 items-center justify-center sm:mb-8">
          <div className="text-center">
            <p
              className={`text-sm font-bold uppercase tracking-[0.24em] ${theme.faintText}`}
            >
              Spatial sequence memory game
            </p>

            <h1
              className={`recall-title mt-1 text-4xl font-bold sm:text-5xl ${
                themeKey === "midnight"
                  ? "recall-title-dark"
                  : "recall-title-light"
              }`}
            >
              Recall Tiles
            </h1>
          </div>

          {screen !== "setup" && (
            <button
              type="button"
              onClick={returnToSetup}
              className={`absolute right-0 top-0 rounded-xl border px-4 py-2 text-sm font-bold transition sm:top-4 ${theme.secondaryButton} ${focusClasses}`}
            >
              Settings
            </button>
          )}
        </header>

        <main className="flex flex-1 items-center justify-center">
          {screen === "setup" && (
            <SetupScreen
              difficultyKey={difficultyKey}
              setDifficultyKey={setDifficultyKey}
              themeKey={themeKey}
              setThemeKey={setThemeKey}
              theme={theme}
              panelClasses={panelClasses}
              focusClasses={focusClasses}
              startGame={startGame}
            />
          )}

          {screen !== "setup" && screen !== "results" && (
            <GameScreen
              difficulty={difficulty}
              theme={theme}
              panelClasses={panelClasses}
              focusClasses={focusClasses}
              sequence={sequence}
              activeTile={activeTile}
              feedback={feedback}
              playerIndex={playerIndex}
              round={round}
              score={score}
              status={status}
              screen={screen}
              progressPercentage={progressPercentage}
              handleTileClick={handleTileClick}
              startNextRound={startNextRound}
              finishGame={finishGame}
            />
          )}

          {screen === "results" && (
            <ResultsScreen
              theme={theme}
              panelClasses={panelClasses}
              focusClasses={focusClasses}
              difficulty={difficulty}
              score={score}
              round={round}
              longestSequence={longestSequence}
              resultReason={resultReason}
              startGame={startGame}
              returnToSetup={returnToSetup}
            />
          )}
        </main>

        <p
          className="sr-only"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {announcement}
        </p>
      </div>
    </div>
  );
}

function SetupScreen({
  difficultyKey,
  setDifficultyKey,
  themeKey,
  setThemeKey,
  theme,
  panelClasses,
  focusClasses,
  startGame,
}) {
  return (
    <section className={`w-full max-w-4xl ${panelClasses}`}>
      <div className="max-w-2xl">
        <span
          className={`inline-flex rounded-full border px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${theme.badge}`}
        >
          Watch · Remember · Repeat
        </span>

        <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
          How many tiles can you remember?
        </h2>

        <p
          className={`mt-4 max-w-xl text-base leading-7 sm:text-lg ${theme.mutedText}`}
        >
          Watch the tiles light up, then select the same tiles in the same
          order. Each completed round adds another tile.
        </p>
      </div>

      <div className={`my-7 border-t ${theme.divider}`} />

      <fieldset>
        <legend className="text-lg font-black">
          1. Choose a difficulty level
        </legend>

        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {Object.entries(DIFFICULTIES).map(([key, option]) => {
            const selected = difficultyKey === key;

            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => setDifficultyKey(key)}
                className={`rounded-2xl border p-4 text-left transition ${
                  selected ? theme.selectedOption : theme.unselectedOption
                } ${focusClasses}`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-black">{option.label}</span>

                  <span className={`text-sm font-bold ${theme.faintText}`}>
                    {option.gridSize} × {option.gridSize}
                  </span>
                </span>

                <span
                  className={`mt-2 block text-sm leading-6 ${theme.mutedText}`}
                >
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-lg font-black">2. Choose a colour theme</legend>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {Object.entries(THEMES).map(([key, option]) => {
            const selected = themeKey === key;

            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => setThemeKey(key)}
                className={`rounded-2xl border p-4 text-left transition ${
                  selected ? theme.selectedOption : theme.unselectedOption
                } ${focusClasses}`}
              >
                <span className="flex items-center gap-3">
                  <ThemePreview themeKey={key} />

                  <span>
                    <span className="block font-black">{option.label}</span>

                    <span className={`mt-1 block text-sm ${theme.mutedText}`}>
                      {option.description}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className={`mt-7 rounded-2xl border p-4 ${theme.secondaryPanel}`}>
        <h3 className="font-black">How to play</h3>

        <p className={`mt-1 text-sm leading-6 ${theme.mutedText}`}>
          The board is locked while the sequence is playing. Correct and
          incorrect answers use symbols and movement as well as colour.
        </p>
      </div>

      <button
        type="button"
        onClick={startGame}
        className={`mt-7 w-full rounded-2xl px-6 py-4 text-lg font-black transition active:scale-[0.99] sm:w-auto ${theme.primaryButton} ${focusClasses}`}
      >
        Start game
      </button>
    </section>
  );
}

function ThemePreview({ themeKey }) {
  const isMidnight = themeKey === "midnight";

  return (
    <span
      aria-hidden="true"
      className={`grid h-14 w-14 shrink-0 grid-cols-2 gap-1 rounded-xl p-2 ${
        isMidnight
          ? "border border-[#E0E0E0]/20 bg-[#121212]"
          : "border border-slate-300 bg-stone-100"
      }`}
    >
      {[0, 1, 2, 3].map((index) => (
        <span
          key={index}
          className={`rounded-sm ${
            index === 1
              ? isMidnight
                ? "bg-[#8A2BE2]"
                : "bg-blue-700"
              : isMidnight
                ? "bg-[#E0E0E0]/20"
                : "bg-slate-300"
          }`}
        />
      ))}
    </span>
  );
}

function GameScreen({
  difficulty,
  theme,
  panelClasses,
  focusClasses,
  sequence,
  activeTile,
  feedback,
  playerIndex,
  round,
  score,
  status,
  screen,
  progressPercentage,
  handleTileClick,
  startNextRound,
  finishGame,
}) {
  const isInputPhase = screen === "input";

  const gridGap =
    difficulty.gridSize === 3
      ? "gap-4"
      : difficulty.gridSize === 4
        ? "gap-3"
        : "gap-2";

  return (
    <section className={`w-full max-w-4xl ${panelClasses}`}>
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Round" value={round} theme={theme} />

        <Stat label="Sequence" value={sequence.length} theme={theme} />

        <Stat label="Score" value={score} theme={theme} />
      </div>

      <div className="mt-6 text-center">
        <span
          className={`inline-flex rounded-full border px-4 py-2 text-sm font-extrabold uppercase tracking-wider ${theme.badge}`}
        >
          {status}
        </span>

        <p className={`mt-3 text-sm ${theme.mutedText}`}>
          {screen === "showing"
            ? "Watch carefully. The board is locked while the sequence plays."
            : screen === "roundSuccess"
              ? "You remembered the complete sequence."
              : `Repeat all ${sequence.length} tiles in the correct order.`}
        </p>
      </div>

      <div
        className={`mx-auto mt-6 grid w-full max-w-xl ${gridGap}`}
        style={{
          gridTemplateColumns: `repeat(${difficulty.gridSize}, minmax(0, 1fr))`,
        }}
        aria-label={`${difficulty.gridSize} by ${difficulty.gridSize} memory grid`}
      >
        {Array.from(
          {
            length: difficulty.gridSize ** 2,
          },
          (_, tileIndex) => {
            const isActive = activeTile === tileIndex;

            const isCorrect =
              feedback?.tileIndex === tileIndex && feedback?.type === "correct";

            const isWrong =
              feedback?.tileIndex === tileIndex && feedback?.type === "wrong";

            let stateClass = theme.tile;

            if (isActive) {
              stateClass = theme.activeTile;
            }

            if (isCorrect) {
              stateClass = theme.correctTile;
            }

            if (isWrong) {
              stateClass = `${theme.wrongTile} tile-shake`;
            }

            const row = Math.floor(tileIndex / difficulty.gridSize) + 1;

            const column = (tileIndex % difficulty.gridSize) + 1;

            return (
              <button
                key={tileIndex}
                type="button"
                disabled={!isInputPhase}
                onClick={() => handleTileClick(tileIndex)}
                aria-label={`Tile at row ${row}, column ${column}`}
                className={`aspect-square min-h-12 rounded-xl border-2 text-2xl font-black transition duration-200 disabled:cursor-not-allowed sm:rounded-2xl ${stateClass} ${focusClasses}`}
              >
                <span aria-hidden="true">
                  {isCorrect ? "✓" : isWrong ? "×" : ""}
                </span>
              </button>
            );
          },
        )}
      </div>

      <div className="mx-auto mt-6 max-w-xl">
        <div className="mb-2 flex items-center justify-between text-sm font-bold">
          <span>Recall progress</span>

          <span className={theme.mutedText}>
            {Math.min(playerIndex, sequence.length)} / {sequence.length}
          </span>
        </div>

        <div
          className={`h-2 overflow-hidden rounded-full ${theme.progressTrack}`}
        >
          <div
            className={`h-full rounded-full transition-all duration-200 ${theme.progressFill}`}
            style={{
              width: `${progressPercentage}%`,
            }}
          />
        </div>
      </div>

      {screen === "roundSuccess" && (
        <div
          className={`mx-auto mt-7 max-w-xl rounded-2xl border p-5 text-center ${theme.secondaryPanel}`}
          role="status"
        >
          <p className="text-2xl font-black">Round complete</p>

          <p className={`mt-2 ${theme.mutedText}`}>
            The next round adds one more tile to the sequence.
          </p>

          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={startNextRound}
              className={`rounded-xl px-5 py-3 font-black transition ${theme.primaryButton} ${focusClasses}`}
            >
              Continue to round {round + 1}
            </button>

            <button
              type="button"
              onClick={finishGame}
              className={`rounded-xl border px-5 py-3 font-black transition ${theme.secondaryButton} ${focusClasses}`}
            >
              Finish game
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function Stat({ label, value, theme }) {
  return (
    <div
      className={`rounded-2xl border p-4 text-center ${theme.secondaryPanel}`}
    >
      <p
        className={`text-xs font-extrabold uppercase tracking-wider ${theme.faintText}`}
      >
        {label}
      </p>

      <p className="mt-1 text-2xl font-black tabular-nums">{value}</p>
    </div>
  );
}

function ResultsScreen({
  theme,
  panelClasses,
  focusClasses,
  difficulty,
  score,
  round,
  longestSequence,
  resultReason,
  startGame,
  returnToSetup,
}) {
  const finishedVoluntarily = resultReason === "finished";

  return (
    <section className={`w-full max-w-2xl text-center ${panelClasses}`}>
      <span
        className={`inline-flex rounded-full border px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${theme.badge}`}
      >
        Game complete
      </span>

      <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
        {finishedVoluntarily ? "Great memory!" : "Nice try!"}
      </h2>

      <p className={`mx-auto mt-3 max-w-lg leading-7 ${theme.mutedText}`}>
        {finishedVoluntarily
          ? "You completed the game and chose to finish after a successful round."
          : "One tile was selected out of order. Try again and see whether you can complete a longer sequence."}
      </p>

      <div className="mt-7 grid gap-3 sm:grid-cols-3">
        <Stat label="Final score" value={score} theme={theme} />

        <Stat label="Round reached" value={round} theme={theme} />

        <Stat label="Longest sequence" value={longestSequence} theme={theme} />
      </div>

      <p className={`mt-5 text-sm ${theme.mutedText}`}>
        Difficulty: <strong>{difficulty.label}</strong>
      </p>

      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={startGame}
          className={`rounded-xl px-6 py-3 font-black transition ${theme.primaryButton} ${focusClasses}`}
        >
          Play again
        </button>

        <button
          type="button"
          onClick={returnToSetup}
          className={`rounded-xl border px-6 py-3 font-black transition ${theme.secondaryButton} ${focusClasses}`}
        >
          Change settings
        </button>
      </div>
    </section>
  );
}

export default App;
