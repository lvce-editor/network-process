import { expect, jest, test, afterEach } from '@jest/globals'
import { RequestError } from 'got'

const mockMkdir = jest.fn<(...args: readonly unknown[]) => unknown>(() => {
  throw new Error('not implemented')
})

const mockCreateWriteStream = jest.fn<(...args: readonly unknown[]) => unknown>(
  () => {
    throw new Error('not implemented')
  },
)

const mockPipeline = jest.fn<(...args: readonly unknown[]) => unknown>(() => {
  throw new Error('not implemented')
})

afterEach(() => {
  jest.resetAllMocks()
})

jest.unstable_mockModule('node:fs/promises', () => ({
  mkdir: mockMkdir,
  rm: jest.fn(() => {
    throw new Error('not implemented')
  }),
}))
jest.unstable_mockModule('node:fs', () => ({
  createWriteStream: mockCreateWriteStream,
}))
jest.unstable_mockModule('node:stream/promises', () => ({
  pipeline: mockPipeline,
}))
jest.unstable_mockModule('got', () => ({
  default: {
    stream: jest.fn(),
  },
  RequestError: class extends Error {
    constructor(message) {
      super(message)
    }
  },
}))

const Download = await import('../src/parts/Download/Download.ts')

test('download - error - EISDIR', async () => {
  mockMkdir.mockImplementation((path) => {
    throw new Error(`EISDIR: illegal operation on a directory, open '${path}'`)
  })
  await expect(
    Download.download('https://example/file.txt', '/test/folder'),
  ).rejects.toThrow(
    new Error(
      `Failed to download "https://example/file.txt": EISDIR: illegal operation on a directory, open '/test'`,
    ),
  )
})

test('download - error - socket hang up', async () => {
  mockMkdir.mockImplementation((path) => {
    const cause = new Error('socket hang up')
    const request = {} as ConstructorParameters<typeof RequestError>[2]
    throw new RequestError(cause.message, cause, request)
  })
  await expect(
    Download.download('https://example/file.txt', '/test/folder'),
  ).rejects.toThrow(
    new Error(
      `Failed to download "https://example/file.txt": RequestError: socket hang up`,
    ),
  )
})

test('download', async () => {
  mockMkdir.mockImplementation(() => {})
  mockCreateWriteStream.mockImplementation(() => {})
  mockPipeline.mockImplementation(() => {})
  await Download.download('https://example/file.txt', '/test/folder')
  expect(mockMkdir).toHaveBeenCalled()
  expect(mockPipeline).toHaveBeenCalled()
})
