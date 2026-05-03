# 👉 Nếu không có cái này, bạn sẽ không biết AI đang làm ngu ở đâu

Cần build:
ai-observability/

- log prompt
- log response
- log latency
- log cost (token usage)
- log failure

===
Prompt:
Add logging for all AI calls.

Track:

- prompt
- response
- duration
- token usage
- error

Store in:

- database table ai_logs
- or structured logs

Do not log sensitive data.

===

👉 Sau 1 tuần bạn sẽ thấy:

prompt nào tệ
feature nào fail nhiều
