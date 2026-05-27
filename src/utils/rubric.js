function countKeywords(text, keywords) {
  return keywords.filter((kw) => text.includes(kw)).length;
}

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

export function scorePrompt(promptText, scenario) {
  const text = promptText.toLowerCase();
  const wordCount = promptText.trim().split(/\s+/).filter(Boolean).length;

  const personalMatches = (
    text.match(/\b(i am|i'm|i've|i have|i work|i study|my |for me|i want|i need|i'm trying|i usually|i tend)\b/g) || []
  ).length;

  // Specificity — driven by word count + scenario-specific detail words
  let specificity = 0;
  if (wordCount < 8) specificity = 8;
  else if (wordCount < 15) specificity = 20;
  else if (wordCount < 25) specificity = 35;
  else if (wordCount < 40) specificity = 50;
  else if (wordCount < 60) specificity = 63;
  else if (wordCount < 90) specificity = 75;
  else specificity = 85;

  const specKw = countKeywords(text, scenario.keywords.specificity);
  specificity = clamp(specificity + specKw * 8, 5, 95);

  // Context — personal signals + scenario-specific background words
  let context = clamp(personalMatches * 12, 0, 48);
  context += countKeywords(text, scenario.keywords.context) * 9;
  if (/\b(i am a|i'm a|i study|i work at|i go to|i'm studying)\b/.test(text)) context += 12;
  context = clamp(context, 5, 95);

  // Output clarity — explicit description of what they want to receive
  let output = 0;
  output += countKeywords(text, scenario.keywords.output) * 18;
  const genericOutput = ['list', 'steps', 'guide', 'template', 'examples', 'summary', 'draft', 'outline', 'structure', 'format', 'questions', 'ideas', 'suggestions', 'breakdown'];
  output += countKeywords(text, genericOutput) * 10;
  output = clamp(output, 5, 95);

  // Constraints — style, scope, tone, length, audience preferences
  let constraints = 0;
  constraints += countKeywords(text, scenario.keywords.constraints) * 14;
  const genericConstraints = ['tone', 'style', 'avoid', "don't", "doesn't", 'must', 'only', 'length', 'short', 'long', 'brief', 'detailed', 'audience', 'formal', 'informal', 'casual', 'professional', 'not too'];
  constraints += countKeywords(text, genericConstraints) * 9;
  constraints = clamp(constraints, 5, 95);

  const overall = Math.round((specificity + context + output + constraints) / 4);
  return { specificity, context, output, constraints, overall };
}

export function getGuidingQuestions(scores, scenario, usedQuestions = new Set(), count = 3) {
  const dims = [
    { dim: 'specificity', score: scores.specificity },
    { dim: 'context', score: scores.context },
    { dim: 'output', score: scores.output },
    { dim: 'constraints', score: scores.constraints },
  ].sort((a, b) => a.score - b.score);

  const questions = [];
  const used = new Set(usedQuestions);

  for (const { dim } of dims) {
    if (questions.length >= count) break;
    const pool = scenario.questionPool.filter((q) => q.dimension === dim && !used.has(q.text));
    if (pool.length > 0) {
      questions.push(pool[0].text);
      used.add(pool[0].text);
    }
  }

  // Fill remaining slots from any dimension
  for (const q of scenario.questionPool) {
    if (questions.length >= count) break;
    if (!used.has(q.text)) {
      questions.push(q.text);
      used.add(q.text);
    }
  }

  return questions.slice(0, count);
}

export function getTakeaway(rounds) {
  if (rounds.length < 2) return null;

  const first = rounds[0].scores;
  const last = rounds[rounds.length - 1].scores;

  const deltas = [
    {
      dim: 'context',
      label: 'context',
      delta: last.context - first.context,
      tip: "AI performs best when it understands who you are and why you need this. Background isn't filler — it shapes the entire response.",
    },
    {
      dim: 'specificity',
      label: 'specificity',
      delta: last.specificity - first.specificity,
      tip: 'The more specific your ask, the less AI has to guess — and the less you have to correct.',
    },
    {
      dim: 'output',
      label: 'describing your desired output',
      delta: last.output - first.output,
      tip: "Saying what you want to receive — a list, a draft, three options — tells AI what shape to put its thinking into.",
    },
    {
      dim: 'constraints',
      label: 'setting constraints',
      delta: last.constraints - first.constraints,
      tip: "Boundaries and preferences stop AI from making assumptions you'll have to undo.",
    },
  ].sort((a, b) => b.delta - a.delta);

  const best = deltas[0];
  const overallGain = last.overall - first.overall;

  if (overallGain < 5) {
    return "Your score stayed similar — try adding 2–3 sentences about who you are and exactly what you want to receive. Small additions often make the biggest difference.";
  }

  return `Your biggest improvement was in ${best.label}. ${best.tip}`;
}

export function getScoreColor(score) {
  if (score >= 66) return '#4ade80';
  if (score >= 36) return '#fbbf24';
  return '#f87171';
}

export function getScoreLabel(score) {
  if (score >= 75) return 'Strong';
  if (score >= 55) return 'Getting there';
  if (score >= 35) return 'Needs work';
  return 'Vague';
}
