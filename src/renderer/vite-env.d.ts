/// <reference types="vite/client" />

import type { LiquidMailApi } from '../shared/types/ipc'

declare global {
  interface Window {
    liquidMail: LiquidMailApi
  }
}
