import config from '@repo/eslint-config'

// `docs/` holds generated TypeDoc output (`pnpm docs`).
export default [{ignores: ['docs/']}, ...config]
