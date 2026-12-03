import { VError } from '../VError/VError.ts'

export const readFiles = async (): Promise<{
  source: string
  type: string
  files: string[]
}> => {
  const clipboardEx = await import('electron-clipboard-ex')
  const filePaths: string[] = clipboardEx.readFilePaths()
  console.log(filePaths)
  return {
    files: filePaths,
    source: 'electron-clipboard-ex',
    type: 'copy', // TODO can't be sure on this
  }
}

export const writeFiles = async (
  type: string,
  files: readonly string[],
): Promise<void> => {
  try {
    const clipboardEx = await import('electron-clipboard-ex')
    clipboardEx.writeFilePaths(files)
  } catch (error: unknown) {
    throw new VError(error, 'Failed to copy files to clipboard')
  }
}
