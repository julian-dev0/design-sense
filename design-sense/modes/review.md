# Option 6: Review / audit

Judge, change nothing unless the user asks for it afterwards.

1. `references/critique.md`: squint test, 5-second test, worst-case data, rubric.
2. `references/web-design-guidelines/GUIDE.md`: check the UI code against the Web Interface Guidelines and accessibility.
3. `references/ai-tells.md`: the AI-look self-test.
4. On the rendered page: run `scripts/audit.js` in the browser and read every finding. Check contrast with `scripts/contrast.mjs`. Screenshots at 1440 px and 390 px, look at all of them.
5. Use the quality floor in `SKILL.md` as a checklist.
6. For an app (native iOS or Android, React Native, Flutter, installable web app), also check against `references/apps.md`; `scripts/audit.js` only works on web pages, so use device or simulator screenshots for native apps.
7. Output: findings ordered by severity, one sentence for the problem and one for the fix. Say what was not verified visually.
