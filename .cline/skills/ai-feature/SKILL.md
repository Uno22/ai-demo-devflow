---
name: ai-feature
description: Use when implementing AI features such as task breakdown, summary generation, code review helper, prompt templates, or model integration.
---

# AI Feature Skill

Process:

1. Define user goal.
2. Define prompt contract.
3. Define input and output schema.
4. Add validation.
5. Add fallback behavior.
6. Add logging without sensitive data.
7. Add tests with mocked model response.

Rules:

- Never send secrets to AI model.
- Minimize context.
- Use structured JSON output when possible.
- Validate AI output before saving.
- Keep prompt templates versioned.
