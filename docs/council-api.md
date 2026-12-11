# Council API reliability

POST `/api/council` retains its JSON request and response contract. Requests contain question, participants, and optional context. Responses contain rounds, replies, failures, summary, and summarizer; validation failures return 400 and complete initial-round failure returns 502.

Each generation has a 20-second timeout and no automatic retries. Client disconnection cancels provider calls through the request abort signal. Initial and challenge stages run participants concurrently, followed by a decision stage. The route declares a 90-second deployment duration; hosting plan limits still apply.

Successful replies survive a timeout in another role. A failed decision returns the completed rounds with a null summary. Output budgets use the AI SDK's maxOutputTokens option.

Successful requests return application/x-ndjson. Each newline-delimited event is either reply (round: initial or cross, with reply metadata/content), complete (data containing the final result), or error (safe error message). The client handles partial lines and appends replies on arrival. Validation errors remain JSON with status 400. Once streaming starts, all-role failure is reported in complete.data.error rather than changing the HTTP status. The complete event retains rounds for consumers needing the full result; the UI does not append these duplicates.
