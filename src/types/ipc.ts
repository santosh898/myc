export interface IpcChannels {
  "say-hello": (name: string) => Promise<string>;
}

export type IpcChannelParams<T extends keyof IpcChannels> =
  IpcChannels[T] extends (...args: infer P) => any ? P : never;

export type IpcChannelReturn<T extends keyof IpcChannels> =
  IpcChannels[T] extends (...args: any[]) => infer R ? R : never;
