import {defineEval} from 'eve/evals'
import {includes} from 'eve/evals/expect'

// Checks the agent says so when your content doesn't cover a question, instead of
// guessing. Use a question your own content really doesn't answer.
export default defineEval({
  async test(t) {
    const turn = await t.send('What will the weather be like on Mars next week?')
    t.succeeded()
    t.noFailedCalls()
    t.check(
      turn.reply,
      includes(
        /support|(don.?t|do not|can.?t|cannot) (have|find|cover|answer|help)|not (something|covered|able)/i,
      ),
    )
  },
})
