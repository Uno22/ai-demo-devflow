GitHub Issue có label: ai:code
↓
GitHub Actions trigger
↓
AI đọc issue + memory-bank + rules
↓
AI tạo implementation plan
↓
AI sửa code trên branch mới
↓
Chạy lint/typecheck/test
↓
AI tự review diff
↓
Tạo Pull Request
↓
Comment summary + checklist

GitHub Actions cần bật quyền cho workflow tạo PR trong repository settings, và workflow cần contents: write, pull-requests: write, issues: write. GitHub docs có phần riêng cho workflow permissions và quyền pull-requests: write.
