CI:

- lint
- typecheck
- test
- build

AI Review:

- summarize PR
- detect risky files
- review diff
- comment test gaps
- comment security risks

Security:

- secret scanning
- dependency audit
- permission check
- MCP readonly by default

Docs:

- update memory-bank
- update API docs
- update changelog

Note: MCP rất mạnh nhưng cần kiểm soát quyền vì đã có cảnh báo về rủi ro supply-chain và quyền quá rộng với MCP servers; dùng readonly credentials, pin version, review source trước khi cài.
