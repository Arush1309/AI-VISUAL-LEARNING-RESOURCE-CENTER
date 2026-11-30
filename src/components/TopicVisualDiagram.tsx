import React, { useMemo, useState } from 'react';
import { RotateCcw, Play, SlidersHorizontal, CheckCircle2, AlertTriangle } from 'lucide-react';
import { DiagramType } from '../types/learning';

interface TopicVisualDiagramProps {
  type: DiagramType;
  title: string;
  subtitle: string;
}

export const TopicVisualDiagram: React.FC<TopicVisualDiagramProps> = ({
  type,
  title,
  subtitle,
}) => {
  // Shared interactive states scoped by diagram type
  const [selectedLayer, setSelectedLayer] = useState<number>(0);
  const [fitDegree, setFitDegree] = useState<number>(2); // 1=underfit, 2=optimal, 3=overfit
  const [focusTokenIdx, setFocusTokenIdx] = useState<number>(6);
  const [tokenInput, setTokenInput] = useState<string>(
    'Visual learning helps students master tokenization and context windows!'
  );
  const [contextCap, setContextCap] = useState<number>(24);
  const [promptFlags, setPromptFlags] = useState({
    role: true,
    context: true,
    fewShot: false,
    cot: true,
    schema: true,
  });
  const [ragEnabled, setRagEnabled] = useState<boolean>(true);
  const [nistStage, setNistStage] = useState<number>(0);
  const [meanVal, setMeanVal] = useState<number>(0);
  const [stdVal, setStdVal] = useState<number>(1.0);
  const [supMode, setSupMode] = useState<'classification' | 'regression'>('classification');
  const [kmeansStep, setKmeansStep] = useState<number>(0);
  const [rlStep, setRlStep] = useState<number>(0);
  const [epsilon, setEpsilon] = useState<number>(0.2);
  const [genMode, setGenMode] = useState<'discriminative' | 'generative'>('generative');
  const [temperature, setTemperature] = useState<number>(0.4);

  // Perceptron state
  const [x1, setX1] = useState<number>(0.8);
  const [x2, setX2] = useState<number>(0.4);
  const [w1, setW1] = useState<number>(1.2);
  const [w2, setW2] = useState<number>(-0.5);
  const [bias, setBias] = useState<number>(0.1);
  const [actFn, setActFn] = useState<'relu' | 'sigmoid'>('relu');

  // Gradient descent state
  const [lr, setLr] = useState<number>(0.3);
  const [gdPath, setGdPath] = useState<number[]>([-2.4]);

  // Tokenization helper for live token-window simulation
  const simulatedTokens = useMemo(() => {
    const rawPieces = tokenInput.match(/[A-Za-z]+|[^A-Za-z\s]+|\s+/g) || [];
    const chunks: string[] = [];
    for (const piece of rawPieces) {
      if (/^\s+$/.test(piece)) continue;
      if (piece.length > 6 && /^[A-Za-z]+$/.test(piece)) {
        chunks.push(piece.slice(0, Math.ceil(piece.length * 0.55)));
        chunks.push(piece.slice(Math.ceil(piece.length * 0.55)));
      } else {
        chunks.push(piece);
      }
    }
    return chunks;
  }, [tokenInput]);

  const renderDiagram = () => {
    switch (type) {
      case 'ai-hierarchy': {
        const layers = [
          {
            name: 'Artificial Intelligence',
            desc: 'Broad umbrella: logic, search, planning, knowledge graphs, robotics, and learning systems.',
            examples: 'A* Pathfinding, Expert Systems, AlphaFold',
            color: '#182D3B',
          },
          {
            name: 'Machine Learning',
            desc: 'Algorithms that infer predictive functions from data instead of hard-coded rules.',
            examples: 'Linear Regression, Random Forests, XGBoost',
            color: '#5A7B70',
          },
          {
            name: 'Deep Learning',
            desc: 'Multi-layer neural networks learning hierarchical representations from unstructured data.',
            examples: 'CNNs, ResNets, Transformers',
            color: '#73968A',
          },
          {
            name: 'Generative AI & LLMs',
            desc: 'Foundation models synthesizing novel text, code, images, and audio conditioned on prompts.',
            examples: 'Gemini, GPT, Claude, Diffusion Models',
            color: '#B88649',
          },
        ];
        const current = layers[selectedLayer] || layers[0];
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 flex justify-center">
              <svg viewBox="0 0 420 300" className="w-full max-w-md">
                {layers.map((layer, idx) => {
                  const r = 135 - idx * 28;
                  const cy = 150 + idx * 12;
                  const isActive = selectedLayer === idx;
                  return (
                    <g
                      key={layer.name}
                      onClick={() => setSelectedLayer(idx)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx="210"
                        cy={cy}
                        r={r}
                        fill={isActive ? layer.color : '#DCE8E4'}
                        fillOpacity={isActive ? 0.22 : 0.35}
                        stroke={layer.color}
                        strokeWidth={isActive ? 2.8 : 1.4}
                      />
                      <text
                        x="210"
                        y={cy - r + 20}
                        textAnchor="middle"
                        className="text-[11px] font-semibold fill-[#182D3B]"
                      >
                        {layer.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {layers.map((l, idx) => (
                  <button
                    key={l.name}
                    type="button"
                    onClick={() => setSelectedLayer(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedLayer === idx
                        ? 'bg-[#182D3B] text-[#F7F6F0]'
                        : 'bg-[#DCE8E4]/70 text-[#182D3B] hover:bg-[#DCE8E4]'
                    }`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/10 space-y-2">
                <h4 className="font-bold text-sm text-[#182D3B]">{current.name}</h4>
                <p className="text-sm text-[#182D3B]/80 leading-relaxed">{current.desc}</p>
                <p className="text-xs text-[#5A7B70] font-medium pt-1">
                  Examples: {current.examples}
                </p>
              </div>
            </div>
          </div>
        );
      }

      case 'ml-pipeline': {
        const labels = [
          { id: 1, name: 'Underfitting (Too Simple)', path: 'M 40 205 L 360 95', trainErr: 'High', testErr: 'High', note: 'Linear line misses the underlying curve.' },
          { id: 2, name: 'Balanced Fit (Generalizes)', path: 'M 40 215 Q 190 70 360 115', trainErr: 'Low', testErr: 'Low', note: 'Smooth polynomial captures true trend without memorizing noise.' },
          { id: 3, name: 'Overfitting (Memorized Noise)', path: 'M 40 220 C 90 130, 120 220, 165 110 C 205 60, 235 175, 280 95 C 315 160, 340 70, 360 120', trainErr: 'Near 0', testErr: 'High', note: 'Wiggly curve hits every training point but fails on new test points.' },
        ];
        const cfg = labels[fitDegree - 1];
        const pts = [
          [55, 200], [95, 165], [135, 130], [175, 118], [215, 112], [255, 108], [295, 106], [335, 112],
        ];
        const testPts = [
          [75, 182], [195, 110], [315, 115],
        ];
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <svg viewBox="0 0 400 250" className="w-full bg-[#F7F6F0] rounded-xl border border-[#182D3B]/10">
                <line x1="35" y1="220" x2="375" y2="220" stroke="#182D3B" strokeOpacity="0.3" />
                <line x1="35" y1="30" x2="35" y2="220" stroke="#182D3B" strokeOpacity="0.3" />
                <path d={cfg.path} fill="none" stroke="#182D3B" strokeWidth="3" />
                {pts.map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r="5.5" fill="#73968A" />
                ))}
                {testPts.map(([cx, cy], i) => (
                  <rect key={`t-${i}`} x={cx - 5} y={cy - 5} width="10" height="10" rx="2" fill="#D8A66A" stroke="#182D3B" strokeWidth="1" />
                ))}
                <text x="50" y="34" className="text-[11px] fill-[#5A7B70] font-semibold">● Training Points</text>
                <text x="165" y="34" className="text-[11px] fill-[#B88649] font-semibold">■ Unseen Test Points</text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <div>
                <label className="flex justify-between text-xs font-semibold text-[#182D3B] mb-2">
                  <span>Model Capacity</span>
                  <span className="font-mono text-[#5A7B70]">{cfg.name}</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={1}
                  value={fitDegree}
                  onChange={(e) => setFitDegree(Number(e.target.value))}
                  className="w-full accent-[#182D3B] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#182D3B]/60 mt-1">
                  <span>Underfit</span>
                  <span>Optimal</span>
                  <span>Overfit</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/10 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#182D3B]/70">Training Error:</span>
                  <span className="font-mono font-semibold text-[#182D3B]">{cfg.trainErr}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#182D3B]/70">Test Generalization Error:</span>
                  <span className="font-mono font-semibold text-[#182D3B]">{cfg.testErr}</span>
                </div>
                <p className="pt-1 text-[#182D3B]/80 leading-relaxed">{cfg.note}</p>
              </div>
            </div>
          </div>
        );
      }

      case 'transformer-attention': {
        const words = ['The', 'trophy', 'did', 'not', 'fit', 'because', 'it', 'was', 'big'];
        const weightsByFocus: Record<number, number[]> = {
          6: [0.04, 0.72, 0.02, 0.03, 0.06, 0.04, 0.03, 0.02, 0.04], // "it" attends strongly to "trophy"
          8: [0.03, 0.38, 0.02, 0.05, 0.14, 0.06, 0.24, 0.05, 0.03], // "big" attends to "trophy" and "it"
          4: [0.04, 0.34, 0.14, 0.25, 0.08, 0.05, 0.04, 0.03, 0.03], // "fit" attends to "trophy" and "not"
        };
        const weights = weightsByFocus[focusTokenIdx] || words.map((_, i) => (i === focusTokenIdx ? 0.5 : 0.06));
        return (
          <div className="space-y-4">
            <p className="text-xs text-[#182D3B]/75">
              Click a highlighted token (<strong className="text-[#182D3B]">fit</strong>,{' '}
              <strong className="text-[#182D3B]">it</strong>, or{' '}
              <strong className="text-[#182D3B]">big</strong>) to inspect how self-attention routes context weights across preceding tokens.
            </p>
            <div className="flex flex-wrap gap-2">
              {words.map((w, idx) => {
                const weight = weights[idx] ?? 0.05;
                const isSelected = idx === focusTokenIdx;
                return (
                  <button
                    key={`${w}-${idx}`}
                    type="button"
                    onClick={() => setFocusTokenIdx(idx)}
                    className={`px-3 py-2 rounded-lg text-sm font-mono transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-[#182D3B] text-[#F7F6F0] border-[#182D3B]'
                        : 'bg-[#F7F6F0] text-[#182D3B] border-[#182D3B]/15 hover:border-[#73968A]'
                    }`}
                    style={
                      !isSelected
                        ? { backgroundColor: `rgba(115, 150, 138, ${Math.min(0.65, weight * 0.9)})` }
                        : undefined
                    }
                  >
                    <span>{w}</span>
                    <span className="ml-1.5 text-[10px] opacity-75 tabular-nums">
                      {(weight * 100).toFixed(0)}%
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="p-3.5 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/10 text-xs text-[#182D3B]/80">
              Focus token <strong className="font-mono">"{words[focusTokenIdx]}"</strong> distributes Softmax attention across context so coreference (<span className="font-mono">it → trophy</span>) resolves before predicting the next token.
            </div>
          </div>
        );
      }

      case 'token-window': {
        const used = simulatedTokens.length;
        const pct = Math.min(100, Math.round((used / contextCap) * 100));
        const overflow = used > contextCap;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-8">
                <label className="block text-xs font-semibold text-[#182D3B] mb-1.5">
                  Test Prompt Text
                </label>
                <input
                  type="text"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/20 text-sm text-[#182D3B] focus:outline-none focus:border-[#73968A]"
                  placeholder="Type text to see subword tokenization..."
                />
              </div>
              <div className="md:col-span-4">
                <label className="flex justify-between text-xs font-semibold text-[#182D3B] mb-1.5">
                  <span>Context Limit</span>
                  <span className="font-mono tabular-nums">{contextCap} tokens</span>
                </label>
                <input
                  type="range"
                  min={8}
                  max={40}
                  value={contextCap}
                  onChange={(e) => setContextCap(Number(e.target.value))}
                  className="w-full accent-[#182D3B] cursor-pointer mt-2"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/10 flex flex-wrap gap-1.5">
              {simulatedTokens.length === 0 ? (
                <span className="text-xs text-[#182D3B]/55">Enter text above to inspect token chunks.</span>
              ) : (
                simulatedTokens.map((tok, idx) => {
                  const isDropped = idx >= contextCap;
                  return (
                    <span
                      key={`${tok}-${idx}`}
                      className={`px-2 py-0.5 rounded font-mono text-xs border ${
                        isDropped
                          ? 'bg-red-50 text-red-700 border-red-200 line-through'
                          : idx % 2 === 0
                          ? 'bg-[#DCE8E4] text-[#182D3B] border-[#73968A]/30'
                          : 'bg-[#D8A66A]/25 text-[#182D3B] border-[#D8A66A]/40'
                      }`}
                    >
                      {tok}
                    </span>
                  );
                })
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span className={overflow ? 'text-red-700 font-semibold' : 'text-[#5A7B70]'}>
                  {overflow
                    ? `Context overflow: ${used - contextCap} token(s) truncated`
                    : `${used} of ${contextCap} tokens used inside context window`}
                </span>
                <span className="font-mono tabular-nums text-[#182D3B]">{pct}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#DCE8E4] overflow-hidden">
                <div
                  className={`h-full transition-all ${overflow ? 'bg-red-600' : 'bg-[#73968A]'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        );
      }

      case 'prompt-anatomy': {
        const blocks = [
          { key: 'role' as const, label: 'System Role', preview: 'You are an expert biology tutor explaining concepts clearly.' },
          { key: 'context' as const, label: 'Delimited Source', preview: '<source>Photosynthesis converts light energy into glucose in chloroplasts.</source>' },
          { key: 'fewShot' as const, label: 'Few-Shot Example', preview: '<example>Input: Mitochondria -> Output: {"organelle":"Mitochondria","role":"ATP synthesis"}</example>' },
          { key: 'cot' as const, label: 'Step-by-Step Reasoning', preview: 'Verify facts strictly from <source> step by step before answering.' },
          { key: 'schema' as const, label: 'Output Schema', preview: 'Return valid JSON with keys: concept, summary, verified.' },
        ];
        const activeCount = Object.values(promptFlags).filter(Boolean).length;
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 space-y-2">
              <p className="text-xs font-semibold text-[#182D3B]/70 mb-2">
                Toggle Prompt Components ({activeCount}/5 active)
              </p>
              {blocks.map((b) => (
                <label
                  key={b.key}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[#F7F6F0] border border-[#182D3B]/10 cursor-pointer hover:border-[#73968A]"
                >
                  <span className="text-xs font-semibold text-[#182D3B]">{b.label}</span>
                  <input
                    type="checkbox"
                    checked={promptFlags[b.key]}
                    onChange={() =>
                      setPromptFlags((prev) => ({ ...prev, [b.key]: !prev[b.key] }))
                    }
                    className="accent-[#182D3B] w-4 h-4 cursor-pointer"
                  />
                </label>
              ))}
            </div>
            <div className="lg:col-span-7 flex flex-col justify-between p-4 rounded-xl bg-[#182D3B] text-[#F7F6F0] font-mono text-xs space-y-2">
              <div className="space-y-2">
                <div className="text-[#D8A66A] font-semibold">Assembled Prompt Preview</div>
                {blocks.filter((b) => promptFlags[b.key]).length === 0 ? (
                  <p className="text-[#F7F6F0]/60 italic">Enable at least one block on the left.</p>
                ) : (
                  blocks
                    .filter((b) => promptFlags[b.key])
                    .map((b) => (
                      <div key={b.key} className="p-2 rounded bg-white/8 text-[#DCE8E4]">
                        {b.preview}
                      </div>
                    ))
                )}
              </div>
              <div className="pt-2 border-t border-white/15 flex justify-between text-[11px]">
                <span>Constraint Clarity:</span>
                <span className="text-[#D8A66A] font-semibold">
                  {activeCount >= 4 ? 'Production Ready' : activeCount >= 2 ? 'Moderate' : 'Underspecified'}
                </span>
              </div>
            </div>
          </div>
        );
      }

      case 'hallucination-rag': {
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setRagEnabled(false)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  !ragEnabled
                    ? 'bg-[#D8A66A] text-[#182D3B]'
                    : 'bg-[#DCE8E4]/60 text-[#182D3B] hover:bg-[#DCE8E4]'
                }`}
              >
                Ungrounded Memory Only
              </button>
              <button
                type="button"
                onClick={() => setRagEnabled(true)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  ragEnabled
                    ? 'bg-[#182D3B] text-[#F7F6F0]'
                    : 'bg-[#DCE8E4]/60 text-[#182D3B] hover:bg-[#DCE8E4]'
                }`}
              >
                RAG Grounded Pipeline
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/10">
                <div className="text-xs font-semibold text-[#5A7B70] mb-1">1. User Query</div>
                <p className="text-xs text-[#182D3B]">"What did the 2024 hospital safety protocol change?"</p>
              </div>
              <div className="p-4 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/10">
                <div className="text-xs font-semibold text-[#5A7B70] mb-1">
                  2. {ragEnabled ? 'Vector + Keyword Retriever' : 'Parametric Weights Only'}
                </div>
                <p className="text-xs text-[#182D3B]/80">
                  {ragEnabled
                    ? 'Fetches Policy_v4.pdf Section 3.2 verbatim into prompt context.'
                    : 'No external lookup; model guesses from pre-training patterns.'}
                </p>
              </div>
              <div
                className={`p-4 rounded-xl border ${
                  ragEnabled
                    ? 'bg-[#DCE8E4]/50 border-[#73968A]/40'
                    : 'bg-[#D8A66A]/20 border-[#D8A66A]'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#182D3B] mb-1">
                  {ragEnabled ? (
                    <CheckCircle2 className="w-4 h-4 text-[#5A7B70]" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-[#B88649]" />
                  )}
                  <span>3. {ragEnabled ? 'Cited Verified Answer' : 'High Hallucination Risk'}</span>
                </div>
                <p className="text-xs text-[#182D3B]/85">
                  {ragEnabled
                    ? 'Quotes Section 3.2 accurately with clickable source citation.'
                    : 'May fluently invent outdated or nonexistent dosage rules.'}
                </p>
              </div>
            </div>
          </div>
        );
      }

      case 'responsible-ai': {
        const pillars = [
          { name: 'Govern', detail: 'Define accountability owners, acceptable use boundaries, and incident escalation paths before deployment.', control: 'AI Ethics Review & Policy Charter' },
          { name: 'Map', detail: 'Identify impacted communities, dual-use risks, and proxy bias columns inside training sources.', control: 'Datasheets for Datasets & Impact Assessment' },
          { name: 'Measure', detail: 'Evaluate subgroup false-positive/negative parity, adversarial red-teaming, and calibration.', control: 'Disaggregated Eval Harness & Model Card' },
          { name: 'Manage', detail: 'Monitor production drift, enforce privacy guardrails, and preserve human appeal workflows.', control: 'Human-in-the-Loop & Drift Alerts' },
        ];
        const active = pillars[nistStage];
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {pillars.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setNistStage(idx)}
                  className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    nistStage === idx
                      ? 'bg-[#182D3B] text-[#F7F6F0]'
                      : 'bg-[#DCE8E4]/65 text-[#182D3B] hover:bg-[#DCE8E4]'
                  }`}
                >
                  0{idx + 1}. {p.name}
                </button>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/10 space-y-2">
              <h4 className="text-sm font-bold text-[#182D3B]">NIST AI RMF — {active.name}</h4>
              <p className="text-sm text-[#182D3B]/80 leading-relaxed">{active.detail}</p>
              <p className="text-xs font-semibold text-[#5A7B70]">
                Key Engineering Artifact: {active.control}
              </p>
            </div>
          </div>
        );
      }

      case 'statistics-distribution': {
        const points: string[] = [];
        for (let i = 0; i <= 80; i++) {
          const x = -4 + (i / 80) * 8;
          const y = Math.exp(-0.5 * Math.pow((x - meanVal) / stdVal, 2)) / (stdVal * Math.sqrt(2 * Math.PI));
          const sx = 30 + ((x + 4) / 8) * 340;
          const sy = 190 - Math.min(155, y * 240);
          points.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
        }
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox="0 0 400 215" className="w-full bg-[#F7F6F0] rounded-xl border border-[#182D3B]/10">
                <line x1="25" y1="190" x2="375" y2="190" stroke="#182D3B" strokeOpacity="0.35" />
                <path d={`${points.join(' ')} L 370 190 L 30 190 Z`} fill="#73968A" fillOpacity="0.22" />
                <path d={points.join(' ')} fill="none" stroke="#182D3B" strokeWidth="2.5" />
                <line
                  x1={30 + ((meanVal + 4) / 8) * 340}
                  y1="25"
                  x2={30 + ((meanVal + 4) / 8) * 340}
                  y2="190"
                  stroke="#D8A66A"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <div>
                <label className="flex justify-between text-xs font-semibold text-[#182D3B] mb-1">
                  <span>Mean (μ)</span>
                  <span className="font-mono tabular-nums">{meanVal.toFixed(1)}</span>
                </label>
                <input
                  type="range"
                  min={-1.5}
                  max={1.5}
                  step={0.1}
                  value={meanVal}
                  onChange={(e) => setMeanVal(Number(e.target.value))}
                  className="w-full accent-[#182D3B] cursor-pointer"
                />
              </div>
              <div>
                <label className="flex justify-between text-xs font-semibold text-[#182D3B] mb-1">
                  <span>Standard Deviation (σ)</span>
                  <span className="font-mono tabular-nums">{stdVal.toFixed(1)}</span>
                </label>
                <input
                  type="range"
                  min={0.6}
                  max={2.0}
                  step={0.1}
                  value={stdVal}
                  onChange={(e) => setStdVal(Number(e.target.value))}
                  className="w-full accent-[#73968A] cursor-pointer"
                />
              </div>
              <p className="text-xs text-[#182D3B]/75 leading-relaxed">
                About 68% of samples fall inside [μ−σ, μ+σ] = [{(meanVal - stdVal).toFixed(1)}, {(meanVal + stdVal).toFixed(1)}]. Larger σ flattens and widens the curve.
              </p>
            </div>
          </div>
        );
      }

      case 'neural-perceptron': {
        const z = x1 * w1 + x2 * w2 + bias;
        const output = actFn === 'relu' ? Math.max(0, z) : 1 / (1 + Math.exp(-z));
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6">
              <svg viewBox="0 0 360 210" className="w-full bg-[#F7F6F0] rounded-xl border border-[#182D3B]/10">
                <line x1="70" y1="60" x2="175" y2="105" stroke="#182D3B" strokeWidth={Math.max(1, Math.abs(w1) * 2)} />
                <line x1="70" y1="150" x2="175" y2="105" stroke="#73968A" strokeWidth={Math.max(1, Math.abs(w2) * 2)} />
                <line x1="195" y1="105" x2="290" y2="105" stroke="#D8A66A" strokeWidth="3" />
                <circle cx="60" cy="60" r="22" fill="#DCE8E4" stroke="#182D3B" strokeWidth="1.5" />
                <text x="60" y="64" textAnchor="middle" className="text-[11px] font-mono fill-[#182D3B]">x₁={x1.toFixed(1)}</text>
                <circle cx="60" cy="150" r="22" fill="#DCE8E4" stroke="#182D3B" strokeWidth="1.5" />
                <text x="60" y="154" textAnchor="middle" className="text-[11px] font-mono fill-[#182D3B]">x₂={x2.toFixed(1)}</text>
                <circle cx="180" cy="105" r="30" fill="#182D3B" />
                <text x="180" y="102" textAnchor="middle" className="text-[10px] font-mono fill-[#F7F6F0]">z={z.toFixed(2)}</text>
                <text x="180" y="116" textAnchor="middle" className="text-[9px] fill-[#D8A66A]">{actFn.toUpperCase()}</text>
                <rect x="275" y="83" width="65" height="44" rx="10" fill="#73968A" />
                <text x="307" y="109" textAnchor="middle" className="text-xs font-mono font-bold fill-white">
                  {output.toFixed(2)}
                </text>
              </svg>
            </div>
            <div className="lg:col-span-6 space-y-2.5 text-xs">
              <div className="flex gap-2 mb-2">
                {(['relu', 'sigmoid'] as const).map((fn) => (
                  <button
                    key={fn}
                    type="button"
                    onClick={() => setActFn(fn)}
                    className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                      actFn === fn ? 'bg-[#182D3B] text-[#F7F6F0]' : 'bg-[#DCE8E4]/70 text-[#182D3B]'
                    }`}
                  >
                    {fn === 'relu' ? 'ReLU max(0, z)' : 'Sigmoid σ(z)'}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="flex justify-between font-medium"><span>Input x₁</span><span className="font-mono">{x1.toFixed(1)}</span></span>
                  <input type="range" min={-1} max={1} step={0.1} value={x1} onChange={(e) => setX1(Number(e.target.value))} className="w-full accent-[#182D3B]" />
                </label>
                <label className="block">
                  <span className="flex justify-between font-medium"><span>Weight w₁</span><span className="font-mono">{w1.toFixed(1)}</span></span>
                  <input type="range" min={-2} max={2} step={0.1} value={w1} onChange={(e) => setW1(Number(e.target.value))} className="w-full accent-[#182D3B]" />
                </label>
                <label className="block">
                  <span className="flex justify-between font-medium"><span>Input x₂</span><span className="font-mono">{x2.toFixed(1)}</span></span>
                  <input type="range" min={-1} max={1} step={0.1} value={x2} onChange={(e) => setX2(Number(e.target.value))} className="w-full accent-[#73968A]" />
                </label>
                <label className="block">
                  <span className="flex justify-between font-medium"><span>Weight w₂</span><span className="font-mono">{w2.toFixed(1)}</span></span>
                  <input type="range" min={-2} max={2} step={0.1} value={w2} onChange={(e) => setW2(Number(e.target.value))} className="w-full accent-[#73968A]" />
                </label>
              </div>
              <label className="block">
                <span className="flex justify-between font-medium"><span>Bias b</span><span className="font-mono">{bias.toFixed(1)}</span></span>
                <input type="range" min={-1.5} max={1.5} step={0.1} value={bias} onChange={(e) => setBias(Number(e.target.value))} className="w-full accent-[#D8A66A]" />
              </label>
            </div>
          </div>
        );
      }

      case 'optimization-loss': {
        const currentW = gdPath[gdPath.length - 1];
        const currentLoss = currentW * currentW;
        const takeStep = () => {
          const grad = 2 * currentW;
          const nextW = Math.max(-2.9, Math.min(2.9, currentW - lr * grad));
          setGdPath((prev) => [...prev.slice(-10), nextW]);
        };
        const curve: string[] = [];
        for (let i = 0; i <= 60; i++) {
          const w = -3 + (i / 60) * 6;
          const loss = w * w;
          const sx = 30 + ((w + 3) / 6) * 340;
          const sy = 185 - (loss / 9) * 145;
          curve.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
        }
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7">
              <svg viewBox="0 0 400 210" className="w-full bg-[#F7F6F0] rounded-xl border border-[#182D3B]/10">
                <path d={curve.join(' ')} fill="none" stroke="#182D3B" strokeOpacity="0.4" strokeWidth="2.5" />
                {gdPath.map((w, idx) => {
                  const sx = 30 + ((w + 3) / 6) * 340;
                  const sy = 185 - ((w * w) / 9) * 145;
                  return (
                    <circle
                      key={idx}
                      cx={sx}
                      cy={sy}
                      r={idx === gdPath.length - 1 ? 6 : 3.5}
                      fill={idx === gdPath.length - 1 ? '#D8A66A' : '#73968A'}
                      stroke="#182D3B"
                      strokeWidth="1"
                    />
                  );
                })}
                <text x="200" y="202" textAnchor="middle" className="text-[11px] font-mono fill-[#182D3B]">
                  w = {currentW.toFixed(2)} · Loss L(w) = {currentLoss.toFixed(3)}
                </text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <div>
                <label className="flex justify-between text-xs font-semibold text-[#182D3B] mb-1">
                  <span>Learning Rate (η)</span>
                  <span className="font-mono tabular-nums">{lr.toFixed(2)}</span>
                </label>
                <input
                  type="range"
                  min={0.05}
                  max={1.05}
                  step={0.05}
                  value={lr}
                  onChange={(e) => setLr(Number(e.target.value))}
                  className="w-full accent-[#182D3B] cursor-pointer"
                />
                <p className="text-[11px] text-[#182D3B]/65 mt-1">
                  {lr < 0.15 ? 'Small steps: steady but slow.' : lr <= 0.7 ? 'Balanced convergence toward minimum.' : 'Large η (>0.95): overshoots and oscillates across the valley!'}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={takeStep}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Step Gradient Descent</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGdPath([-2.4])}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#182D3B] bg-[#DCE8E4] hover:bg-[#73968A]/30 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>
        );
      }

      case 'supervised-boundary': {
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              {(['classification', 'regression'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSupMode(m)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                    supMode === m ? 'bg-[#182D3B] text-[#F7F6F0]' : 'bg-[#DCE8E4]/70 text-[#182D3B]'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <svg viewBox="0 0 400 200" className="w-full max-h-56 bg-[#F7F6F0] rounded-xl border border-[#182D3B]/10">
              {supMode === 'classification' ? (
                <>
                  <line x1="60" y1="175" x2="340" y2="30" stroke="#182D3B" strokeWidth="2.5" strokeDasharray="5 4" />
                  <circle cx="110" cy="70" r="6" fill="#73968A" />
                  <circle cx="145" cy="55" r="6" fill="#73968A" />
                  <circle cx="170" cy="85" r="6" fill="#73968A" />
                  <circle cx="90" cy="110" r="6" fill="#73968A" />
                  <rect x="230" y="115" width="11" height="11" rx="2" fill="#D8A66A" />
                  <rect x="275" y="95" width="11" height="11" rx="2" fill="#D8A66A" />
                  <rect x="255" y="145" width="11" height="11" rx="2" fill="#D8A66A" />
                  <rect x="305" y="135" width="11" height="11" rx="2" fill="#D8A66A" />
                  <text x="200" y="188" textAnchor="middle" className="text-[11px] fill-[#182D3B]">
                    Decision boundary separates discrete classes (Cross-Entropy Loss)
                  </text>
                </>
              ) : (
                <>
                  <line x1="50" y1="160" x2="350" y2="45" stroke="#182D3B" strokeWidth="2.5" />
                  {[[70, 145], [120, 138], [175, 102], [230, 96], [285, 62], [330, 58]].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="5.5" fill="#73968A" />
                  ))}
                  <text x="200" y="188" textAnchor="middle" className="text-[11px] fill-[#182D3B]">
                    Regression line minimizes vertical residual error (MSE Loss)
                  </text>
                </>
              )}
            </svg>
          </div>
        );
      }

      case 'unsupervised-clusters': {
        const stages = [
          { title: '01. Random Centroid Init', c1: [185, 105], c2: [215, 95] },
          { title: '02. Assign Points & Update', c1: [120, 95], c2: [275, 115] },
          { title: '03. Converged Clusters', c1: [105, 85], c2: [290, 125] },
        ];
        const s = stages[kmeansStep];
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {stages.map((st, idx) => (
                <button
                  key={st.title}
                  type="button"
                  onClick={() => setKmeansStep(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    kmeansStep === idx ? 'bg-[#182D3B] text-[#F7F6F0]' : 'bg-[#DCE8E4]/70 text-[#182D3B]'
                  }`}
                >
                  {st.title}
                </button>
              ))}
            </div>
            <svg viewBox="0 0 400 190" className="w-full max-h-52 bg-[#F7F6F0] rounded-xl border border-[#182D3B]/10">
              {[[85, 70], [115, 65], [95, 105], [125, 95]].map(([x, y], i) => (
                <circle key={`a-${i}`} cx={x} cy={y} r="5.5" fill={kmeansStep === 0 ? '#182D3B' : '#73968A'} fillOpacity="0.8" />
              ))}
              {[[270, 110], [305, 115], [285, 145], [310, 140]].map(([x, y], i) => (
                <circle key={`b-${i}`} cx={x} cy={y} r="5.5" fill={kmeansStep === 0 ? '#182D3B' : '#D8A66A'} />
              ))}
              <circle cx={s.c1[0]} cy={s.c1[1]} r="9" fill="none" stroke="#5A7B70" strokeWidth="3" />
              <circle cx={s.c2[0]} cy={s.c2[1]} r="9" fill="none" stroke="#B88649" strokeWidth="3" />
            </svg>
          </div>
        );
      }

      case 'rl-loop': {
        const steps = ['1. Observe State Sₜ', '2. Select Action Aₜ', '3. Environment Reward Rₜ₊₁', '4. Update Policy π'];
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {steps.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setRlStep(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      rlStep === idx ? 'bg-[#182D3B] text-[#F7F6F0]' : 'bg-[#DCE8E4]/70 text-[#182D3B]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-[#182D3B]">
                <span>Exploration ε: <strong className="font-mono">{(epsilon * 100).toFixed(0)}%</strong></span>
                <input type="range" min={0} max={0.5} step={0.05} value={epsilon} onChange={(e) => setEpsilon(Number(e.target.value))} className="accent-[#73968A]" />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border ${rlStep === 1 || rlStep === 3 ? 'bg-[#DCE8E4]/60 border-[#73968A]' : 'bg-[#F7F6F0] border-[#182D3B]/10'}`}>
                <h4 className="text-xs font-bold text-[#182D3B]">Agent (Policy π)</h4>
                <p className="text-xs text-[#182D3B]/80 mt-1">
                  {rlStep === 1
                    ? `Chooses action with ${(100 - epsilon * 100).toFixed(0)}% best-known strategy and ${(epsilon * 100).toFixed(0)}% exploration.`
                    : rlStep === 3
                    ? 'Reinforces state-action values that yielded higher discounted cumulative return.'
                    : 'Awaits environment observation and scalar reward.'}
                </p>
              </div>
              <div className={`p-4 rounded-xl border ${rlStep === 0 || rlStep === 2 ? 'bg-[#D8A66A]/20 border-[#D8A66A]' : 'bg-[#F7F6F0] border-[#182D3B]/10'}`}>
                <h4 className="text-xs font-bold text-[#182D3B]">Environment</h4>
                <p className="text-xs text-[#182D3B]/80 mt-1">
                  {rlStep === 0
                    ? 'Emits current observation vector Sₜ to the agent.'
                    : rlStep === 2
                    ? 'Transitions to next state Sₜ₊₁ and returns immediate reward Rₜ₊₁.'
                    : 'Evaluates transition dynamics continuously.'}
                </p>
              </div>
            </div>
          </div>
        );
      }

      case 'deep-layers':
      case 'generative-diffusion-llm':
      default: {
        const isGen = type === 'generative-diffusion-llm';
        if (isGen) {
          return (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2">
                  {(['discriminative', 'generative'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setGenMode(m)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                        genMode === m ? 'bg-[#182D3B] text-[#F7F6F0]' : 'bg-[#DCE8E4]/70 text-[#182D3B]'
                      }`}
                    >
                      {m} Model
                    </button>
                  ))}
                </div>
                {genMode === 'generative' && (
                  <label className="flex items-center gap-2 text-xs font-medium text-[#182D3B]">
                    <span>Temperature: <strong className="font-mono">{temperature.toFixed(1)}</strong></span>
                    <input type="range" min={0.1} max={1.2} step={0.1} value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} className="accent-[#D8A66A]" />
                  </label>
                )}
              </div>
              <div className="p-4 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/10 text-sm text-[#182D3B]/85">
                {genMode === 'discriminative' ? (
                  <p>
                    <strong>Discriminative P(Y | X):</strong> Evaluates existing input features and draws a boundary predicting class labels (e.g., Fraud vs. Safe).
                  </p>
                ) : (
                  <p>
                    <strong>Generative P(X | Prompt):</strong> Learns the underlying data distribution to synthesize new sequences or pixels. At temperature{' '}
                    <span className="font-mono font-semibold">{temperature.toFixed(1)}</span>, sampling is{' '}
                    {temperature <= 0.4 ? 'focused & deterministic (best for factual Q&A)' : temperature <= 0.8 ? 'balanced & fluent' : 'highly varied & exploratory (higher hallucination risk)'}.
                  </p>
                )}
              </div>
            </div>
          );
        }

        const deepStages = [
          { name: 'Layer 1 · Raw Input', desc: 'Ingests normalized pixel patches, waveforms, or token embeddings.' },
          { name: 'Layer 2 · Local Edges / Subwords', desc: 'Detects edges, gradients, or local grammatical dependencies.' },
          { name: 'Layer 3 · Mid-Level Motifs', desc: 'Composes textures, object parts, or semantic phrase relations.' },
          { name: 'Output · Semantic Concept', desc: 'Outputs calibrated class probabilities or contextual predictions.' },
        ];
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {deepStages.map((st, idx) => (
                <button
                  key={st.name}
                  type="button"
                  onClick={() => setSelectedLayer(idx)}
                  className={`p-2.5 rounded-lg text-xs font-semibold text-left cursor-pointer ${
                    selectedLayer === idx ? 'bg-[#182D3B] text-[#F7F6F0]' : 'bg-[#DCE8E4]/70 text-[#182D3B]'
                  }`}
                >
                  {st.name}
                </button>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-[#F7F6F0] border border-[#182D3B]/10 text-sm text-[#182D3B]/85">
              {deepStages[selectedLayer]?.desc}
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-[#182D3B]/12 p-5 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-4 border-b border-[#182D3B]/10 pb-3.5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#5A7B70] mb-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Interactive Visual Concept Explorer</span>
          </div>
          <h3 className="text-lg font-bold text-[#182D3B]">{title}</h3>
          <p className="text-xs sm:text-sm text-[#182D3B]/70 mt-0.5">{subtitle}</p>
        </div>
      </div>
      <div>{renderDiagram()}</div>
    </div>
  );
};
