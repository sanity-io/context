import {defineAgent} from 'eve'

export default defineAgent({
  // Routed through the Vercel AI Gateway. Any gateway model works; change it here
  // or with `eve set model <provider/model>`.
  model: 'anthropic/claude-sonnet-5.5',
  // Answer only from your Sanity content: no shell, file or web tools.
  defaultTools: false,
})
