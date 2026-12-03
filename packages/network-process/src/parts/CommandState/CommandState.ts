type CommandFunction = (...args: readonly unknown[]) => Promise<unknown>

interface CommandState {
  commands: Record<string, CommandFunction>
}

export const state: CommandState = {
  commands: Object.create(null),
}

export const registerCommand = (key: string, fn: CommandFunction): void => {
  state.commands[key] = fn
}

export const registerCommands = (
  commandMap: Record<string, (...args: never[]) => Promise<unknown>>,
): void => {
  for (const [key, value] of Object.entries(commandMap)) {
    registerCommand(key, value as CommandFunction)
  }
}

export const getCommand = (key: string): CommandFunction | undefined => {
  return state.commands[key]
}
