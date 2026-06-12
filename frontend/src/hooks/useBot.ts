// src/hooks/useBot.ts
// Hook para leer y mutar el estado del bot (incluye sesión WhatsApp y configuración).

import { useCallback } from 'react'
import { useMockStore } from './useMockStore'
import { BOT_KEY, type BotState, type WhatsAppState, type BotConfig } from '@/mocks/bot'

const FALLBACK: BotState = {
  enabled: true,
  whatsapp: {
    status: 'disconnected',
    phoneNumber: null,
    profileName: null,
    connectedAt: null,
    sessionExpiresAt: null,
    qrCode: null,
  },
  config: {
    botName: 'Bot',
    avatar: null,
    tone: 'amigable',
    language: 'es',
    welcomeMessage: '',
    schedule: {
      enabled: false,
      timezone: 'America/Lima',
      hours: { start: '09:00', end: '18:00' },
      days: ['mon', 'tue', 'wed', 'thu', 'fri'],
      offHoursMessage: '',
    },
    ai: {
      model: 'gemini-2.5-flash',
      temperature: 0.4,
      systemPrompt: '',
    },
    escalation: {
      maxFailedAttempts: 3,
      escalationKeywords: [],
    },
  },
}

export function useBot() {
  const [bot, setBot] = useMockStore<BotState>(BOT_KEY, FALLBACK)

  const setEnabled = useCallback(
    (enabled: boolean) => setBot((prev) => ({ ...prev, enabled })),
    [setBot],
  )

  const toggleEnabled = useCallback(
    () => setBot((prev) => ({ ...prev, enabled: !prev.enabled })),
    [setBot],
  )

  const setWhatsApp = useCallback(
    (next: WhatsAppState | ((prev: WhatsAppState) => WhatsAppState)) =>
      setBot((prev) => ({
        ...prev,
        whatsapp: typeof next === 'function' ? next(prev.whatsapp) : next,
      })),
    [setBot],
  )

  const setConfig = useCallback(
    (next: BotConfig | ((prev: BotConfig) => BotConfig)) =>
      setBot((prev) => ({
        ...prev,
        config: typeof next === 'function' ? next(prev.config) : next,
      })),
    [setBot],
  )

  const generateQr = useCallback(() => {
    const qr = 'QR-' + Math.random().toString(36).slice(2, 10).toUpperCase()
    setBot((prev) => ({
      ...prev,
      whatsapp: { ...prev.whatsapp, status: 'awaiting_qr', qrCode: qr },
    }))
  }, [setBot])

  const simulateScan = useCallback(() => {
    setBot((prev) => ({
      ...prev,
      whatsapp: { ...prev.whatsapp, status: 'connecting', qrCode: null },
    }))
    window.setTimeout(() => {
      setBot((prev) => ({
        ...prev,
        whatsapp: {
          status: 'connected',
          phoneNumber: '+51 987 000 111',
          profileName: prev.config.botName || 'Bodegas Don Carlos',
          connectedAt: new Date().toISOString(),
          sessionExpiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(),
          qrCode: null,
        },
      }))
    }, 1500)
  }, [setBot])

  const disconnect = useCallback(() => {
    setBot((prev) => ({
      ...prev,
      whatsapp: {
        status: 'disconnected',
        phoneNumber: null,
        profileName: null,
        connectedAt: null,
        sessionExpiresAt: null,
        qrCode: null,
      },
    }))
  }, [setBot])

  return {
    bot,
    setEnabled,
    toggleEnabled,
    setWhatsApp,
    setConfig,
    generateQr,
    simulateScan,
    disconnect,
  }
}
