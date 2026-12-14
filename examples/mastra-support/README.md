# Customer Support with Sanity Context

A customer support agent that answers questions from your own content in [Sanity Context](https://go.sanity.io/jacME9a). A customer asks about a return policy, a warranty or a product, and the agent looks it up in your Knowledge Base or Sanity dataset before it replies. When your content doesn't cover a question, it says so and points the customer to your support team instead of guessing.

## Why we built this

Support agents should answer the way your support team would: from the policies, product details and help articles your company maintains, not from what a model remembers. Sanity Context organizes your Sanity datasets, website and files into Knowledge Bases, flags conflicting sources for your team to resolve, and serves them to agents through a read-only MCP endpoint.

- **Answers from verified content.** Your sources are organized ahead of time, so the agent goes straight to the right entry and reads only what it needs.
- **Content teams manage what the agent knows.** Support, docs and marketing teams update the Knowledge Base and the endpoint's Instructions in the Context app, without touching code. With [Insights](https://www.sanity.io/docs/context/insights?utm_source=partner&utm_medium=referral&utm_campaign=mastra-sanity-context&utm_content=template), they can see what customers asked and where the content fell short.
- **You decide what the agent can see.** The endpoint serves only the Knowledge Bases or dataset you choose, through a read-only organization token, so the agent can't change your content.

## Demo

<!-- TODO: REPLACE THIS PLACEHOLDER WITH THE CLOUDINARY DEMO VIDEO URL -->

<video controls width="640" height="360" src="CLOUDINARY_DEMO_VIDEO_URL_REQUIRED"></video>

## Prerequisites

- **[OpenAI API key](https://platform.openai.com/api-keys)**: set `OPENAI_API_KEY` for the default model, `openai/gpt-5.6-luna`. You can change the model in `src/mastra/agents/support-agent.ts`; another provider may need different credentials.
- **[Sanity Context MCP endpoint](https://www.sanity.io/docs/context/configure-mcp?utm_source=partner&utm_medium=referral&utm_campaign=mastra-sanity-context&utm_content=template)**: set `SANITY_CONTEXT_MCP_URL` to the endpoint's URL. In the [Sanity Dashboard](https://www.sanity.io/manage), open Context, create a Knowledge Base from your help center, files or Sanity dataset, then create an MCP endpoint for it and copy its URL. New to Sanity? [Get started](https://www.sanity.io/get-started?ref=mastra-support-template&utm_source=partner&utm_medium=referral&utm_campaign=mastra-sanity-context&utm_content=template).
- **[Sanity organization token](https://www.sanity.io/manage)**: set `SANITY_ORGANIZATION_TOKEN`. Create it in Manage under your organization's API > Tokens, with Context set to Viewer. Project tokens don't work.

## Quickstart 🚀

1. **Clone the template**
   <!-- TODO: REPLACE WITH THE TEMPLATE SLUG ONCE THE REPOSITORY IS SET UP -->
   - Run `npx create-mastra@latest --template TEMPLATE_SLUG_REQUIRED` to scaffold the project locally.
   - Enter the generated project directory and run `npm install` if dependencies were not installed during setup.
2. **Add your API keys**
   - Run `cp .env.example .env` and fill in the values described under Prerequisites.
3. **Start the dev server**
   - Run `npm run dev`.
   - Open [Mastra Studio](http://localhost:4111), select **Support Agent**, and ask "How long do I have to return something?" The agent answers from your returns policy.

## Try it out

Adjust the topics to match your content.

- Ask **Support Agent** "What are your store hours in Tokyo?" or anything else your content doesn't cover. The agent says it doesn't have that information and suggests contacting your support team, instead of making something up.
- Ask "I bought a wetsuit two years ago and a seam split. Is that covered, and how do I file a claim?" Look for one answer that combines several entries, such as the warranty terms and the claims process.
- After an answer, ask a follow-up such as "What if I lost the receipt?" The agent keeps the earlier question in mind, because the conversation is stored in memory.
- In the Context app, add a line to the endpoint's Instructions, such as "Always mention our 24/7 chat." Within five minutes, new answers follow it, with no code change or restart.

## Customization

- Open the project in your coding agent and describe what you want to change. For example: "Add a tool that looks up an order's status from our orders API, and have the agent use it for order questions. Explore the code and propose a plan before making changes."
- Point the agent at different content by creating another endpoint in the Context app, for example one that serves only your product catalog, and setting `SANITY_CONTEXT_MCP_URL` to it. Change how the agent answers in its instructions in `src/mastra/agents/support-agent.ts`.

## How it works

- `src/mastra/agents/support-agent.ts` connects to your endpoint with `MCPClient`, using the organization token as a Bearer header, and gets the endpoint's tools on every run.
- With a Knowledge Base endpoint, the agent gets `kb_search`, `kb_read` and `kb_read_source`. With an endpoint that serves a Sanity dataset, it gets `groq_query`, `schema_explorer` and `array_field_reader`. The same code works with both.
- Before each run, the agent adds the endpoint's initial context to its instructions: the Knowledge Base outline (or dataset schema) and the Instructions your team set in the Context app. It keeps a copy for five minutes. If the initial context can't be fetched, the agent keeps the `initial_context` tool and can fetch it itself.

For the setup step by step, see [Connect Sanity Context with Mastra](https://www.sanity.io/docs/context/connect-mastra?utm_source=partner&utm_medium=referral&utm_campaign=mastra-sanity-context&utm_content=template).

## Connection errors

- `Set SANITY_CONTEXT_MCP_URL and SANITY_ORGANIZATION_TOKEN in .env`: add both values to `.env` and restart the dev server.
- `Could not connect to Sanity Context` with a 401: the token is invalid or belongs to another organization. Check the organization ID in the endpoint URL too.
- `Could not connect to Sanity Context` with a 403: use an organization token with Context set to Viewer, not a project token.

## About Mastra templates

This partnership template was contributed by Sanity to show how Mastra agents can answer customer support questions from a company's own content with Sanity Context. Partnership templates live in their own repositories.

[Want to contribute?](./CONTRIBUTING.md)
