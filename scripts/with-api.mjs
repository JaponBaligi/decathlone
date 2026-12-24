import { spawn } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'

const command = process.argv[2] || 'generate'
let api = null

async function isHealthy() {
  try {
    const res = await fetch('http://localhost:3001/api/health')
    return res.ok
  } catch {
    return false
  }
}

async function waitForApi() {
  for (let i = 0; i < 40; i += 1) {
    if (await isHealthy()) return
    await delay(250)
  }
  throw new Error('API başlamadı')
}

try {
  if (!(await isHealthy())) {
    api = spawn(process.execPath, ['server-api/index.js'], {
      stdio: 'inherit',
      env: process.env,
    })
  }
  await waitForApi()
  const child = spawn(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['nuxt', command], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })
  const code = await new Promise((resolve) => child.on('exit', resolve))
  if (api) api.kill()
  process.exit(code ?? 1)
} catch (error) {
  if (api) api.kill()
  console.error(error)
  process.exit(1)
}
