<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- The rock ID game lives in src/game/ and renders client-only from src/routes/index.tsx, because rounds are shuffled with Math.random and would mismatch on hydration.
- src/game/Home.tsx carries @ts-nocheck from the original migration; remove it when refactoring that file.
- Detective rules live in detective-rules.ts and surface diagrams/gestures in focused components, so deductions and pointer interactions can be tested independently.
- Detective observation fields store the player's selections, not diagnostic answers; the data drives only the concealed visual simulation until case reveal.
- Observation verification uses the simulated luster category and break geometry in detective-rules.ts, and appears only after confirmed identification, so feedback matches the evidence without spoiling deductions.
