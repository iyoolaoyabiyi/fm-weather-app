#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { mkdir } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import http from 'node:http'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const run = (command, args, options = {}) =>
  new Promise((resolve, reject) => {
    const proc = spawn(command, args, { stdio: 'inherit', ...options })
    proc.on('exit', (code) => {
      if (code === 0) resolve()
      else reject(new Error(`${command} ${args.join(' ')} exited with code ${code ?? 'null'}`))
    })
  })

const waitForServer = async (url, retries = 60, interval = 500) => {
  for (let attempt = 0; attempt < retries; attempt += 1) {
    const ok = await new Promise((resolve) => {
      const req = http.get(url, (res) => {
        res.destroy()
        resolve(res.statusCode && res.statusCode < 500)
      })
      req.on('error', () => resolve(false))
    })
    if (ok) return
    await delay(interval)
  }
  throw new Error(`Timed out waiting for ${url}`)
}

await run('npm', ['run', 'build'])
await mkdir('lighthouse', { recursive: true })

const server = spawn('npx', ['http-server', 'dist', '--host', '127.0.0.1', '--port', '4173'], {
  stdio: 'inherit',
  shell: true,
})

let serverError = null
server.on('error', (error) => {
  serverError = error
})
server.on('exit', (code) => {
  if (code && code !== 0 && !serverError) {
    serverError = new Error(`http-server exited with code ${code}`)
  }
})

try {
  let skip = false
  try {
    await waitForServer('http://127.0.0.1:4173')
  } catch (error) {
    const reason = serverError ?? error
    console.warn('⚠️  Skipping Lighthouse: unable to start local preview server.', reason.message)
    process.exitCode = 0
    skip = true
  }

  if (!skip) {
    await run('npx', [
      'lighthouse',
      'http://127.0.0.1:4173',
      '--output=json',
      '--output=html',
      '--output-path=lighthouse/report',
      '--preset=desktop',
    ])

    const reportPath = join(dirname(fileURLToPath(import.meta.url)), '../lighthouse/report.html')
    const opener = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open'
    try {
      await run(opener, [reportPath], { shell: true })
    } catch (error) {
      console.warn('Unable to open Lighthouse report automatically:', error.message)
    }
  }
} finally {
  server.kill('SIGTERM')
}
