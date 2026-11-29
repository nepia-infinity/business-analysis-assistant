# Development guidelines

- Keep Slack workflow callback IDs and existing behavior stable unless explicitly requested.
- Put framework definitions, perspectives, and framework-specific prompts in frameworks/.
- Register new frameworks in frameworks/index.ts; do not duplicate the selection options.
- Keep external API transport in clients/, analysis logic in services/, and configuration in config/.
- Keep Slack UI building in views/ and blocks/, and orchestration in functions/.
- Use snake_case filenames consistent with existing files.
- Preserve existing prompts unless the task explicitly changes analysis behavior.
- Add or update tests for behavior changes. Mock external APIs; do not use production credentials.
- Run deno fmt, deno task test, and deno check manifest.ts before requesting review.
- Do not commit secrets or make unrelated architectural changes.
