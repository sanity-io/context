# eve Agent App

This project uses the eve framework: an agent is a directory of files under `agent/`, and eve compiles and runs it.

For a content-only change to the root agent's identity, purpose, tone, or response guidelines, edit its existing authored instructions. Fresh projects use `agent/instructions.md`; a project may instead use `agent/instructions.ts` or files under `agent/instructions/`. You do not need to read the framework docs for a content-only instructions change. A fresh project already has its selected model in `agent/agent.ts`; preserve that file unless the user asks to change the model.

## Read the docs before writing code

```sh
ls node_modules/eve/docs
```

Start with `docs/README.md`: it maps each task to the page that covers it. Read that page before authoring tools, connections, channels, skills, subagents, schedules, or deployment. In a workspace or local package install, resolve the installed `eve` package location first. If the package docs are missing, use https://eve.dev/docs.

Use a bounded authoring loop:

1. Read the relevant page and inspect only files you will modify or need to imitate.
2. Stop discovery once the file location, imports, and definition shape are clear. Implement the smallest complete behavior the user requested.
3. Run one narrow verification. Expand investigation only when it fails or the request needs project-specific details.

Follow links or inspect public types only when the routed page leaves the task unanswered. Do not recursively glob `node_modules`, enumerate the entire docs tree, or read unrelated scaffold files when the direct path is known. Package-manager links can hide files from recursive glob tools even though direct reads work.

## Prefer an existing integration

When a task names an external product or service, search the registry before implementing its integration. For a generic capability, author a tool instead.

```sh
eve registry search <query> --json
eve registry view <item>
```

Prefer items whose `implementation` is `native`; use Chat SDK adapters when no native channel fits. `registry view` links the item's documentation.

Install without driving interactive prompts:

```sh
eve add <item> --non-interactive
```

Exit code 0 means setup completed, 1 failed, and 2 needs an answer or a prerequisite. On exit 2, run the `next.command` from the final NDJSON event. For a non-secret question, replace its `<JSON value>` answer placeholder with the answer you collected; string values need JSON quotes. Never pass a secret in `--answer`. See `docs/install-integrations.mdx` for setup prerequisites.

## Use eve for Vercel operations

Use eve to link and deploy Vercel projects:

```sh
eve link --non-interactive --project <name-or-id> [--team <team-id-or-slug>]
eve deploy --non-interactive --yes [--project <name-or-id>]
```

A setup may report `eve link` as a prerequisite; run it, then retry the continuation. When a completed setup event has `deploymentRequired: true`, run the `next` command it reports.

## Validate the change

Run the validation the task requests. When it does not establish the behavior you changed, run the narrowest relevant check.

## Sanity Context in this template

The agent answers from a Sanity Context MCP endpoint. Keep these parts working when you change it:

- `agent/extensions/sanity-context.ts` mounts `@sanity/context-eve` on `SANITY_CONTEXT_MCP_URL` with `SANITY_ORGANIZATION_TOKEN`. The extension connects over the Context MCP, loads the endpoint's initial context into the system prompt and keeps the `initial_context` tool as a fallback. Don't replace it with a hand-written connection or your own MCP requests.
- `agent/instructions.md` holds the support rules. If the token is rejected, the run doesn't fail; the rules tell the agent to say it can't look things up instead of answering from memory.
- `agent/agent.ts` sets `defaultTools: false` so the agent answers only from Sanity. Turn it on only if the use case needs shell, file or web tools.
- The token must be an organization token with the Context permission. Project tokens are refused with `403 contextGrantRequired`.
- To change what the agent knows, change the endpoint in the Sanity Context app (its source, or its Instructions field), not this code.
- `apps/web/` is eve's generated Next.js web chat. Visitor-facing copy (title, subtitle, starter questions) is in `apps/web/app/support-config.ts`. `vercel.ts` deploys the web chat and the agent as one project.
- `agent/channels/eve.ts` ends with `none()`, so the chat is public. Keep it only while the endpoint serves public content, and recommend a Vercel Firewall rate limit and an AI Gateway spend limit. Replace it with an auth provider for a private chat.
