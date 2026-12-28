import "react-native-url-polyfill/auto"
import * as SecureStore from "expo-secure-store"
import * as WebBrowser from "expo-web-browser"
import Constants from "expo-constants"
import { createClient, type Session } from "@supabase/supabase-js"
import { AppState, Platform } from "react-native"

const supabaseUrl =
  process.env.EXPO_PUBLIC_SUPABASE_URL ?? Constants.expoConfig?.extra?.supabaseUrl ?? ""
const supabaseAnonKey =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? Constants.expoConfig?.extra?.supabaseAnonKey ?? ""

const storage = {
  getItem: (key: string) =>
    Platform.OS === "web"
      ? Promise.resolve(typeof localStorage === "undefined" ? null : localStorage.getItem(key))
      : SecureStore.getItemAsync(key),
  setItem: (key: string, value: string) =>
    Platform.OS === "web"
      ? Promise.resolve(localStorage.setItem(key, value))
      : SecureStore.setItemAsync(key, value),
  removeItem: (key: string) =>
    Platform.OS === "web"
      ? Promise.resolve(localStorage.removeItem(key))
      : SecureStore.deleteItemAsync(key),
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage,
    autoRefreshToken: Platform.OS !== "web" || typeof window !== "undefined",
    persistSession: true,
    detectSessionInUrl: Platform.OS === "web",
  },
})

export const DUNE_AUTH_REDIRECT = "dune://auth/callback"

WebBrowser.maybeCompleteAuthSession()

export async function signInWithDuneGoogle() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Dune sign-in is not configured.")
  }

  if (Platform.OS === "web") {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    })
    if (error) throw error
    return
  }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: DUNE_AUTH_REDIRECT, skipBrowserRedirect: true },
  })
  if (error) throw error
  if (!data?.url) throw new Error("Google sign-in could not be started.")

  const result = await WebBrowser.openAuthSessionAsync(data.url, DUNE_AUTH_REDIRECT)
  if (result.type !== "success" || !result.url) return

  await completeDuneOAuth(result.url)
}

export async function completeDuneOAuth(callbackUrl: string): Promise<Session | null> {
  const url = new URL(callbackUrl)
  const params = new URLSearchParams(url.hash.slice(1))
  url.searchParams.forEach((value, key) => params.set(key, value))

  if (params.has("error")) {
    throw new Error(params.get("error_description") ?? "Google sign-in failed.")
  }

  const code = params.get("code")
  if (code) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)
    if (error) throw error
    return data.session
  }

  const accessToken = params.get("access_token")
  const refreshToken = params.get("refresh_token")
  if (accessToken && refreshToken) {
    const { data, error } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    })
    if (error) throw error
    return data.session
  }

  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  return data.session
}

if (Platform.OS !== "web") {
  AppState.addEventListener("change", (state) => {
    if (state === "active") supabase.auth.startAutoRefresh()
    else supabase.auth.stopAutoRefresh()
  })
}
