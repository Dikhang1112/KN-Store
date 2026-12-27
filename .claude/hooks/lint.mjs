// PostToolUse: run ESLint on the edited file. Exit 2 sends the errors back to Claude.
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../my-store')
const file = JSON.parse(readFileSync(0, 'utf8')).tool_input?.file_path
if (!file || !/\.tsx?$/.test(file)) process.exit(0)

const rel = path.relative(app, path.resolve(file))
const eslint = path.join(app, 'node_modules/eslint/bin/eslint.js')
if (rel.startsWith('..') || path.isAbsolute(rel) || !existsSync(eslint)) process.exit(0)

const run = spawnSync(process.execPath, [eslint, rel], { cwd: app, encoding: 'utf8' })
if (run.status !== 0) {
  console.error(run.stdout + run.stderr)
  process.exit(2)
}
