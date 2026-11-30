import {defineEval} from 'eve/evals'

// Checks the agent reaches Sanity Context and answers without a failed tool call.
// Add your own cases next to this one: real customer questions with the answer
// you expect, checked with t.check(turn.reply, includes(...)).
export default defineEval({
  async test(t) {
    await t.send('Look up one thing in our content and tell me what you found.')
    t.succeeded()
    t.noFailedCalls()
  },
})
