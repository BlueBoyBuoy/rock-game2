// @ts-nocheck -- ported unchanged from the original game, which was written without noUncheckedIndexedAccess.
import { useMemo, useState } from 'react';
import type { SpecimenQuestion } from './game-data';
import { specimens, answersBySpecimen, isAcceptedSpecimenAnswer, rankForScore } from './game-data';
import { ArrowDown, ArrowLeft, ArrowRight, Award, Check, ChevronDown, CircleHelp, FlaskConical, Gem, Lightbulb, RotateCcw, Sparkles, X } from 'lucide-react';
import { RockDetectiveMode } from './components/RockDetectiveMode';
import { RockLabMode } from './components/RockLabMode';

const ROUND_SIZE = 10;
type GameMode = 'normal' | 'hard' | 'detective';
type DetectiveLabChoice = 'choose' | 'mineral' | 'rock';

type RecordedAnswer = {
  value: string;
  correct: boolean;
  points: number;
  usedClue: boolean;
  skipped: boolean;
};

function getRoundKey(questions: SpecimenQuestion[]) {
  return questions.map((question) => question.id).join(':');
}

function createRound(usedOrderKeys: ReadonlySet<string> = new Set()) {
  const uniqueIds = new Set(specimens.map((specimen) => specimen.id));
  if (uniqueIds.size !== specimens.length) {
    throw new Error('Every specimen must have a unique id.');
  }
  if (specimens.length < ROUND_SIZE) {
    throw new Error(`Add at least ${ROUND_SIZE} specimens before starting a game.`);
  }

  let questions: SpecimenQuestion[];
  do {
    const shuffledDeck = [...specimens];
    for (let index = shuffledDeck.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffledDeck[index], shuffledDeck[swapIndex]] = [
        shuffledDeck[swapIndex],
        shuffledDeck[index],
      ];
    }
    questions = shuffledDeck.slice(0, ROUND_SIZE);
  } while (usedOrderKeys.has(getRoundKey(questions)));

  return questions;
}

export function Home() {
  const [roundState, setRoundState] = useState(() => {
    const questions = createRound();
    return {
      questions,
      usedOrderKeys: new Set([getRoundKey(questions)]),
    };
  });
  const roundQuestions = roundState.questions;
  const [gameMode, setGameMode] = useState<GameMode | null>(null);
  const [detectiveLab, setDetectiveLab] = useState<DetectiveLabChoice>('choose');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [hintsOpen, setHintsOpen] = useState(false);
  const [fieldClueRevealed, setFieldClueRevealed] = useState(false);
  const [hardAnswer, setHardAnswer] = useState('');
  const [finished, setFinished] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [round, setRound] = useState(0);
  const question = roundQuestions[questionIndex];
  const options = useMemo(() => {
    const list = [...answersBySpecimen[question.id]];
    let seed = (questionIndex + 1) * 7919 + round * 104729;
    for (let i = list.length - 1; i > 0; i -= 1) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = Math.floor((seed / 233280) * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }, [question.id, questionIndex, round]);
  const [responses, setResponses] = useState<Record<string, RecordedAnswer>>({});
  const totalScore = Object.values(responses).reduce((score, response) => score + response.points, 0);
  const currentCorrect = selected !== null && responses[question.id]?.correct === true;
  const currentSkipped = responses[question.id]?.skipped === true;
  const answer = (value: string) => {
    if (selected || !gameMode || !value.trim()) return;
    const correct = gameMode === 'normal'
      ? value === question.name
      : isAcceptedSpecimenAnswer(value, question.name);
    const usedClue = gameMode === 'hard' && fieldClueRevealed;
    setSelected(value);
    setResponses((prev) => ({
      ...prev,
      [question.id]: {
        value,
        correct,
        points: correct ? (usedClue ? 0.5 : 1) : 0,
        usedClue,
        skipped: false,
      },
    }));
  };
  const skipQuestion = () => {
    if (selected || gameMode !== 'hard') return;
    setSelected('skipped');
    setResponses((prev) => ({
      ...prev,
      [question.id]: {
        value: '',
        correct: false,
        points: 0,
        usedClue: fieldClueRevealed,
        skipped: true,
      },
    }));
  };
  const next = () => {
    if (questionIndex === roundQuestions.length - 1) setFinished(true);
    else {
      setQuestionIndex((i) => i + 1);
      setSelected(null);
      setRevealedHints(0);
      setHintsOpen(false);
      setFieldClueRevealed(false);
      setHardAnswer('');
      setImageFailed(false);
    }
  };
  const replay = () => {
    setRoundState((previous) => {
      const questions = createRound(previous.usedOrderKeys);
      const usedOrderKeys = new Set(previous.usedOrderKeys);
      usedOrderKeys.add(getRoundKey(questions));
      return { questions, usedOrderKeys };
    });
    setQuestionIndex(0);
    setSelected(null);
    setRevealedHints(0);
    setHintsOpen(false);
    setFieldClueRevealed(false);
    setHardAnswer('');
    setFinished(false);
    setImageFailed(false);
    setResponses({});
    setGameMode(null);
    setRound((r) => r + 1);
  };
  const finalScore = Object.values(responses).reduce((score, response) => score + response.points, 0);
  const rank = rankForScore(finalScore, roundQuestions.length);

  return (
    <main className="game-shell">
      <header className="game-topbar">
        <a href="/" className="brand-lockup" data-testid="brand-home" aria-label="Rock and Mineral ID home">
          <span className="brand-mark"><Gem size={18} strokeWidth={1.8} /></span>
          <span className="brand-title">Rock &amp; Mineral ID</span>
        </a>
        <div className="top-note"><span className="live-dot" /><span>A little fieldwork for the curious</span></div>
      </header>
      {gameMode === null ? (
        <div className="mode-welcome-wrap" data-testid="mode-selection">
          <section className="mode-welcome-card" aria-labelledby="mode-welcome-title">
            <div className="mode-welcome-intro">
              <span className="mode-welcome-seal"><Gem size={23} /></span>
              <p className="eyebrow">The pocket field guide</p>
              <h1 className="page-title" id="mode-welcome-title">Read the rock.</h1>
              <p className="page-subtitle">Choose how you’d like to read the evidence. Each round has 10 specimens.</p>
            </div>
            <div className="mode-choice-grid">
              <article className="mode-choice-card">
                <p className="eyebrow">A familiar field trip</p>
                <h2>Normal Mode</h2>
                <p className="mode-choice-copy">Use the original multiple-choice format, reveal regular hints, and earn one point for each correct identification.</p>
                <ul className="mode-feature-list">
                  <li><Check size={13} />Four choices for every specimen</li>
                  <li><Check size={13} />Reveal hints at your own pace</li>
                </ul>
                <button className="mode-start-button" type="button" onClick={() => setGameMode('normal')} data-testid="start-normal-mode">
                  Start Normal Mode <ArrowRight size={14} />
                </button>
              </article>
              <article className="mode-choice-card hard-mode-card">
                <p className="eyebrow">For a sharper eye</p>
                <h2>Hard Mode</h2>
                <p className="mode-choice-copy">Type each specimen’s name from memory. A diagnostic field clue can help, but using it cuts that question’s points in half.</p>
                <ul className="mode-feature-list">
                  <li><Check size={13} />Case-insensitive, typo-tolerant answers</li>
                  <li><Check size={13} />Ten questions, up to 10 points</li>
                </ul>
                <button className="mode-start-button" type="button" onClick={() => setGameMode('hard')} data-testid="start-hard-mode">
                  Start Hard Mode <ArrowRight size={14} />
                </button>
              </article>
              <article className="mode-choice-card detective-welcome-card" style={{ gridColumn: '1 / -1' }}>
                <div className="detective-badge">
                  <Sparkles size={11} /> Hands-on Laboratory Workbench
                </div>
                <h2>Rock Detective Mode</h2>
                <p className="mode-choice-copy">
                  Step up to the slate lab table. Examine unknown specimens using authentic geological tests: unglazed porcelain streak plate, Mohs scratch kit, rock hammer fracture strike, 10% dilute HCl acid dropper, and magnet. Record your findings and deduce the mineral in your field logbook!
                </p>
                <ul className="mode-feature-list" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', display: 'grid' }}>
                  <li><Check size={13} />6 Interactive Tools: Luster Loupe, Streak Slider, Scratch Kit, Hammer, Acid, Magnet</li>
                  <li><Check size={13} />Dynamic Mohs hardness evaluation (Fingernail, Penny, Knife, Glass Plate)</li>
                  <li><Check size={13} />Solve cases in your Field Logbook to reveal genuine high-resolution specimen photographs</li>
                </ul>
                <button className="mode-start-button" type="button" onClick={() => { setGameMode('detective'); setDetectiveLab('choose'); }} data-testid="start-detective-mode" style={{ maxWidth: 260, marginTop: 12 }}>
                  Enter Lab Table <ArrowRight size={14} />
                </button>
              </article>
            </div>
          </section>
          <p className="bottom-caption">SLOW DOWN · LOOK CLOSELY · LEARN SOMETHING</p>
        </div>
      ) : gameMode === 'detective' ? (
        detectiveLab === 'choose' ? (
          <div className="mode-welcome-wrap" data-testid="detective-lab-chooser">
            <section className="mode-welcome-card" aria-labelledby="lab-chooser-title">
              <div className="mode-welcome-intro">
                <button
                  type="button"
                  className="top-note"
                  onClick={() => setGameMode(null)}
                  style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer', marginBottom: 12 }}
                >
                  <ArrowLeft size={12} /> Return to Home Menu
                </button>
                <span className="mode-welcome-seal"><FlaskConical size={22} /></span>
                <p className="eyebrow">Rock Detective · Choose Your Workbench</p>
                <h1 className="page-title" id="lab-chooser-title">Mineral Lab or Rock Lab?</h1>
                <p className="page-subtitle">
                  Minerals are pure crystals tested with streak, hardness, and cleavage. Rocks are multi-mineral aggregates analyzed by macro-petrology.
                </p>
              </div>
              <div className="mode-choice-grid">
                <article className="mode-choice-card">
                  <p className="eyebrow">Pure Crystalline Specimens</p>
                  <h2>Mineral Lab</h2>
                  <p className="mode-choice-copy">
                    Investigate unknown minerals using luster loupe, porcelain streak plate, Mohs scratch kit, rock hammer, HCl acid, and magnet.
                  </p>
                  <ul className="mode-feature-list">
                    <li><Check size={13} />6 interactive mineral diagnostic tools</li>
                    <li><Check size={13} />Minerals-only logbook &amp; case deck</li>
                  </ul>
                  <button className="mode-start-button" type="button" onClick={() => setDetectiveLab('mineral')} data-testid="choose-mineral-lab">
                    Enter Mineral Lab <ArrowRight size={14} />
                  </button>
                </article>
                <article className="mode-choice-card detective-welcome-card">
                  <p className="eyebrow">Macro-Petrological Analysis</p>
                  <h2>Rock Lab</h2>
                  <p className="mode-choice-copy">
                    Deduce whether a rock is Igneous, Sedimentary, or Metamorphic in Phase 1, then unlock family-specific specialty sub-labs in Phase 2.
                  </p>
                  <ul className="mode-feature-list">
                    <li><Check size={13} />Phase 1: Fabric scan, cohesion rub &amp; HCl acid</li>
                    <li><Check size={13} />Phase 2: Igneous, Sedimentary &amp; Metamorphic labs</li>
                  </ul>
                  <button className="mode-start-button" type="button" onClick={() => setDetectiveLab('rock')} data-testid="choose-rock-lab">
                    Enter Rock Lab <ArrowRight size={14} />
                  </button>
                </article>
              </div>
            </section>
          </div>
        ) : detectiveLab === 'mineral' ? (
          <RockDetectiveMode specimens={specimens} onExit={() => setDetectiveLab('choose')} />
        ) : (
          <RockLabMode specimens={specimens} onExit={() => setDetectiveLab('choose')} />
        )
      ) : !finished ? (
        <div className="main-wrap">
          <section className="intro-row" aria-labelledby="page-title">
            <div className="intro-copy">
              <p className="eyebrow">{gameMode === 'hard' ? 'The pocket field guide · hard mode' : 'The pocket field guide · round one'}</p>
              <h1 className="page-title" id="page-title">Read the rock.</h1>
              <p className="page-subtitle">{roundQuestions.length} specimens. A few good clues. See what you can uncover.</p>
            </div>
            <div className="score-pill" data-testid="score-display" aria-live="polite">
              <span className="score-icon"><Award size={15} /></span>
              <span className="score-text">Field score<strong>{totalScore} / {roundQuestions.length}</strong></span>
            </div>
          </section>
          <section className="progress-card" aria-label="Game progress" data-testid="progress-display">
            <div className="progress-head">
              <span className="progress-title">Your specimen trail</span>
              <span className="progress-count">SPECIMEN {String(questionIndex + 1).padStart(2, "0")} <span aria-hidden="true">/</span> {String(roundQuestions.length).padStart(2, "0")}</span>
            </div>
            <div className="progress-track" role="progressbar" aria-label="Questions completed" aria-valuemin={0} aria-valuemax={roundQuestions.length} aria-valuenow={questionIndex + (selected ? 1 : 0)}>
              <div className="progress-fill" style={{ width: `${((questionIndex + (selected ? 1 : 0)) / roundQuestions.length) * 100}%` }} />
            </div>
          </section>
          <div className="game-grid">
            <section className="specimen-card" aria-label={`${question.kind} specimen photograph`} data-testid="specimen-card">
              <div className="specimen-top">
                <div className="specimen-tag"><Gem size={13} /><span className="eyebrow">Specimen in view</span></div>
                <span className="specimen-number">FIELD NOTE {String(questionIndex + 1).padStart(2, "0")}</span>
              </div>
              <div className="photo-stage">
                {!imageFailed && <img className="specimen-image" src={question.image} alt={question.alt} data-testid="specimen-image" onError={() => setImageFailed(true)} />}
                {imageFailed && <div className="image-fallback" data-testid="image-fallback"><div className="image-fallback-inner"><div className="fallback-rock" /><div className="fallback-text">SPECIMEN IMAGE UNAVAILABLE</div></div></div>}
              </div>
              <div className="image-credit">
                <span>{imageFailed ? "Image could not be loaded" : "Photograph shown for identification"}</span>
                <a href={question.source} target="_blank" rel="noreferrer" data-testid="image-source-link">Image source <ArrowRight size={10} /></a>
              </div>
              {gameMode === 'normal' && <div className="hints-box" data-testid="image-hints-box">
                <button className="hints-toggle" type="button" onClick={() => setHintsOpen((open) => !open)} aria-expanded={hintsOpen} aria-controls="hint-details" data-testid="hints-toggle">
                  <span className="hint-toggle-left"><Lightbulb size={14} />Need a clue? <span className="hint-counter">{revealedHints} of {question.hints.length} revealed</span></span>
                  <ChevronDown className={`hint-chevron ${hintsOpen ? "open" : ""}`} size={15} />
                </button>
                {hintsOpen && <div className="hints-content" id="hint-details" data-testid="hints-panel">
                  {question.hints.slice(0, revealedHints).map((hint, index) => <div className="hint-item" key={hint}><span className="hint-index">{index + 1}</span><span>{hint}</span></div>)}
                  <div className="hint-actions">
                    <button type="button" className="hint-next" onClick={() => setRevealedHints((count) => Math.min(count + 1, question.hints.length))} disabled={revealedHints >= question.hints.length} data-testid="reveal-hint-button">
                      {revealedHints >= question.hints.length ? "All clues revealed" : revealedHints === 0 ? "Reveal first clue" : "Reveal next clue"}
                    </button>
                    <span className="hint-reminder">Take them one at a time</span>
                  </div>
                </div>}
              </div>}
            </section>
            <section className="question-card" aria-labelledby="question-title" data-testid="question-panel">
              <div className="question-heading"><p className="eyebrow">Your identification</p><span className="question-icon"><CircleHelp size={15} /></span></div>
              <h2 className="question-title" id="question-title">What are we looking at?</h2>
              <p className="question-desc">{gameMode === 'hard' ? "Type the specimen name. Minor spelling mistakes are okay." : "Choose the specimen that best fits the evidence."}</p>
              {gameMode === 'normal' ? <>
                <div className="answers-label"><span>Make your call</span><span>Choose one</span></div>
                <div className="answer-list" role="group" aria-label="Specimen answer choices" data-testid="answer-options">
                  {options.map((option, index) => {
                    const isSelected = selected === option;
                    const isCorrectAnswer = option === question.name;
                    const className = `answer-button ${isSelected ? (isCorrectAnswer ? "selected-correct" : "selected-wrong") : selected && isCorrectAnswer ? "reveal-correct" : ""}`;
                    return <button key={option} type="button" className={className} onClick={() => answer(option)} disabled={!!selected} aria-pressed={isSelected} data-testid={`answer-${option.toLowerCase().replaceAll(" ", "-")}`}>
                      <span className="answer-key">{String.fromCharCode(65 + index)}</span><span>{option}</span>
                      {selected && isCorrectAnswer && <Check size={14} style={{ marginLeft: "auto" }} />}
                      {isSelected && !isCorrectAnswer && <X size={14} style={{ marginLeft: "auto" }} />}
                    </button>;
                  })}
                </div>
              </> : <>
                <div className="answers-label"><span>Make your call</span><span>Type identification</span></div>
                <form className="hard-answer-form" onSubmit={(event) => {
                  event.preventDefault();
                  answer(hardAnswer.trim());
                }} data-testid="hard-answer-form">
                  <div className="hard-input-row">
                    <label className="sr-only" htmlFor="hard-answer">Rock or mineral name</label>
                    <input
                      className="hard-answer-input"
                      id="hard-answer"
                      type="text"
                      autoComplete="off"
                      placeholder="Type your identification"
                      value={hardAnswer}
                      onChange={(event) => setHardAnswer(event.target.value)}
                      disabled={!!selected}
                      data-testid="hard-answer-input"
                    />
                    <button
                      className="hard-clue-button"
                      type="button"
                      onClick={() => setFieldClueRevealed(true)}
                      disabled={fieldClueRevealed || !!selected}
                      data-testid="reveal-field-clue"
                    >
                      <Lightbulb size={13} />{fieldClueRevealed ? "Clue revealed" : "Reveal Field Clue"}
                    </button>
                  </div>
                  {fieldClueRevealed && <div className="hard-field-clue" role="status" data-testid="field-clue-text"><Lightbulb size={13} /><span>{question.clue}</span></div>}
                  <div className="hard-submit-row">
                    <span className="hard-points-note">{fieldClueRevealed ? "Clue used · up to 0.5 point" : "No clue · up to 1 point"}</span>
                    <div className="hard-action-buttons">
                      <button className="hard-skip-button" type="button" onClick={skipQuestion} disabled={!!selected} data-testid="skip-question">
                        Skip <ArrowRight size={13} />
                      </button>
                      <button className="next-button hard-submit-button" type="submit" disabled={!hardAnswer.trim() || !!selected} data-testid="submit-hard-answer">
                        Submit <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </form>
              </>}
              {selected && <div className={`answer-feedback ${currentSkipped ? "skipped" : currentCorrect ? "correct" : "incorrect"}`} role="status" data-testid="answer-feedback">
                <div className="feedback-title">{currentSkipped ? <ArrowRight size={14} /> : currentCorrect ? <Check size={14} /> : <X size={14} />}{currentSkipped ? "Skipped for now." : currentCorrect ? "Nicely spotted." : `Not quite — this is ${question.name}.`}</div>
                <p className="feedback-copy">{currentSkipped
                  ? `No points earned. The specimen is ${question.name}; read its field notes before moving on.`
                  : gameMode === 'hard' && currentCorrect
                    ? fieldClueRevealed ? "Your answer matched. Using the field clue earned half credit." : "Your answer matched without a clue."
                    : currentCorrect ? "Your identification is right on the mark." : "Keep the clue in mind; each specimen has its own signature."}</p>
                <div className="fact-card" data-testid="geology-fact"><div className="fact-label">A little geology</div><p className="fact-copy">{question.fact}</p></div>
              </div>}
              <div className="question-footer">
                <span className="footer-note"><Sparkles size={12} />{selected ? "Good fieldwork. Keep going." : "No rush — observe closely."}</span>
                <button className="next-button" type="button" disabled={!selected} onClick={next} data-testid="next-question-button">{questionIndex === roundQuestions.length - 1 ? "See my results" : "Next specimen"}<ArrowRight size={14} /></button>
              </div>
            </section>
          </div>
          <p className="bottom-caption">SLOW DOWN · LOOK CLOSELY · LEARN SOMETHING</p>
        </div>
      ) : (
        <div className="results-wrap">
          <section className="results-card" data-testid="results-screen">
            <div className="results-banner">
              <div className="results-seal"><Award size={26} /></div>
              <p className="results-kicker">Field notes complete</p>
              <h1 className="results-title">Well, look at you.</h1>
              <p className="results-summary">{rank.message}</p>
            </div>
            <div className="results-body">
              <div className="result-score-row">
                <div className="result-score" data-testid="final-score"><strong>{finalScore}</strong><span>{gameMode === 'hard' ? `points out of ${roundQuestions.length} possible` : `out of ${roundQuestions.length} specimens identified`}</span></div>
                <div className="result-rank"><p className="mono-label">Your field rank</p><strong data-testid="score-rank">{rank.rank}</strong></div>
              </div>
              <h2 className="review-title">Your specimen log</h2>
              <div className="review-list" data-testid="results-review">{roundQuestions.map((specimen) => {
                const response = responses[specimen.id];
                const correct = response?.correct === true;
                const status = response?.skipped
                  ? `Skipped · Answer: ${specimen.name}`
                  : correct && response.points === 0.5
                    ? "Identified · 0.5 point"
                    : correct ? "Identified" : `Answer: ${specimen.name}`;
                return <div className="review-item" key={specimen.id}><span className="review-name"><Gem size={13} />{specimen.name}</span><span className={`review-status ${correct ? "right" : "missed"}`}>{status}</span></div>;
              })}</div>
              <div className="results-actions">
                <button type="button" className="play-again-button" onClick={replay} data-testid="play-again-button"><RotateCcw size={14} />Play again</button>
                <button type="button" className="secondary-action" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} data-testid="back-to-top-button">Back to top <ArrowDown size={12} style={{ transform: "rotate(180deg)" }} /></button>
              </div>
              <p className="results-note">The best field tool is a curious eye. Come back for another round.</p>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

