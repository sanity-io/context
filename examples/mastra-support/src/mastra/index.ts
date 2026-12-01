import {Mastra} from '@mastra/core/mastra'
import {LibSQLStore} from '@mastra/libsql'
import {PinoLogger} from '@mastra/loggers'

import {supportAgent} from './agents/support-agent'

export const mastra = new Mastra({
  agents: {supportAgent},
  // Stores conversation memory in a local file. Point this at Turso or another libSQL database
  // when you deploy.
  storage: new LibSQLStore({id: 'mastra-storage', url: 'file:../mastra.db'}),
  logger: new PinoLogger({name: 'Mastra', level: 'info'}),
})
