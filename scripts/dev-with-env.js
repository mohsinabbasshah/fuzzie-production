#!/usr/bin/env node
const { spawn } = require('child_process')
const path = require('path')

// Provide non-secret defaults for development when Clerk env vars are missing.
// These are safe non-production placeholders to avoid runtime crashes while developing.
if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    // eslint-disable-next-line no-console
    console.warn('[dev-with-env] NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY not set — using dev placeholder')
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY = 'pk_dev_placeholder'
}

if (!process.env.CLERK_SECRET_KEY && !process.env.CLERK_API_KEY) {
    // eslint-disable-next-line no-console
    console.warn('[dev-with-env] CLERK_SECRET_KEY not set — using dev placeholder')
    process.env.CLERK_SECRET_KEY = 'sk_dev_placeholder'
}

// Spawn `next dev --experimental-https` with forwarded stdio
const nextCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx'
const args = ['next', 'dev', '--experimental-https']

const child = spawn(nextCmd, args, {
    stdio: 'inherit',
    env: process.env,
    cwd: path.resolve(__dirname, '..'),
})

child.on('exit', (code) => process.exit(code))
