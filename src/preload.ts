import { contextBridge, ipcRenderer } from "electron";
import type { IpcChannels } from "@src/types/ipc";

// Type-safe IPC API
const electronAPI = {
  invoke: <T extends keyof IpcChannels>(
    channel: T,
    ...args: Parameters<IpcChannels[T]>
  ) => {
    return ipcRenderer.invoke(channel, ...args) as ReturnType<IpcChannels[T]>;
  },
};

contextBridge.exposeInMainWorld("electronAPI", electronAPI);

declare global {
  interface Window {
    electronAPI: typeof electronAPI;
  }
}
