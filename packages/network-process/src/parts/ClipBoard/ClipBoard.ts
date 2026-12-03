import * as Desktop from '../Desktop/Desktop.ts'
import * as DesktopType from '../DesktopType/DesktopType.ts'

interface ClipboardReadResult {
  readonly files: readonly string[]
  readonly source: string
  readonly type: string
}

interface ClipboardAdapter {
  readonly readFiles: () => Promise<ClipboardReadResult | undefined>
  readonly writeFiles: (
    type: string,
    files: readonly string[],
  ) => Promise<void> | void
}

const getClipboard = async (): Promise<ClipboardAdapter> => {
  const desktop = Desktop.getDesktop()
  switch (desktop) {
    case DesktopType.Gnome:
      return import('./ClipBoardGnome.ts')
    case DesktopType.Windows:
      return import('./ClipBoardWindows.ts')
    default:
      return import('./ClipBoardNoop.ts')
  }
}

export const readFiles = async (): Promise<ClipboardReadResult | undefined> => {
  const clipboard = await getClipboard()
  return clipboard.readFiles()
}

export const writeFiles = async (
  type: string,
  files: readonly string[],
): Promise<void> => {
  const clipboard = await getClipboard()
  await clipboard.writeFiles(type, files)
}
