/**
 * `@sanity/context/insights`
 *
 * Lower-level Insights APIs for custom workflows: list conversations that need
 * classification, classify them with your own AI SDK model, and read content gaps
 * found in earlier runs.
 *
 * @module insights
 */
export type {
  ClassificationResult,
  ClassifyConversationOptions,
  CoreMetrics,
  Sentiment,
} from './classifyConversation'
export {classifyConversation} from './classifyConversation'
export type {
  ClassifyConversationsOptions,
  ClassifyConversationsResult,
} from './classifyConversations'
export {classifyConversations} from './classifyConversations'
export type {
  ConversationSummary,
  GetConversationsToClassifyOptions,
} from './getConversationsToClassify'
export {getConversationsToClassify} from './getConversationsToClassify'
export type {GetPreviousContentGapsOptions} from './getPreviousContentGaps'
export {getPreviousContentGaps} from './getPreviousContentGaps'
export type {
  ContextInsightsOptions,
  ConversationMessage,
  ConversationSharing,
  Message,
  MessageRole,
  TokenUsage,
} from './types'
