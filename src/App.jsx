import React, { useState, useEffect, useRef } from 'react';

const sampleSituations = [
  {
    id: 's1',
    title: 'Responding to an unexpected client complaint',
    prompt: 'Imagine you are the Sales Manager and a client emails saying the delivery was late. How would you respond professionally?',
    expressions: [
      { phrase: 'I apologize for the delay.', pt: 'Peço desculpas pelo atraso.', notes: 'Short, professional apology. Use at start of email or call.', variety: 'AmE/BrE' },
      { phrase: 'We are looking into the matter.', pt: 'Estamos analisando a situação.', notes: 'Shows you are investigating and taking ownership.', variety: 'AmE/BrE' },
      { phrase: "I assure you it won't happen again.", pt: 'Garanto que isso não acontecerá novamente.', notes: 'Strong reassurance — use only if you can back it up.', variety: 'AmE/BrE' },
      { phrase: "Please let me know if there's anything else I can assist you with.", pt: 'Por favor, me avise se houver algo mais em que eu possa ajudar.', notes: 'Polite closing offering further help.', variety: 'AmE/BrE' },
    ]
  },
  {
    id: 's2',
    title: 'Asking for clarification during a meeting',
    prompt: 'Imagine you are a Project Manager and a stakeholder uses an ambiguous requirement. How do you ask for clarification politely?',
    expressions: [
      { phrase: 'Could you clarify what you mean by... ?', pt: 'Você poderia esclarecer o que quer dizer com... ?', notes: 'Neutral, polite — good for meetings.', variety: 'AmE/BrE' },
      { phrase: 'Just to make sure I understand...', pt: 'Só para ter certeza que entendi...', notes: 'Softens the question; shows active listening.', variety: 'AmE/BrE' },
      { phrase: 'Do you mean X or Y?', pt: 'Você quer dizer X ou Y?', notes: 'Gives concrete options to speed up clarification.', variety: 'AmE/BrE' },
    ]
  },
  {
    id: 's3',
    title: 'Declining extra work politely',
    prompt: 'Imagine you are an Engineer and your manager asks you to take on a large task beyond your capacity. How to say no professionally?',
    expressions: [
      { phrase: "I'm afraid I won't be able to take that on right now.", pt: 'Receio que não poderei assumir isso agora.', notes: 'Polite refusal with a softening phrase.', variety: 'AmE/BrE' },
      { phrase: 'Could we prioritise this with the team and find a feasible deadline?', pt: 'Podemos priorizar isso com a equipe e encontrar um prazo viável?', notes: 'Offers an alternative solution — very professional.', variety: 'AmE/BrE' },
    ]
  }
];

export default function App() {
  const [situations] = useState(sampleSituations);
  const [index, setIndex] = useState(0);
  const [showPt, setShowPt] = useState(true);
  const [selected, setSelected] = useState(null);
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('becc-progress')) || {};
    } catch {
      return {};
    }
  });

  const current = situations[index];
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  const [voiceLocale, setVoiceLocale] = useState('en-US');

  useEffect(() => {
    setSelected(current.expressions[0]);
  }, [index]);

  useEffect(() => {
    localStorage.setItem('becc-progress', JSON.stringify(progress));
  }, [progress]);

  function markMastered(sitId, phrase) {
    const key = `${sitId}:${phrase}`;
    setProgress(prev => ({ ...prev, [key]: true }));
  }

  function playPhrase(phrase) {
    if (!synth) return;
    if (synth.speaking) synth.cancel();
    const utter = new SpeechSynthesisUtterance(phrase);
    utter.lang = voiceLocale;
    synth.speak(utter);
  }

  function nextSituation() {
    setIndex((i) => (i + 1) % situations.length);
  }
  function prevSituation() {
    setIndex((i) => (i - 1 + situations.length) % situations.length);
  }

  const totalExpressions = situations.reduce((acc, s) => acc + s.expressions.length, 0);
  const masteredCount = Object.keys(progress).length;
  const percent = Math.round((masteredCount / totalExpressions) * 100);

  const practiceRef = useRef();

  function submitPractice(sitId) {
    const val = practiceRef.current.value.trim();
    if (!val) return alert('Please write or say your response in the practice box.');
    const phrase = selected?.phrase;
    if (phrase && val.includes(phrase.split(' ')[0])) {
      markMastered(sitId, phrase);
      alert('Good attempt — we marked that expression as practised. Keep going!');
      practiceRef.current.value = '';
    } else {
      alert('Nice try — try to include one of the expressions from the pack in your answer.');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Real-Life Business English — Crash Course</h1>
            <p className="text-sm text-slate-600 mt-1">Short, practical situations for busy Brazilian professionals.</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500">Progress</div>
            <div className="w-48 bg-white rounded-lg shadow-sm p-2 mt-1">
              <div className="text-sm font-medium">{masteredCount} / {totalExpressions} expressions</div>
              <div className="h-2 bg-slate-200 rounded mt-2 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded" style={{ width: `${percent}%` }} />
              </div>
              <div className="text-xs text-slate-500 mt-1">{percent}%</div>
            </div>
          </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="md:col-span-2 bg-white p-6 rounded-2xl shadow">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold">{current.title}</h2>
                <p className="text-slate-600 mt-2">{current.prompt}</p>
              </div>

              <div className="space-x-2">
                <button onClick={prevSituation} className="px-3 py-2 rounded-lg border">Prev</button>
                <button onClick={nextSituation} className="px-3 py-2 rounded-lg bg-amber-400">Next</button>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Expression Pack</h3>
                <div className="flex items-center gap-3">
                  <label className="text-sm text-slate-500">Show Portuguese</label>
                  <input type="checkbox" checked={showPt} onChange={() => setShowPt(s => !s)} />
                </div>
              </div>

              <div className="mt-4 grid gap-3">
                {current.expressions.map((ex, i) => {
                  const key = `${current.id}:${ex.phrase}`;
                  const mastered = !!progress[key];
                  return (
                    <div key={i} className={`p-4 border rounded-lg ${selected === ex ? 'ring-2 ring-amber-200' : ''} bg-gradient-to-tr from-white to-slate-50`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-semibold">{ex.phrase}</div>
                          {showPt && <div className="text-sm text-slate-600 mt-1">{ex.pt}</div>}
                          <div className="text-xs text-slate-500 mt-2">{ex.notes}</div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <div className="text-xs text-slate-500">{ex.variety}</div>
                          <div className="flex gap-2">
                            <button onClick={() => { setSelected(ex); playPhrase(ex.phrase); }} className="px-2 py-1 border rounded">Play</button>
                            <button onClick={() => markMastered(current.id, ex.phrase)} className={`px-2 py-1 rounded ${mastered ? 'bg-emerald-500 text-white' : 'border'}`}>
                              {mastered ? 'Mastered' : 'Mark'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-medium">Practice (speaking & writing)</h4>
              <p className="text-sm text-slate-500">Use one or two expressions from the pack. Speak out loud or write below.</p>
              <textarea ref={practiceRef} className="w-full mt-3 p-3 border rounded h-28" placeholder="Write your response here..." />
              <div className="flex items-center gap-3 mt-3">
                <select value={voiceLocale} onChange={(e) => setVoiceLocale(e.target.value)} className="p-2 border rounded">
                  <option value="en-US">English (US)</option>
                  <option value="en-GB">English (UK)</option>
                </select>
                <button onClick={() => submitPractice(current.id)} className="px-4 py-2 bg-sky-600 text-white rounded">Submit practice</button>
                <button onClick={() => { if (selected) playPhrase(selected.phrase); }} className="px-3 py-2 border rounded">Play selected</button>
              </div>
            </div>

          </section>

          <aside className="bg-white p-6 rounded-2xl shadow flex flex-col gap-4">
            <div>
              <h3 className="font-medium">Quick Tip</h3>
              <p className="text-sm text-slate-600 mt-2">Always start with a short softening phrase ("I’m sorry","I apologize") when responding to problems. Then state the action you will take.</p>
            </div>

            <div>
              <h3 className="font-medium">Example Email (short)</h3>
              <div className="text-sm text-slate-600 mt-2 bg-slate-50 p-3 rounded">
                <strong>Subject:</strong> Apologies for delayed delivery
                <br />
                Dear Ms. Silva,
                <br />
                I apologize for the delay in your shipment. We are looking into the matter and will update you by tomorrow. I assure you it won’t happen again. Please let me know if there’s anything else I can assist you with.
                <br />
                Best regards,
                <br />
                [Your name]
              </div>
            </div>

            <div>
              <h3 className="font-medium">Style: Casual vs Formal</h3>
              <div className="text-sm text-slate-600 mt-2">
                <div><strong>Casual:</strong> "Sorry about the delay — we’re checking it now."</div>
                <div className="mt-2"><strong>Formal:</strong> "I apologize for the delay. We are currently investigating the issue and will inform you of the outcome."</div>
              </div>
            </div>

            <div>
              <h3 className="font-medium">Teacher's note (for you)</h3>
              <div className="text-sm text-slate-600 mt-2">Keep lessons under 10 minutes. Encourage repetition and roleplay. Gradually remove Portuguese translations after 4–6 repetitions.</div>
            </div>

          </aside>
        </main>

        <footer className="mt-8 text-center text-sm text-slate-500">Created for Daby — copy, edit and expand the situations array to grow your course.</footer>
      </div>
    </div>
  );
}
