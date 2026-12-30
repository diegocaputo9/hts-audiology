'use client';
import { QuietBackdrop } from './mural';
import { T, EmergencyText, LocalizedElement } from '@/components/language';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, LockKeyhole, Printer, ChevronDown } from 'lucide-react';
import { LocalizedLink as Link } from '@/components/language';
import { PrintHeader } from './print-header';
import { questions, reflectionScore, areas, suggestions, answerFeedback, reflectionPriorities } from '@/lib/check-in.mjs';

const support = 'If distress makes you feel unable to stay safe, call or text 988 at any time. In immediate danger, call 911.';

export function Assessment() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(5).fill(null));
  const heading = useRef<HTMLHeadingElement>(null);
  const legend = useRef<HTMLLegendElement>(null);
  const mounted = useRef(false);
  useEffect(() => { if (!mounted.current) { mounted.current = true; return; }
    // Safari does not bring a focused title back into view when a short question becomes a long result.
    const target = legend.current || heading.current;
    if (!target) return;
    target.focus({ preventScroll: true });
    const show = () => {
      const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
      const { top } = target.getBoundingClientRect();
      if (top < header || top > innerHeight * .5) target.closest('.assessment')?.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    show();
    const frame = requestAnimationFrame(show);
    return () => cancelAnimationFrame(frame);
  }, [step]);
  const question = questions[step];
  const selected = answers[step];
  const feedback = step >= 0 && step < 5 && selected !== null ? answerFeedback(step, selected) : null;
  const priorities = step === 5 ? reflectionPriorities(answers) : null;
  const completed = answers.filter(value => value !== null).length;
  const chooseRating = (value: number) => setAnswers(current => current[step] === value ? current : current.map((answer, index) => index === step ? value : answer));
  const reset = () => { setAnswers(Array(5).fill(null)); setStep(-1); };
  return <div className="assessment-wrap"><QuietBackdrop /><LocalizedElement as="section" className="assessment" aria-label="Private tinnitus check in">
    {step === -1 ? <><h1 ref={heading} tabIndex={-1}><T>A moment for</T><br /><T>how you’re feeling.</T></h1><p><T>Tinnitus is personal. These five questions help you reflect on the past week and prepare for a conversation with your audiologist.</T></p><div className="notice"><T>This is an original wellness check in, not the validated Tinnitus Functional Index (TFI) or a diagnosis. Your reflection score describes only the answers you give here.</T></div><p><T>About 2 minutes. No name, email, or signup.</T></p><button className="button" onClick={() => setStep(0)}><T>Begin your check in </T><ArrowRight size={17} /></button><p className="check-in-support"><EmergencyText>{support}</EmergencyText></p></> : step < 5 ? <>
      <div className="assessment-progress-label"><span><T>Tinnitus check in</T></span><span><T>Question {step + 1}</T> <T>of 5</T></span></div><LocalizedElement as="progress" aria-label="Questions answered" max={5} value={completed} />
      <fieldset key={step}><legend ref={legend} id="question-title" tabIndex={-1}><T>{question.title}</T></legend><p id="question-hint" className="question-hint"><T>{question.hint}</T></p><div className="mobile-rating" data-answered={selected !== null}>
        <div className="rating-slider-heading"><label id="rating-label" htmlFor="tinnitus-rating"><T>Your rating</T></label><span className="rating-value" aria-hidden="true"><T>{selected === null ? 'Not selected' : `${selected} / 10`}</T></span></div>
        <LocalizedElement as="input" id="tinnitus-rating" type="range" min="0" max="10" step="1" value={selected ?? 0} aria-labelledby="question-title rating-label" aria-describedby="question-hint slider-instructions" aria-valuetext={selected === null ? 'No rating selected. Slide or tap the track to choose.' : `${selected} out of 10${selected === 0 ? `, ${question.low}` : selected === 10 ? `, ${question.high}` : ''}`} style={{ '--slider-progress': `${(selected ?? 0) * 10}%` } as CSSProperties} onChange={(event: React.ChangeEvent<HTMLInputElement>) => chooseRating(Number(event.currentTarget.value))} onPointerUp={(event: React.PointerEvent<HTMLInputElement>) => chooseRating(Number(event.currentTarget.value))} onKeyUp={(event: React.KeyboardEvent<HTMLInputElement>) => { if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown', 'Enter', ' '].includes(event.key)) chooseRating(Number(event.currentTarget.value)); }} />
        <div className="rating-ticks" aria-hidden="true">{Array.from({ length: 11 }, (_, value) => <span key={value} data-selected={selected === value}><span><T>{value}</T></span></span>)}</div>
        <p id="slider-instructions" className="slider-instructions"><T>Slide or tap the track to choose.</T></p>
      </div><LocalizedElement as="div" className="rating-options" role="radiogroup" aria-label={question.title} aria-describedby="question-hint">{Array.from({ length: 11 }, (_, value) => <label key={value}><LocalizedElement as="input" type="radio" name={`question-${step}`} value={value} checked={answers[step] === value} aria-label={`${value} out of 10${value === 0 ? `, ${question.low}` : value === 10 ? `, ${question.high}` : ''}`} onChange={() => chooseRating(value)} /><span><T>{value}</T></span></label>)}</LocalizedElement><div className="rating-endpoints"><span>0 · <T>{question.low}</T></span><span>10 · <T>{question.high}</T></span></div></fieldset>
      <div className="answer-feedback" role="status" aria-atomic="true">{feedback ? <><strong><T>{feedback.title}</T></strong><p><T>{feedback.description}</T></p></> : <p><T>Choose a number to see feedback on your answer. You can change your rating before continuing.</T></p>}</div>
      {feedback && <p className="answer-suggestion"><strong><T>A useful detail to consider:</T></strong> <T>{feedback.suggestion}</T></p>}
      <div className="assessment-actions"><button onClick={() => setStep(step - 1)}><T>Back</T></button><button className="button" disabled={answers[step] === null} onClick={() => setStep(step + 1)}><T>{step === 4 ? 'See my reflection' : 'Next question'}</T><ArrowRight size={16} /></button></div>
    </> : <><PrintHeader title="Tinnitus check in summary" dated /><h1 ref={heading} tabIndex={-1}><T>Your experience</T><br /><T>deserves to be heard.</T></h1><div className="score-value"><T>{reflectionScore(answers)}</T><span>/ 100</span></div><p className="result-summary"><T>Your personal reflection score</T></p><p><T>A higher number reflects more impact in the five areas you rated. There are no clinical cutoffs for this original check in. It cannot diagnose tinnitus, measure medical severity, or predict a treatment result.</T></p><p className="check-in-support"><EmergencyText>{support}</EmergencyText></p><figure className="reflection-chart" aria-labelledby="reflection-chart-title"><figcaption id="reflection-chart-title"><h2><T>Your week, at a glance.</T></h2><p><T>Your ratings, from 0 (lowest) to 10 (highest). These compare your own answers, not your results with other people.</T></p></figcaption><ul className="reflection-bars">{areas.map((area, i) => <li key={area}><div className="reflection-bar-label"><span><T>{area}</T></span><strong><T>{answers[i]}</T> <span>/ 10</span></strong></div><div className="reflection-bar-track" aria-hidden="true"><span style={{ width: `${(answers[i] ?? 0) * 10}%` }} /></div></li>)}</ul></figure><p className="result-handoff"><T>Print or save a summary to bring to your appointment.</T></p><div className="result-actions"><Link className="button" href="/book/"><T>Book a tinnitus evaluation</T> <ArrowUpRight size={16} /></Link><button className="button button-outline" onClick={() => window.print()}><T>Print my summary for my visit</T> <Printer size={16} /></button></div>
      <section className="reflection-next" aria-labelledby="reflection-next-title"><h2 id="reflection-next-title"><T>A next step that fits you.</T></h2><p><T>{priorities!.highest === 0 ? 'You selected 0 for all five questions. If tinnitus changes or you have questions, you can still ask for an evaluation.' : `Your highest rating was ${priorities!.highest} out of 10, in ${priorities!.indices.map((index: number) => areas[index].toLowerCase()).join(', ')}. Start by sharing what these areas have been like for you.`}</T></p>{priorities!.indices.length > 0 && <ul>{priorities!.indices.map((index: number) => <li key={index}><strong><T>{areas[index]}</T></strong><p><T>{suggestions[index]}</T></p></li>)}</ul>}<p><T>A hearing and tinnitus evaluation can help you understand your options. A clinician can discuss sound based approaches, hearing aids when hearing loss is present, and counseling based support as appropriate.</T></p><p className="reflection-source"><T>Learn more: </T><a href="https://www.nidcd.nih.gov/health/tinnitus" target="_blank" rel="noopener noreferrer"><T>NIH information on tinnitus and care options</T></a>.</p></section>
      <details className="reflection-answer-review"><summary><T>Review all five answers</T><ChevronDown size={18} aria-hidden="true" /></summary><ul className="checklist">{questions.map((q, i) => <li key={q.title}><T>{q.title}</T> <strong><T>{answers[i]}</T> / 10</strong></li>)}</ul></details><div className="assessment-actions"><button onClick={reset}><T>Clear answers & start again</T></button><button onClick={() => setStep(4)}><T>Review my answers</T></button></div><div className="notice"><T>If tinnitus comes with sudden hearing loss, seek urgent medical evaluation. New pulsating sounds or other concerning symptoms should be discussed with a healthcare professional.</T></div></>}
    <p className="privacy-note"><LockKeyhole size={14} /><T>Your answers stay in this page’s memory. They are not saved or sent to the clinic. Refreshing or leaving this page clears them.</T></p>
  </LocalizedElement></div>;
}
