Tạo 6 “role prompt”:

.prompts/roles/
├── product-analyst.md
├── architect.md
├── backend-dev.md
├── frontend-dev.md
├── qa-engineer.md
└── security-reviewer.md

# ==

Flow làm feature:
Issue
↓
Product Analyst: clarify requirement
↓
Architect: design solution
↓
Backend Dev: API + DB
↓
Frontend Dev: UI
↓
QA Engineer: tests
↓
Security Reviewer: review
↓
PR Bot: final review

# ==

Master prompt cho Cline:
You are running an AI software team.

Feature:
<paste GitHub issue>

Use these roles:

1. Product Analyst
2. Architect
3. Backend Developer
4. Frontend Developer
5. QA Engineer
6. Security Reviewer

Process:

1. Product Analyst creates requirement checklist.
2. Architect creates technical design.
3. Backend Developer implements API.
4. Frontend Developer implements UI.
5. QA Engineer adds tests.
6. Security Reviewer reviews risks.
7. Update memory-bank/progress.md.

Do not skip planning.
Do not implement everything in one giant step.
