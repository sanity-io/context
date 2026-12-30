# eve Sanity Context Agent

A customer support agent for your website, built with [eve](https://eve.dev) and [Sanity Context](https://go.sanity.io/3EyUUqH). Visitors ask questions in a web chat, and the agent answers from your own content instead of guessing.

Sanity Context serves your content to agents through an MCP endpoint. This agent connects to it with the [`@sanity/context-eve`](https://www.npmjs.com/package/@sanity/context-eve) extension.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsanity-io%2Fcontext%2Ftree%2Fmain%2Fexamples%2Feve-support&project-name=eve-sanity-context-agent&repository-name=eve-sanity-context-agent&env=SANITY_CONTEXT_MCP_URL,SANITY_ORGANIZATION_TOKEN&envDescription=Your%20Sanity%20Context%20MCP%20endpoint%20URL%20and%20an%20organization%20token%20with%20the%20Context%20permission&envLink=https%3A%2F%2Fgithub.com%2Fsanity-io%2Fcontext%2Ftree%2Fmain%2Fexamples%2Feve-support%23what-you-need)

Deploy copies this example into a new repo, asks for your Context endpoint URL and token, and deploys the web chat and the agent as one Vercel project. Model calls go through the Vercel AI Gateway, authenticated by your project, so you don't need a model API key.

## What can customers ask?

Anything your content covers: return and shipping policies, warranties, product details, how-to articles. When your content doesn't cover a question, the agent says so and points the customer to your support team, instead of making something up.

## What you need

- **A Sanity Context MCP endpoint.** Create one in the Context app in the Sanity Dashboard, from Knowledge Bases or from a dataset, and copy its URL from the endpoint's page. New to Sanity? [Get started](https://www.sanity.io/get-started?ref=eve-support-template&utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template).

  You can also set it up with the [Sanity CLI](https://www.sanity.io/docs/cli-reference/cli-context?utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template).

- **An organization API token with the Context permission.** Create it in Manage under your organization's API > Tokens, and give it Context with the Viewer role. Project tokens don't work.

Set both as environment variables. Set `SANITY_CONTEXT_MCP_URL` in the build environment too.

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
- **Context MCP** (`agent/extensions/sanity-context.ts`): [`@sanity/context-eve`](https://www.npmjs.com/package/@sanity/context-eve) connects to your endpoint and gets its tools on every run, so changes to its sources reach the agent without a redeploy. The endpoint decides which tools the agent gets.
- **Initial context:** once per conversation, the extension loads your Knowledge Base outline (or dataset schema) and the endpoint's Instructions into the system prompt, so the agent knows what your content covers before its first lookup. If that load fails, the agent fetches the initial context itself.
- **Support rules** (`agent/instructions.md`): look things up before answering, say so when the content doesn't cover a question, and point the customer to your support team.

This example doesn't record conversations, so they won't appear in [Insights](https://www.sanity.io/docs/context/insights?utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template). Recording needs an organization token with Context Editor access or higher.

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

`evals/smoke.eval.ts` checks that the agent reaches Sanity Context and answers without a failed tool call. Run it with `npm run eval`. Add your own cases next to it: real customer questions with the answer you expect.

## Troubleshooting

If the agent says it can't look things up, check that `SANITY_ORGANIZATION_TOKEN` is an organization token with Context Viewer, not a project token. For other errors, see [Connect Sanity Context with Vercel eve](https://www.sanity.io/docs/context/connect-vercel-eve?utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template).

## Learn more

- [Sanity Context](https://go.sanity.io/3EyUUqH) and [Knowledge Bases](https://www.sanity.io/docs/context/knowledge-bases?utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template)
- [Connect Sanity Context with Vercel eve](https://www.sanity.io/docs/context/connect-vercel-eve?utm_source=partner&utm_medium=referral&utm_campaign=vercel-sanity-context&utm_content=template)
- [eve documentation](https://eve.dev/docs) and [eve Next.js chat](https://eve.dev/docs/guides/frontend/nextjs)

## License

MIT. See [LICENSE](./LICENSE).
