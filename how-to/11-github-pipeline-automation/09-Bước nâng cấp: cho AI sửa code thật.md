Sau khi bản plan-only chạy ổn, thêm command này vào workflow:

```
      - name: Install AI coding CLI
        run: npm install -g @anthropic-ai/claude-code
```

Sau đó trong script, thay phần “Safety gate v1” bằng:

```
const implementPrompt = readIfExists(".prompts/implement-feature.md");

fs.writeFileSync(
  ".ai-current-task.md",
  `
${implementPrompt}

Issue:
#${ISSUE_NUMBER} ${ISSUE_TITLE}

${ISSUE_BODY}

Plan:
${plan}
`
);

sh(`claude -p "$(cat .ai-current-task.md)" --dangerously-skip-permissions`);
```

Nhưng anh khuyên Uno làm theo 3 mode:

```
Mode 1: Plan-only
Mode 2: Code small issue only
Mode 3: Full issue → PR
```

Không nhảy thẳng Mode 3.
