import appJsonFile from "../../../app.json"
import type { Echo } from "app/store/config/EchoModel"

type AppConfig = {
  appName: string
  version: string
  expoReleaseNameBase: string
  expoDist: string
}

export const appJson = () => appJsonFile as AppConfig
export const echoLaunchJson = (): Echo => ({
  id: 0,
  name: "Dune",
  created_at: "2026-01-01T00:00:00.000Z",
  updated_at: "2026-01-01T00:00:00.000Z",
  features: [],
  messages: [],
  routes: [],
  killedVersions: { ios: {}, android: {}, web: {} },
})
