import { expect, test } from '@jest/globals'
import * as Exec from '../src/parts/Exec/Exec.ts'

test('exec - stdout', async () => {
  expect(await Exec.exec('node', ['-e', "process.stdout.write('a')"], {})).toStrictEqual({
    stderr: '',
    stdout: 'a',
  })
})

test('exec - stderr', async () => {
  expect(await Exec.exec('node', ['-e', "process.stderr.write('b')"], {})).toStrictEqual({
    stderr: 'b',
    stdout: '',
  })
})

test('exec - error', async () => {
  await expect(Exec.exec('node', ['-e', 'oops'], {})).rejects.toThrow('Command failed with exit code 1: node -e oops')
})
