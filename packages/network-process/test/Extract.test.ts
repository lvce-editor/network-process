import { afterEach, expect, jest, test } from '@jest/globals'

const mockMkdir = jest.fn<(...args: readonly unknown[]) => unknown>(() => {
  throw new Error('not implemented')
})

const mockCreateReadStream = jest.fn<(...args: readonly unknown[]) => unknown>(
  () => {
    throw new Error('not implemented')
  },
)

const mockExtract = jest.fn<(...args: readonly unknown[]) => unknown>(() => {
  throw new Error('not implemented')
})

afterEach(() => {
  jest.resetAllMocks()
})

jest.unstable_mockModule('node:fs', () => ({
  createReadStream: mockCreateReadStream,
}))
jest.unstable_mockModule('node:fs/promises', () => ({
  mkdir: mockMkdir,
}))

jest.unstable_mockModule('tar-fs', () => ({
  default: {
    extract: mockExtract,
  },
}))

jest.unstable_mockModule('node:zlib', () => ({
  createBrotliDecompress: jest.fn(() => {
    throw new Error('not implemented')
  }),
  createGunzip: jest.fn(() => {
    throw new Error('not implemented')
  }),
}))
jest.unstable_mockModule('node:stream/promises', () => ({
  pipeline: jest.fn(() => {
    throw new Error('not implemented')
  }),
}))

const Extract = await import('../src/parts/Extract/Extract.ts')

test('extract - error - EISDIR', async () => {
  mockMkdir.mockImplementation(() => {})
  mockCreateReadStream.mockImplementation((path) => {
    throw new Error(`EISDIR: illegal operation on a directory, read`)
  })
  await expect(
    Extract.extractTarBr('/test/folder', '/test/folder'),
  ).rejects.toThrow(
    new Error(
      `Failed to extract /test/folder: EISDIR: illegal operation on a directory, read`,
    ),
  )
})

test('extract', async () => {
  mockMkdir.mockImplementation(() => {})
  mockCreateReadStream.mockImplementation((path) => {})
  mockExtract.mockImplementation(() => {})
  await Extract.extractTarBr('/test/file', '/test/folder')
  expect(mockMkdir).toHaveBeenCalledTimes(1)
  expect(mockMkdir).toHaveBeenCalledWith('/test/folder', {
    recursive: true,
  })
  expect(mockCreateReadStream).toHaveBeenCalledTimes(1)
  expect(mockCreateReadStream).toHaveBeenCalledWith('/test/file')
  expect(mockExtract).toHaveBeenCalledTimes(1)
  expect(mockExtract).toHaveBeenCalledWith('/test/folder')
})
