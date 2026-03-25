import { defineConfig, loadEnv } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const token = env.TELEGRAM_BOT_TOKEN
  const chatId = env.TELEGRAM_CHAT_ID

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
      {
        name: 'telegram-contact-dev-endpoint',
        configureServer(server) {
          server.middlewares.use('/api/contact', async (req, res) => {
            if (req.method !== 'POST') return

            if (!token || !chatId) {
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json')
              res.end(
                JSON.stringify({
                  ok: false,
                  error: 'Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in .env',
                }),
              )
              return
            }

            const chunks: Uint8Array[] = []
            for await (const chunk of req) chunks.push(chunk as Uint8Array)
            const raw = Buffer.concat(chunks).toString('utf8')
            const body = raw ? JSON.parse(raw) : {}

            const safeName = String(body?.name ?? '').trim()
            const safeEmail = String(body?.email ?? '').trim()
            const safeMessage = String(body?.message ?? '').trim()
            const source = String(body?.source ?? 'portfolio')
            const sentAt = String(body?.sentAt ?? '')

            if (!safeName || !safeEmail || !safeMessage) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: false, error: 'name, email and message are required.' }))
              return
            }

            const text = [
              '📩 Новая заявка с сайта',
              '',
              `👤 Имя: ${safeName}`,
              `✉️ Email: ${safeEmail}`,
              `🧩 Source: ${source}`,
              sentAt ? `⏱️ Sent at: ${sentAt}` : null,
              '',
              '💬 Сообщение:',
              safeMessage,
            ]
              .filter(Boolean)
              .join('\n')

            const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                chat_id: chatId,
                text,
                disable_web_page_preview: true,
              }),
            })

            const tgPayload: any = await tgRes.json()
            if (!tgRes.ok || !tgPayload?.ok) {
              res.statusCode = 502
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: false, error: 'Telegram API error.' }))
              return
            }

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true }))
          })
        },
      },
    ],
  }
})
