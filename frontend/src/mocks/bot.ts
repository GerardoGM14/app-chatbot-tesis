// src/mocks/bot.ts — Tipos y key para el estado del bot

export const BOT_KEY = 'admin.bot'

export type WhatsAppStatus = 'disconnected' | 'awaiting_qr' | 'connecting' | 'connected'

export type WhatsAppState = {
  status: WhatsAppStatus
  phoneNumber: string | null
  profileName: string | null
  connectedAt: string | null // ISO date
  sessionExpiresAt: string | null // ISO date
  qrCode: string | null
}

export type BotTone = 'formal' | 'casual' | 'amigable'

export type BotConfig = {
  botName: string
  avatar: string | null
  tone: BotTone
  language: string
  welcomeMessage: string
  schedule: {
    enabled: boolean
    timezone: string
    hours: { start: string; end: string }
    days: ('mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun')[]
    offHoursMessage: string
  }
  ai: {
    model: 'gemini-2.5-flash' | 'gemini-2.5-pro'
    temperature: number
    systemPrompt: string
  }
  escalation: {
    maxFailedAttempts: number
    escalationKeywords: string[]
  }
}

export type BotState = {
  enabled: boolean
  whatsapp: WhatsAppState
  config: BotConfig
}
