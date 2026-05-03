// scripts/ai/pr-review.ts

import { execSync } from "node:child_process";
import fs from "node:fs";

const repo = process.env.REPO!;
const prNumber = process.env.PR_NUMBER!;
const token = process.env.GITHUB_TOKEN!;
const apiKey = process.env.OPENAI_API_KEY!;

if (!repo || !prNumber || !token || !apiKey) {
  throw new Error("Missing required env vars");
}

function sh(cmd: string) {
  return execSync(cmd, { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
}

const diff = sh(`git diff ${process.env.BASE_SHA}...${process.env.HEAD_SHA}`);
const prompt = fs.readFileSync(".prompts/pr-review.md", "utf8");

const body = {
  model: "gpt-4.1",
  messages: [
    {
      role: "system",
      content: prompt,
    },
    {
      role: "user",
      content: `
Repository: ${repo}
PR: ${prNumber}

Diff:

${diff.slice(0, 120000)}
`,
    },
  ],
};

const response = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify(body),
});

const json = await response.json();
const review = json.choices?.[0]?.message?.content ?? "AI review failed.";

await fetch(
  `https://api.github.com/repos/${repo}/issues/${prNumber}/comments`,
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      body: `## 🤖 AI PR Review\n\n${review}`,
    }),
  }
);
