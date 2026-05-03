Tạo file:
mkdir -p .github/workflows scripts/ai .prompts
touch .github/workflows/ai-issue-to-pr.yml

===
file content:
name: AI Issue To PR

on:
issues:
types: [labeled]

permissions:
contents: write
pull-requests: write
issues: write
checks: write

jobs:
ai-code:
if: github.event.label.name == 'ai:code'
runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          token: ${{ secrets.AI_GITHUB_TOKEN }}
          fetch-depth: 0

      - name: Setup Git
        run: |
          git config user.name "ai-coding-bot"
          git config user.email "ai-coding-bot@users.noreply.github.com"

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install dependencies
        run: npm ci

      - name: AI implement issue
        env:
          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
          GITHUB_TOKEN: ${{ secrets.AI_GITHUB_TOKEN }}
          REPO: ${{ github.repository }}
          ISSUE_NUMBER: ${{ github.event.issue.number }}
          ISSUE_TITLE: ${{ github.event.issue.title }}
          ISSUE_BODY: ${{ github.event.issue.body }}
        run: npx tsx scripts/ai/issue-to-pr.ts

===
Dùng AI_GITHUB_TOKEN dạng fine-grained PAT hoặc GitHub App token sẽ ổn hơn GITHUB_TOKEN nếu repo/org giới hạn quyền tạo PR. GitHub REST API hỗ trợ tạo PR và tạo issue/PR comments.
