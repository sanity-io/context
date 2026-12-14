# eve Sanity Context Agent

A customer support agent for your website, built with [eve](https://eve.dev) and [Sanity Context](https://go.sanity.io/3EyUUqH). Visitors ask questions in a web chat, and the agent answers from your own content instead of guessing.

**Content is Context.** Sanity Context gives your teams a collaborative, governed environment to provide agents with the right facts from all your content, so agents always answer the way they should. Point it at your Sanity datasets, website and files, and Context organizes them into a Knowledge Base and flags conflicts for your team to resolve. This agent connects through a Context MCP endpoint with the [`@sanity/context-eve`](https://www.npmjs.com/package/@sanity/context-eve) extension and reads only what it needs.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsanity-io%2Fcontext%2Ftree%2Fmain%2Fexamples%2Feve-support&project-name=eve-sanity-context-agent&repository-name=eve-sanity-context-agent&env=SANITY_CONTEXT_MCP_URL,SANITY_ORGANIZATION_TOKEN&envDescription=Your%20Sanity%20Context%20MCP%20endpoint%20URL%20and%20an%20organization%20token%20with%20the%20Context%20permission&envLink=https%3A%2F%2Fgithub.com%2Fsanity-io%2Fcontext%2Ftree%2Fmain%2Fexamples%2Feve-support%23what-you-need)

Deploy copies this example into a new repo, asks for your Context endpoint URL and token, and deploys the web chat and the agent as one Vercel project. Model calls go through the Vercel AI Gateway, authenticated by your project, so you don't need a model API key.

## Why Sanity Context

- **Better-performing context.** Agents get accurate facts your team has verified. Your sources are organized ahead of time, so the agent goes straight to the right answer and reads only what it needs.
- **The easiest way to manage agent performance.** The people who own the knowledge, voice and tone (support, docs and marketing teams) manage what agents know and do, without touching code. Developers own the agent. With [Insights](https://www.sanity.io/docs/context/insights?utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template), you can see what agents were asked, how well they answered, and where your content fell short.
- **Knowledge governance.** You decide what each agent can see. Its endpoint serves only the Knowledge Bases or dataset you choose, through an organization token with read-only access, so the agent can never change your content.

## What can customers ask?

Anything your content covers: return and shipping policies, warranties, product details, how-to articles. When your content doesn't cover a question, the agent says so and points the customer to your support team, instead of making something up.

## Which Sanity template should I use?

| You want                                                                           | Template                                                                  |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| A customer-facing agent that answers from your content                             | **eve Sanity Context Agent** (this one)                                   |
| A Slack copilot for your team that queries and edits content, schemas and releases | [eve Sanity Copilot](https://vercel.com/templates/eve/eve-sanity-copilot) |

## What you need

- **A Sanity Context MCP endpoint.** Create one in the Context app in the Sanity Dashboard, from Knowledge Bases or from a dataset, and copy its URL from the endpoint's page. New to Sanity? [Get started](https://www.sanity.io/get-started?ref=eve-support-template&utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template).

  Or set it up from the Sanity CLI (after `npx sanity@latest login`):

  ```bash
  npx sanity@latest context create --organization <organization-id> --title "Support"   # prints the Knowledge Base ID
  npx sanity@latest context sources create <knowledge-base-id> --file ./returns-policy.pdf   # or --url, or --sanity-project-id/--sanity-dataset-id/--query
  npx sanity@latest context build <knowledge-base-id> --watch
  npx sanity@latest context mcp create support --title "Support" --organization <organization-id> --knowledge-base <knowledge-base-id>   # prints the URL
  npx sanity@latest context mcp status support --organization <organization-id>
  ```

- **An organization API token with the Context permission.** Create it in Manage under your organization's API > Tokens, and give it Context with the Viewer role. Project tokens don't work.

## How it works

```text
agent/
  agent.ts                   model, with eve's shell, file and web tools off
  instructions.md            support rules
  extensions/sanity-context.ts  mounts @sanity/context-eve on your endpoint
  channels/eve.ts            who can use the chat
apps/web/                the web chat (Next.js)
vercel.ts                deploys the web chat and the agent as one project
```

- **Web chat** (`apps/web/`): eve's Next.js chat. Each conversation gets its own URL, and replies stream in as the agent works.
- **Context MCP** (`agent/extensions/sanity-context.ts`): [`@sanity/context-eve`](https://www.npmjs.com/package/@sanity/context-eve) connects to your endpoint and gets its tools on every run, so changes to its sources reach the agent without a redeploy. With Knowledge Bases, the agent gets `kb_search`, `kb_read` and `kb_read_source`. With a dataset, it gets `groq_query`, `schema_explorer` and `array_field_reader`. The same code works with either.
- **Initial context:** once per conversation, the extension loads your Knowledge Base outline (or dataset schema) and the endpoint's Instructions into the system prompt, so the agent knows what your content covers before its first lookup. If that load fails, the agent calls the `initial_context` tool instead.
- **Support rules** (`agent/instructions.md`): look things up before answering, say so when the content doesn't cover a question, and point the customer to your support team.

## Make it yours

- **What the agent knows:** change the endpoint in the Context app: its Knowledge Bases, its sources or its Instructions. No code changes or redeploys needed.
- **How it answers:** edit `agent/instructions.md`, or the endpoint's Instructions in the Context app.
- **What visitors see first:** edit the title, subtitle and starter questions in `apps/web/app/support-config.ts`.
- **When it looks things up:** edit `description` in `agent/extensions/sanity-context.ts` to describe your content.
- **The model:** change `model` in `agent/agent.ts`, or run `eve set model <provider/model>`. Any AI Gateway model works.
- **More channels:** add Slack, Discord or another channel with `eve add`. The agent and its answers stay the same.

## Before you go live

The chat is public, like most support chats: `none()` in `agent/channels/eve.ts` lets anyone on your site ask a question. The agent can only read the endpoint you connected, so serve it only content you'd publish anyway. Before you share the link:

- **Add a rate limit** on `/eve/v1/*` with a [Vercel Firewall](https://vercel.com/docs/vercel-firewall) rule.
- **Set a spend limit** for the [AI Gateway](https://vercel.com/docs/ai-gateway).
- **To make the chat private,** replace `none()` with your auth provider (Auth.js, Clerk, Sign in with Vercel). See [eve authentication](https://eve.dev/docs/guides/auth-and-route-protection).

## Run locally

```bash
npm install
cp .env.example .env.local   # add your endpoint URL, token and AI Gateway key
npm run dev:all              # web chat and agent at http://localhost:3000 (needs Vercel CLI 59.16.0+)
```

Ask something your content covers, such as a return policy or a product detail. Then ask something it doesn't cover; the agent should say it doesn't know. `npm run dev` starts the agent alone in eve's terminal UI.

## Evals

`evals/smoke.eval.ts` checks that the agent reaches Sanity Context and answers without a failed tool call. `evals/not-covered.eval.ts` checks that it says so when your content doesn't cover a question. Run them with `npm run eval`. Add your own cases next to them: real customer questions with the answer you expect.

## Troubleshooting

- `Invalid extension config: url: Sanity Context needs an https URL` when eve builds or starts: `SANITY_CONTEXT_MCP_URL` is missing or isn't a full https URL. Set it in the build environment too.
- `Invalid extension config: token: ...`: `SANITY_ORGANIZATION_TOKEN` is missing.
- The agent says it can't look things up: the endpoint rejected the token. A 401 means it's invalid or belongs to another organization (check the organization ID in the URL too). A 403 with `contextGrantRequired` or `knowledgeBaseAccessDenied` means it isn't an organization token with the Context permission.

## Learn more

- [Sanity Context](https://go.sanity.io/3EyUUqH) and [Knowledge Bases](https://www.sanity.io/docs/ai/sanity-context-knowledge-bases?utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template)
- [Connect Sanity Context with Vercel eve](https://www.sanity.io/docs/context/connect-vercel-eve?utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template)
- [Add insights to Sanity Context](https://www.sanity.io/docs/ai/sanity-context-insights?utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template)
- [eve documentation](https://eve.dev/docs) and [eve Next.js chat](https://eve.dev/docs/guides/frontend/nextjs)

## License

MIT. See [LICENSE](./LICENSE).
