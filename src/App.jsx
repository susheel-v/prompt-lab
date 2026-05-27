import { useState, useEffect, useRef } from 'react';
import './App.css';
import { scenarios } from './data/scenarios';
import { scorePrompt, getGuidingQuestions, getTakeaway, getScoreColor, getScoreLabel } from './utils/rubric';

const MAX_ROUNDS = 3;

function ScoreBar({ label, sublabel, score, animate }) {
  const color = getScoreColor(score);
  return (
    <div className="score-bar-row">
      <div className="score-bar-header">
        <span className="score-bar-label">{label}</span>
        <span className="score-bar-badge" style={{ color }}>{getScoreLabel(score)}</span>
      </div>
      {sublabel && <div className="score-bar-sublabel">{sublabel}</div>}
      <div className="score-bar-track">
        <div
          className="score-bar-fill"
          style={{
            width: animate ? `${score}%` : '0%',
            backgroundColor: color,
            transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
      </div>
    </div>
  );
}

function FeedbackPanel({ scores, questions, onRevise, onFinish, isLastRound }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 80);
    return () => clearTimeout(t);
  }, [scores]);

  return (
    <div className="feedback-panel">
      <div className="feedback-overall">
        <div className="overall-score" style={{ color: getScoreColor(scores.overall) }}>
          {scores.overall}<span className="overall-denom">/100</span>
        </div>
        <div className="overall-meta">
          <div className="overall-title">Prompt clarity</div>
          <div className="overall-subtitle">{getScoreLabel(scores.overall)}</div>
        </div>
      </div>

      <div className="score-bars">
        <ScoreBar label="Specificity" sublabel="How concrete and focused is your ask?" score={scores.specificity} animate={animate} />
        <ScoreBar label="Context" sublabel="How much background did you give?" score={scores.context} animate={animate} />
        <ScoreBar label="Output clarity" sublabel="Did you describe what you want to receive?" score={scores.output} animate={animate} />
        <ScoreBar label="Constraints" sublabel="Style, tone, scope preferences?" score={scores.constraints} animate={animate} />
      </div>

      <div className="questions-section">
        <div className="questions-title">Think about this before revising:</div>
        <ol className="questions-list">
          {questions.map((q, i) => (
            <li key={i}>{q}</li>
          ))}
        </ol>
      </div>

      <div className="feedback-actions">
        {!isLastRound ? (
          <>
            <button className="btn-secondary" onClick={onFinish}>See my journey</button>
            <button className="btn-primary" onClick={onRevise}>Revise prompt →</button>
          </>
        ) : (
          <button className="btn-primary full-width" onClick={onFinish}>See my prompt journey →</button>
        )}
      </div>
    </div>
  );
}

function JourneyScreen({ rounds, scenario, onReset }) {
  const takeaway = getTakeaway(rounds);

  return (
    <div className="journey-screen">
      <div className="journey-header">
        <div className="journey-title">Your prompt journey</div>
        <div className="journey-subtitle">{scenario.emoji} {scenario.title}</div>
      </div>

      <div className="journey-rounds">
        {rounds.map((round, i) => (
          <div key={i} className="journey-round">
            <div className="journey-round-header">
              <span className="journey-round-label">Round {i + 1}</span>
              <span className="journey-round-score" style={{ color: getScoreColor(round.scores.overall) }}>
                {round.scores.overall}/100
              </span>
            </div>
            <div className="journey-prompt-text">{round.prompt}</div>
            <div className="journey-mini-scores">
              {[
                { key: 'specificity', label: 'Specific' },
                { key: 'context', label: 'Context' },
                { key: 'output', label: 'Output' },
                { key: 'constraints', label: 'Constraints' },
              ].map(({ key, label }) => (
                <div key={key} className="mini-score">
                  <span className="mini-score-label">{label}</span>
                  <span className="mini-score-val" style={{ color: getScoreColor(round.scores[key]) }}>{round.scores[key]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {takeaway && (
        <div className="takeaway-card">
          <div className="takeaway-header">💡 Key takeaway</div>
          <div className="takeaway-text">{takeaway}</div>
        </div>
      )}

      <div className="principle-card">
        <div className="principle-header">The underlying principle</div>
        <div className="principle-text">
          AI doesn't know who you are, what you've tried, or what "good" looks like for your situation.
          Every detail you add replaces an assumption it would otherwise make — usually a bad one.
          The clearer you are about <em>your context</em>, <em>what you want to receive</em>, and <em>what matters to you</em>, the less you have to redo.
        </div>
      </div>

      <div className="journey-actions">
        <button className="btn-secondary" onClick={() => onReset(scenario)}>Try again with this scenario</button>
        <button className="btn-primary" onClick={() => onReset(null)}>Pick a different scenario</button>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState('pick');
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [rounds, setRounds] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [currentScores, setCurrentScores] = useState(null);
  const [currentQuestions, setCurrentQuestions] = useState([]);
  const [usedQuestions, setUsedQuestions] = useState(new Set());
  const textareaRef = useRef(null);

  const roundNum = rounds.length + 1;
  const isLastRound = roundNum >= MAX_ROUNDS;

  function handlePickScenario(scenario) {
    setSelectedScenario(scenario);
    setCurrentPrompt('');
    setRounds([]);
    setSubmitted(false);
    setCurrentScores(null);
    setCurrentQuestions([]);
    setUsedQuestions(new Set());
    setScreen('workshop');
  }

  function handleUseStarter() {
    setCurrentPrompt(selectedScenario.starterPrompt);
    setTimeout(() => textareaRef.current?.focus(), 50);
  }

  function handleSubmit() {
    if (!currentPrompt.trim()) return;
    const scores = scorePrompt(currentPrompt, selectedScenario);
    const questions = getGuidingQuestions(scores, selectedScenario, usedQuestions, 3);
    setCurrentScores(scores);
    setCurrentQuestions(questions);
    setUsedQuestions((prev) => new Set([...prev, ...questions]));
    setRounds((prev) => [...prev, { prompt: currentPrompt, scores, questions }]);
    setSubmitted(true);
  }

  function handleRevise() {
    setSubmitted(false);
    setCurrentPrompt('');
    setTimeout(() => textareaRef.current?.focus(), 50);
  }

  if (screen === 'journey') {
    return (
      <div className="app">
        <header className="app-header">
          <div className="header-logo">Prompt Lab</div>
        </header>
        <main className="app-main">
          <JourneyScreen rounds={rounds} scenario={selectedScenario} onReset={(s) => {
            if (s) handlePickScenario(s);
            else { setScreen('pick'); setSelectedScenario(null); }
          }} />
        </main>
      </div>
    );
  }

  if (screen === 'workshop') {
    return (
      <div className="app">
        <header className="app-header">
          <div className="header-logo">Prompt Lab</div>
          <div className="header-meta">
            <span className="scenario-tag">{selectedScenario.emoji} {selectedScenario.title}</span>
            <span className="round-tag">Round {Math.min(roundNum, MAX_ROUNDS)} of {MAX_ROUNDS}</span>
          </div>
        </header>
        <main className={`app-main workshop-layout ${submitted ? 'has-feedback' : ''}`}>
          <div className="workshop-left">
            <div className="scenario-card">
              <div className="scenario-card-title">The scenario</div>
              <div className="scenario-card-desc">{selectedScenario.description}</div>
            </div>

            <div className="prompt-section">
              <label className="prompt-label">
                {submitted ? `Round ${Math.min(roundNum, MAX_ROUNDS)} prompt:` : 'Write your prompt:'}
              </label>
              {!submitted ? (
                <>
                  <textarea
                    ref={textareaRef}
                    className="prompt-textarea"
                    value={currentPrompt}
                    onChange={(e) => setCurrentPrompt(e.target.value)}
                    placeholder="Write your prompt here. Don't overthink it — start with your first instinct."
                    rows={7}
                    autoFocus
                  />
                  <div className="prompt-actions">
                    <button className="btn-ghost" onClick={handleUseStarter}>
                      Use a vague starter →
                    </button>
                    <button className="btn-primary" onClick={handleSubmit} disabled={!currentPrompt.trim()}>
                      Get feedback
                    </button>
                  </div>
                </>
              ) : (
                <div className="submitted-prompt">{rounds[rounds.length - 1].prompt}</div>
              )}
            </div>

            {rounds.length > 1 && (
              <div className="previous-rounds">
                <div className="previous-rounds-title">Earlier rounds</div>
                {rounds.slice(0, -1).map((r, i) => (
                  <div key={i} className="previous-round-item">
                    <span className="pr-label">Round {i + 1}</span>
                    <span className="pr-score" style={{ color: getScoreColor(r.scores.overall) }}>{r.scores.overall}/100</span>
                    <span className="pr-preview">{r.prompt.slice(0, 90)}{r.prompt.length > 90 ? '…' : ''}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {submitted && currentScores && (
            <div className="workshop-right">
              <FeedbackPanel
                scores={currentScores}
                questions={currentQuestions}
                onRevise={handleRevise}
                onFinish={() => setScreen('journey')}
                isLastRound={isLastRound}
              />
            </div>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-logo">Prompt Lab</div>
      </header>
      <main className="app-main pick-screen">
        <div className="pick-intro">
          <h1 className="pick-title">Think before you prompt.</h1>
          <p className="pick-subtitle">
            Pick a scenario. Write a prompt. See what's vague, what's missing, and what
            makes AI actually useful — by iterating in real time.
          </p>
        </div>

        <div className="scenario-grid">
          {scenarios.map((scenario) => (
            <button key={scenario.id} className="scenario-pick-card" onClick={() => handlePickScenario(scenario)}>
              <div className="spc-emoji">{scenario.emoji}</div>
              <div className="spc-title">{scenario.title}</div>
              <div className="spc-starter">"{scenario.starterPrompt}"</div>
              <div className="spc-cta">Start here →</div>
            </button>
          ))}
        </div>

        <div className="pick-explainer">
          <div className="explainer-step"><span className="step-num">1</span><span>Write your first prompt — vague or detailed, your call</span></div>
          <div className="explainer-step"><span className="step-num">2</span><span>Get a score across 4 dimensions + 3 questions to think about</span></div>
          <div className="explainer-step"><span className="step-num">3</span><span>Revise up to 3 rounds, then see how your thinking evolved</span></div>
        </div>
      </main>
    </div>
  );
}
