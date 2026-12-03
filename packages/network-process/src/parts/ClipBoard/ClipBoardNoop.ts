import * as Desktop from '../Desktop/Desktop.ts'

export const readFiles = async (): Promise<{
  source: string
  type: string
  files: readonly string[]
}> => {
  return {
    files: [],
    source: 'notSupported',
    type: 'none',
  }
}

export const writeFiles = (type: string, files: readonly string[]): void => {
  const desktop = Desktop.getDesktop()
  console.info(`writing files to clipboard is not yet supported on ${desktop}`)
}
