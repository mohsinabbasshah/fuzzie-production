#!/usr/bin/env node
const fs = require('fs')
const path = require('path')
const readline = require('readline')

const envExamplePath = path.resolve(process.cwd(), '.env.example')
const envLocalPath = path.resolve(process.cwd(), '.env.local')

function parseEnv(content) {
    const lines = content.split(/\r?\n/)
    const entries = []
    for (const line of lines) {
        if (!line || line.trim().startsWith('#')) {
            entries.push({ raw: line })
            continue
        }
        const idx = line.indexOf('=')
        if (idx === -1) {
            entries.push({ raw: line })
            continue
        }
        const key = line.slice(0, idx)
        const value = line.slice(idx + 1)
        entries.push({ key, value, raw: line })
    }
    return entries
}

async function promptForValue(rl, prompt, defaultValue) {
    return new Promise((resolve) => {
        const display = defaultValue ? `${prompt} (${defaultValue}): ` : `${prompt}: `
        rl.question(display, (answer) => {
            if (!answer && typeof defaultValue !== 'undefined') return resolve(defaultValue)
            resolve(answer)
        })
    })
}

async function main() {
    if (!fs.existsSync(envExamplePath)) {
        console.error('.env.example not found in project root. Please create one or copy the template.')
        process.exit(1)
    }

    const content = fs.readFileSync(envExamplePath, 'utf8')
    const entries = parseEnv(content)

    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

    console.log('This script will help create a .env.local file from .env.example.')
    console.log('Leave a value blank to keep it empty. .env.local will not be committed automatically.')
    console.log('Press Ctrl+C to abort.')

    const results = []
    for (const entry of entries) {
        if (entry.raw && (!entry.key || entry.raw.trim().startsWith('#'))) {
            results.push(entry.raw)
            continue
        }
        const key = entry.key
        const defaultValue = entry.value || ''
        const val = await promptForValue(rl, `Value for ${key}`, defaultValue)
        results.push(`${key}=${val}`)
    }

    rl.close()

    fs.writeFileSync(envLocalPath, results.join('\n'), { encoding: 'utf8' })
    console.log('\nCreated .env.local in project root. Do not commit this file with secrets!')
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})
