"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const stages = [
  { name: "看見", description: "發現生命中不斷重複的卡點。", question: "最近最想看清的是哪一段卡點不斷重複？", hint: "例如：關係、工作、金錢或對自己的要求。試着描述一件具體發生的事。" },
  { name: "理解", description: "探索背後的信念、情緒與過往經歷。", question: "每次出現這個卡點時，我有甚麼感受，又習慣相信甚麼？", hint: "留意自己的情緒、熟悉的想法或過往經驗。不必急着找出原因。" },
  { name: "辨識", description: "分辨現實限制與習慣性的反應。", question: "哪些事情不是我能控制的？哪些是我習慣的反應？", hint: "把外在限制、別人的行為與自己可以調整的部分分開；這不是要責怪自己。" },
  { name: "選擇", description: "嘗試不同於過去的回應方式。", question: "如果不再完全依照舊有模式，我願意怎樣回應？", hint: "可以是一句新的說話、一個界線，或容許自己停一停。" },
  { name: "創造", description: "透過新的行動，開啟新的可能。", question: "我今天或今星期可以實踐哪一個小行動？", hint: "選一件現實、可行而且安全的小事，寫下你想何時開始。" },
];

export default function FateExploration() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(stages.map(() => ""));
  const completed = step === stages.length;
  const filled = answers.filter((answer) => answer.trim()).length;
  const stage = stages[step];
  function reset() { setAnswers(stages.map(() => "")); setStep(0); }
  return (
    <section id="fate" className="relative overflow-hidden border-t border-white/10 bg-[#0d0b18] py-14 sm:py-20" aria-labelledby="fate-title">
      <div className="field-glow field-glow-two" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-3xl px-5 sm:px-8">
        <p className="text-sm font-semibold text-[#a99cff]">第六個探索主題</p>
        <h2 id="fate-title" className="mt-3 text-balance text-3xl font-medium leading-tight tracking-[-.025em] sm:text-4xl">命運與選擇｜從重複到自由</h2>
        <p className="mt-5 text-xl leading-relaxed text-[#e4def9]">是命運選擇了我們，還是我們一直在選擇相似的命運？</p>
        <p className="mt-3 leading-7 text-[#b8b3ca]">探索的目的，不是預測命運，而是看見自己如何參與塑造命運。過往與環境可能影響我們，但並非所有遭遇都是自己的選擇。</p>
        <div className="mt-7 grid grid-cols-5 gap-1 sm:gap-2" aria-label="五個探索階段">
          {stages.map((item, i) => <button key={item.name} type="button" aria-current={step === i ? "step" : undefined} onClick={() => setStep(i)} className={`min-h-12 rounded-xl border px-1 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a394ff] ${step === i ? "border-[#9d8fff] bg-[#272247] text-white" : "border-white/10 bg-white/[.045] text-[#b8b3ca] hover:bg-white/10"}`}>{item.name}</button>)}
        </div>
        <div className="mt-4 rounded-[1.75rem] border border-white/10 bg-[#171326]/90 p-5 shadow-[0_30px_90px_rgba(0,0,0,.38)] backdrop-blur-xl sm:p-7">
          <div className="mb-6 flex items-center gap-4"><Progress value={completed ? 100 : (step + 1) * 20} className="h-1.5 bg-white/10 [&_[data-slot=progress-indicator]]:bg-[#9f91ff]" aria-label="探索階段進度" /><span className="shrink-0 text-sm text-[#b8b3ca]">{completed ? "完成" : `${step + 1} / 5`}</span></div>
          {!completed && stage ? <>
            <p className="text-sm font-semibold text-[#b4a8ff]">{stage.name} · {stage.description}</p>
            <label htmlFor="fate-answer" className="mt-3 block text-balance text-2xl font-medium leading-snug">{stage.question}</label>
            <p id="fate-hint" className="mt-3 leading-7 text-[#b8b3ca]">{stage.hint}</p>
            <textarea id="fate-answer" aria-describedby="fate-hint" value={answers[step]} onChange={(event) => { const value = event.target.value; setAnswers((previous) => previous.map((answer, i) => i === step ? value : answer)); }} rows={5} className="mt-5 w-full resize-y rounded-2xl border border-white/20 bg-white/[.045] p-4 text-base leading-7 text-white placeholder:text-[#a39db2] focus:border-[#9d8fff] focus:outline-none focus:ring-2 focus:ring-[#9d8fff]/30" placeholder="在這裏寫下你的想法（可略過）…" />
            <p className="mt-2 text-sm leading-6 text-[#b8b3ca]">反思只保留在目前頁面，不會上載；離開或重新整理頁面後會清除。</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Button variant="ghost" disabled={step === 0} onClick={() => setStep((previous) => previous - 1)} className="h-11 rounded-full px-4 text-[#b8b3ca] hover:bg-white/5 hover:text-white">上一步</Button>
              <Button onClick={() => setStep((previous) => previous + 1)} className="h-11 rounded-full bg-[#a394ff] px-5 text-[#171126] hover:bg-[#b5a9ff]">{step === stages.length - 1 ? "整理我的反思" : "下一步"}</Button>
            </div>
          </> : <div aria-live="polite">
            <h3 className="text-2xl font-medium">我的反思與新選擇</h3>
            <p className="mt-2 leading-7 text-[#b8b3ca]">已寫下 {filled} / 5 個階段的反思。你可以回到任何階段補充。</p>
            <div className="mt-5 space-y-3">
              {stages.map((item, i) => <div key={item.name} className={`rounded-2xl border p-4 ${i === 4 ? "border-[#a394ff]/30 bg-[#7969da]/10" : "border-white/10 bg-white/[.045]"}`}>
                <div className="flex items-center justify-between gap-3"><h4 className="font-medium text-[#b4a8ff]">{item.name}</h4><button type="button" onClick={() => setStep(i)} className="min-h-10 rounded-lg px-2 text-sm text-[#e4def9] underline underline-offset-4 hover:text-white">編輯</button></div>
                <p className="whitespace-pre-wrap break-words leading-7 text-[#e4def9]">{answers[i].trim() || "尚未寫下反思"}</p>
              </div>)}
            </div>
            <Button onClick={reset} className="mt-6 h-11 w-full rounded-full bg-[#a394ff] text-[#171126] hover:bg-[#b5a9ff]">重新開始探索</Button>
          </div>}
        </div>
        <blockquote className="mt-8 space-y-4 border-l-2 border-[#9e91ef] pl-5 text-lg leading-8 text-[#e4def9]">
          <p>覺察，是從被命運推動，到主動參與自己人生的開始。</p>
          <p>過去可以解釋今天的我，卻不必決定明天的我。</p>
        </blockquote>
      </div>
    </section>
  );
}
