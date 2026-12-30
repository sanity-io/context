# Customer Support with Sanity Context

A customer support agent that answers questions from your own content in [Sanity Context](https://go.sanity.io/jacME9a). A customer asks about a return policy, a warranty or a product, and the agent looks it up in your Knowledge Base or Sanity dataset before it replies. When your content doesn't cover a question, it says so and points the customer to your support team instead of guessing.

## Why we built this

Support agents should answer from the policies, product details and help articles your company maintains, not from what a model remembers. This template connects a Mastra agent to that content through a Sanity Context MCP endpoint: Sanity Context serves the content your team keeps up to date, and Mastra supplies the agent, memory and Studio.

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
- The endpoint decides which tools the agent gets, so the same code works with a Knowledge Base or a Sanity dataset.
- Before each run, the agent adds the endpoint's initial context to its instructions: the Knowledge Base outline (or dataset schema) and the Instructions your team set in the Context app. It keeps a copy for five minutes. If that fetch fails, the agent fetches the initial context itself.

For the setup step by step, see [Connect Sanity Context with Mastra](https://www.sanity.io/docs/context/connect-mastra?utm_source=partner&utm_medium=referral&utm_campaign=mastra-sanity-context&utm_content=template).

This example doesn't record conversations, so they won't appear in [Insights](https://www.sanity.io/docs/context/insights?utm_source=partner&utm_medium=referral&utm_campaign=mastra-sanity-context&utm_content=template). Recording needs an organization token with Context Editor access or higher.

## Connection errors

See [Troubleshoot common errors](https://www.sanity.io/docs/context/connect-mastra?utm_source=partner&utm_medium=referral&utm_campaign=mastra-sanity-context&utm_content=template#errors-heading).

## About Mastra templates

This partnership template was contributed by Sanity to show how Mastra agents can answer customer support questions from a company's own content with Sanity Context.

[Want to contribute?](./CONTRIBUTING.md)
