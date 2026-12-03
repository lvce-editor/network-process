import * as IpcChildModule from '../IpcChildModule/IpcChildModule.ts'

interface ListenOptions {
  readonly messagePort?: unknown
  readonly method: number
}

interface TransportModule {
  readonly listen: (params: Omit<ListenOptions, 'method'>) => unknown
  readonly signal?: (transport: unknown) => void
  readonly wrap: (transport: unknown) => EventTarget
}

export const listen = async ({
  method,
  ...params
}: ListenOptions): Promise<EventTarget> => {
  // The installed transport declarations omit the signal hook.
  const module = IpcChildModule.getModule(method) as unknown as TransportModule
  const rawIpc = await module.listen(params)
  if (module.signal) {
    module.signal(rawIpc)
  }
  const ipc = module.wrap(rawIpc)
  return ipc
}
