import sanityContext from '@sanity/context-eve'

// Connects the agent to your Sanity Context MCP endpoint. The extension loads the
// endpoint's initial context (its Knowledge Base outline or schema, plus the
// Instructions you set in the Context app) into the system prompt, and gets the
// endpoint's tools on every run. Change what the agent knows in the Context app,
// not here.
export default sanityContext({
  url: process.env.SANITY_CONTEXT_MCP_URL!,
  token: process.env.SANITY_ORGANIZATION_TOKEN!,
  // The model reads this to decide when to look things up. Describe your own content.
  description:
    "The company's content: products, policies and help articles. Look things up here before answering.",
})
