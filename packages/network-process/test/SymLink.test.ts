import { beforeEach, expect, jest, test } from '@jest/globals'
import * as ErrorCodes from '../src/parts/ErrorCodes/ErrorCodes.ts'

const mockSymlinkDir = jest.fn<(...args: readonly unknown[]) => unknown>(() => {
  throw new Error('not implemented')
})

beforeEach(() => {
  jest.resetAllMocks()
})

jest.unstable_mockModule('symlink-dir', () => {
  return {
    default: mockSymlinkDir,
  }
})

const SymLink = await import('../src/parts/SymLink/SymLink.ts')

class NodeError extends Error {
  code: unknown
  constructor(code) {
    super(code)
    this.code = code
  }
}

test('createSymLink - error', async () => {
  mockSymlinkDir.mockImplementation(() => {
    throw new TypeError('x is not a function')
  })
  await expect(SymLink.createSymLink('/test/from', '/test/to')).rejects.toThrow(
    new TypeError('x is not a function'),
  )
})

test('createSymLink - error - EEXIST', async () => {
  mockSymlinkDir.mockImplementation(async () => {
    throw new NodeError(ErrorCodes.EEXIST)
  })
  await expect(
    SymLink.createSymLink('/test/from', '/test/to'),
  ).rejects.toHaveProperty('code', ErrorCodes.EEXIST)
})

test('createSymLink', async () => {
  mockSymlinkDir.mockImplementation(() => {})
  await SymLink.createSymLink('/test/from', '/test/to')
  expect(mockSymlinkDir).toHaveBeenCalledTimes(1)
  expect(mockSymlinkDir).toHaveBeenCalledWith('/test/from', '/test/to')
})
