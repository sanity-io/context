import {Agent} from '@mastra/core/agent'
import {MCPClient} from '@mastra/mcp'
import {Memory} from '@mastra/memory'

const mcpUrl = process.env.SANITY_CONTEXT_MCP_URL
const token = process.env.SANITY_ORGANIZATION_TOKEN
if (!mcpUrl || !token) {
  throw new Error('Set SANITY_CONTEXT_MCP_URL and SANITY_ORGANIZATION_TOKEN in .env')
}
// The User-Agent tells Sanity which template the requests come from, so it can
// measure template usage. It carries no personal or content data.
const headers = {
  'Authorization': `Bearer ${token}`,
  'User-Agent': 'sanity-context-mastra-support/1.0.0',
}

// Connects to your Sanity Context MCP endpoint. The endpoint decides what the agent can see:
// one or more Knowledge Bases, or a Sanity dataset. The tools come from the endpoint, so the
// same code works with either.
const sanityMcp = new MCPClient({
  id: 'sanity-context',
  servers: {
    sanity: {url: new URL(mcpUrl), requestInit: {headers}},
  },
})

// The initial context is the endpoint's Knowledge Base outline (or dataset schema), plus the
// Instructions your team writes in the Context app. Putting it in the prompt saves the agent a
// lookup on every conversation.
const INITIAL_CONTEXT_TTL_MS = 5 * 60_000

async function fetchInitialContext() {
  const url = new URL(mcpUrl!)
  url.pathname = url.pathname.replace(/\/$/, '') + '/initial-context'
  try {
    const res = await fetch(url, {headers, signal: AbortSignal.timeout(10_000)})
    if (res.ok) return await res.text()
    console.warn(`initial-context returned ${res.status}; continuing without it`)
  } catch (err) {
    console.warn('Could not fetch initial context; continuing without it:', err)
  }
  return undefined
}

// Keep a successful fetch for 5 minutes, so changes in the Context app reach the agent without
// a restart. A failed fetch saves nothing, so the next run fetches again.
let cachedInitialContext: {fetchedAt: number; value: Promise<string | undefined>} | undefined
function getInitialContext() {
  if (
    !cachedInitialContext ||
    Date.now() - cachedInitialContext.fetchedAt > INITIAL_CONTEXT_TTL_MS
  ) {
    const value = fetchInitialContext()
    cachedInitialContext = {fetchedAt: Date.now(), value}
    value.then((text) => {
      if (text === undefined && cachedInitialContext?.value === value)
        cachedInitialContext = undefined
    })
  }
  return cachedInitialContext.value
}

// Mastra resolves instructions and tools separately. Read the cache once per run so they agree
// on whether the initial context is in the prompt.
const initialContextPerRun = new WeakMap<object, Promise<string | undefined>>()
function getRunInitialContext(requestContext: object) {
  let value = initialContextPerRun.get(requestContext)
  if (!value) initialContextPerRun.set(requestContext, (value = getInitialContext()))
  return value
}

export const supportAgent = new Agent({
  id: 'support-agent',
  name: 'Support Agent',
  description: "Answers customer questions from your company's content in Sanity Context.",
  instructions: async ({requestContext}) => {
    const context = await getRunInitialContext(requestContext)
    return [
      `You are a customer support agent on the company's website. You answer questions from the company's own content, using the Sanity Context tools.

- Look up the answer before you reply. Don't answer from memory.
- If the content doesn't cover the question, say so plainly, don't guess, and suggest contacting the support team.
- Keep answers short and specific.`,
      context ? `# Data reference\n\n${context}` : '',
    ].join('\n\n')
  },
  // Any model Mastra's model router supports works. Set that provider's key in .env.
  model: 'openai/gpt-5.6-luna',
  // Looking up an answer can take several steps
  defaultOptions: {maxSteps: 10},
  // Remembers earlier messages in the conversation, so customers can ask follow-up questions
  memory: new Memory(),
  tools: async ({requestContext}) => {
    const {tools, errors} = await sanityMcp.listToolsWithErrors()
    if (errors.sanity) {
      throw new Error(`Could not connect to Sanity Context: ${errors.sanity}`)
    }
    // The instructions already include the initial context
    if (await getRunInitialContext(requestContext)) delete tools['sanity_initial_context']
    return tools
  },
})
