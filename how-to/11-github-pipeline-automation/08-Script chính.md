scripts/ai/issue-to-pr.ts

Bản dưới đây là skeleton thực dụng. Ban đầu Uno cho AI chỉ plan + tạo PR nhỏ, chưa nên full-auto lớn.

```
import { execSync } from "node:child_process";
import fs from "node:fs";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY!;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN!;
const REPO = process.env.REPO!;
const ISSUE_NUMBER = process.env.ISSUE_NUMBER!;
const ISSUE_TITLE = process.env.ISSUE_TITLE!;
const ISSUE_BODY = process.env.ISSUE_BODY ?? "";

function sh(command: string) {
  return execSync(command, {
    encoding: "utf8",
    stdio: ["pipe", "pipe", "pipe"],
  }).trim();
}

function readIfExists(path: string) {
  return fs.existsSync(path) ? fs.readFileSync(path, "utf8") : "";
}

async function askAI(systemPrompt: string, userPrompt: string) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4.1",
      temperature: 0.2,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`OpenAI API error: ${res.status} ${await res.text()}`);
  }

  const json = await res.json();
  return json.choices?.[0]?.message?.content ?? "";
}

async function githubComment(body: string) {
  await fetch(`https://api.github.com/repos/${REPO}/issues/${ISSUE_NUMBER}/comments`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ body }),
  });
}

async function main() {
  const branch = `ai/issue-${ISSUE_NUMBER}`;
  sh(`git checkout -b ${branch}`);

  const rules = sh(`find .clinerules -type f -maxdepth 1 -print -exec cat {} \\; 2>/dev/null || true`);
  const memoryBank = sh(`find memory-bank -type f -maxdepth 1 -print -exec cat {} \\; 2>/dev/null || true`);
  const packageJson = readIfExists("package.json");

  const planPrompt = readIfExists(".prompts/issue-to-plan.md");

  const plan = await askAI(
    planPrompt,
    `
Issue #${ISSUE_NUMBER}: ${ISSUE_TITLE}

${ISSUE_BODY}

Project rules:
${rules}

Memory bank:
${memoryBank}

package.json:
${packageJson}
`
  );

  fs.writeFileSync(`ai-plan-issue-${ISSUE_NUMBER}.md`, plan);

  await githubComment(`## 🤖 AI Implementation Plan\n\n${plan}`);

  /**
   * Safety gate v1:
   * Ban đầu chỉ tạo plan PR.
   * Sau khi Uno ổn định, thay block này bằng coding agent thật.
   */
  fs.appendFileSync(
    "memory-bank/progress.md",
    `\n\n## AI Plan for Issue #${ISSUE_NUMBER}\n\n${plan}\n`
  );

  sh(`git add .`);
  sh(`git commit -m "chore(ai): plan issue #${ISSUE_NUMBER}"`);

  sh(`git push origin ${branch}`);

  const prBodyPrompt = readIfExists(".prompts/pr-description.md");
  const prBody = await askAI(
    prBodyPrompt.replaceAll("ISSUE_NUMBER", ISSUE_NUMBER),
    `Create PR description for this AI plan:\n\n${plan}`
  );

  sh(
    `gh pr create --title "AI: ${ISSUE_TITLE.replaceAll('"', '\\"')}" --body ${JSON.stringify(
      prBody
    )} --base main --head ${branch}`
  );
}

main().catch(async (error) => {
  console.error(error);
  try {
    await githubComment(`## ❌ AI coding failed\n\n\`\`\`\n${String(error.message)}\n\`\`\``);
  } catch {}
  process.exit(1);
});
```
