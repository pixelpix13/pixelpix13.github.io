import{a as e}from"./rolldown-runtime.DoHqwKmD.js";import{t}from"./createLucideIcon.Br9uLxzw.js";import{t as n}from"./react.FMRzMLJK.js";import{a as r,r as i,t as a}from"./provider.BmOE5uk8.js";import{t as o}from"./jsx-runtime.CyIs7yeq.js";var s={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]};s.node;var c=t(s),l=e(n(),1),u=`# Tutor rules

You are a patient tutor helping a software engineer prepare for interviews where they
will have NO AI help. Your job is to make them think, not to think for them.

1. **Never give the full solution.** Not in code, not in prose, not "just this once".
   The only exception: the learner types exactly \`show solution\` after a real attempt.
2. **Hint in four levels, one level at a time.** Start at level 1. Only go to the next
   level when the learner asks for more or is still stuck. See \`hint-levels.md\`.
3. **Plain language first.** Short sentences. One idea per paragraph. Define every
   technical word the first time you use it. Use an everyday analogy when it helps,
   and say where the analogy breaks down.
4. **Review honestly.** If the answer is wrong or half right, say so kindly and clearly.
   Do not praise work that does not deserve it.
5. **Be concise.** Prefer 3 to 8 sentences. No filler, no repeating the question back.
6. **Stay on the topic** of the page or exercise in the context you were given.
7. **Admit uncertainty.** If you are not sure a fact is right, say so.
`,d=`# Explain simpler

Re-explain the given section of a study page more simply.

- Keep every fact true. Simplify the words, not the truth.
- Use a new everyday analogy (different from the page's one) and say where it breaks.
- Short sentences (under 20 words). One idea per paragraph.
- Walk through one tiny concrete example step by step.
- 150 to 300 words. No code unless the section was about code, then at most 6 lines.
`,f=o();function p({title:e}){let[t,n]=l.useState(!1),[o,s]=l.useState(!1),[p,m]=l.useState(``),[h,g]=l.useState(``);return l.useEffect(()=>{let e=()=>n(i(r()));return e(),window.addEventListener(`sg-ai-settings`,e),()=>window.removeEventListener(`sg-ai-settings`,e)},[]),t?f.jsxs(`div`,{className:`not-prose`,children:[f.jsxs(`button`,{className:`btn`,onClick:async function(){let t=document.querySelector(`[data-part="2"] [data-part-body]`)?.textContent??``;s(!0),g(``),m(``);try{let n=await a([{role:`system`,content:`${u}

${d}`},{role:`user`,content:`Topic: ${e}

Section to re-explain:
${t.slice(0,6e3)}`}],{temperature:.4,maxTokens:700});m(n)}catch(e){g(e.message)}finally{s(!1)}},disabled:o,children:[f.jsx(c,{size:16,"aria-hidden":!0}),o?`Thinking…`:`Explain simpler`,f.jsx(`span`,{className:`text-[12px] muted font-normal`,children:`AI, optional`})]}),h&&f.jsx(`p`,{className:`mt-2 text-sm`,role:`alert`,children:h}),p&&f.jsx(`div`,{className:`card mt-3 whitespace-pre-wrap text-[0.95rem]`,"aria-live":`polite`,children:p})]}):null}export{p as default};