declare module 'electron-clipboard-ex' {
  export function readFilePaths(): string[]
  export function writeFilePaths(files: readonly string[]): void
}
