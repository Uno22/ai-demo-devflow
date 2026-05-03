🚫 Sai lầm phổ biến
❌ 1 prompt = 1 feature lớn
❌ Không planning
❌ Không review
❌ Không test
❌ Không dùng subagent

✅ Công thức đúng
Small tasks + Clear prompt + Workflow + Review + Refactor

⚡ Hack tăng tốc (rất mạnh)

1. Batch task
   Instead of:

- Build auth
- Build task
- Build UI
  Do:
  👉 Split thành 10 task nhỏ
  👉 Chạy song song bằng subagent mindset

2. Prompt reuse
   Lưu prompt vào:
   .prompts/

- create-api.md
- create-ui.md
- review.md
- debug.md

3. Memory bank update
   Sau mỗi feature:
   Update memory-bank/progress.md
   👉 giúp AI không “mất trí nhớ”

4. Debug siêu nhanh
   Explain this bug step by step.

- Expected behavior
- Actual behavior
- Possible causes (ranked)
- Suggested fix

🧠 Mindset cuối cùng (quan trọng nhất)
Uno phải nghĩ:
AI = junior dev cực nhanh
Bạn = tech lead
