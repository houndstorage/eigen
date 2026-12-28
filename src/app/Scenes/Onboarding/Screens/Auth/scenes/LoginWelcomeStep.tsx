import { GoogleIcon } from "@artsy/icons/native"
import { DEFAULT_ICON_SIZE, Flex, LinkText, Spacer, Text, Touchable } from "@artsy/palette-mobile"
import { NavigationProp, useNavigation } from "@react-navigation/native"
import { type Session } from "@supabase/supabase-js"
import { GlobalStore } from "app/store/GlobalStore"
import { signInWithDuneGoogle, supabase, takeDuneWebAuthRedirect } from "app/utils/auth/supabase"
import { ALWAYS_WHITE } from "app/utils/colors"
import React, { useCallback, useEffect, useRef, useState } from "react"
import { ActivityIndicator, Alert, Platform } from "react-native"
import type { OnboardingNavigationStack } from "app/Scenes/Onboarding/Screens/Onboarding"

export const LoginWelcomeStep: React.FC = () => {
  const [isSigningIn, setIsSigningIn] = useState(false)
  const navigation = useNavigation<NavigationProp<OnboardingNavigationStack>>()
  const isProcessingSession = useRef(false)
  const completedSessionUser = useRef<string | null>(null)
  const isMounted = useRef(true)

  const finishGoogleSignIn = useCallback(async (session: Session | null) => {
    if (
      !session ||
      isProcessingSession.current ||
      completedSessionUser.current === session.user.id
    ) {
      return
    }

    const providerToken = session.provider_token
    const email = session.user.email
    const userMetadata = session.user.user_metadata
    const name =
      typeof userMetadata.full_name === "string"
        ? userMetadata.full_name
        : typeof userMetadata.name === "string"
          ? userMetadata.name
          : ""

    const enterAppFromGoogle = async () => {
      if (!email) {
        Alert.alert(
          "Google sign-in could not be completed",
          "Your Google profile did not provide the information needed to finish signing in."
        )
        return false
      }

      await GlobalStore.actions.auth.signInFromDuneSession({
        id: session.user.id,
        email,
        accessToken: providerToken || session.access_token,
        expiresAt: session.expires_at ? new Date(session.expires_at * 1000).toISOString() : null,
      })
      return true
    }

    isProcessingSession.current = true
    setIsSigningIn(true)
    GlobalStore.actions.auth.setSessionState({ isLoading: true })
    try {
      if (providerToken && email && name) {
        try {
          await GlobalStore.actions.auth.authGoogle2({ accessToken: providerToken, email, name })
          completedSessionUser.current = session.user.id
          const { error } = await supabase.auth.signOut()
          if (error) {
            Alert.alert(
              "You’re signed in",
              "Dune could not clear the temporary Google sign-in session. Please sign out before switching accounts."
            )
          }
          return
        } catch (error) {
          // The website has no Artsy client keys, so Gravity cannot finish sign-in.
          // Open the app from the Google account instead of leaving the user on this screen.
          if (Platform.OS !== "web") throw error
        }
      }

      if (Platform.OS === "web") {
        const entered = await enterAppFromGoogle()
        if (entered) completedSessionUser.current = session.user.id
        return
      }

      Alert.alert(
        "Google sign-in could not be completed",
        "Your Google profile did not provide the information needed to finish signing in."
      )
    } catch (error) {
      Alert.alert(
        "Google sign-in failed",
        error instanceof Error ? error.message : "Please try again."
      )
    } finally {
      isProcessingSession.current = false
      if (isMounted.current) setIsSigningIn(false)
      GlobalStore.actions.auth.setSessionState({ isLoading: false })
    }
  }, [])

  useEffect(() => {
    let active = true
    isMounted.current = true
    const processSession = (session: Parameters<typeof finishGoogleSignIn>[0]) => {
      if (active) {
        setTimeout(() => {
          if (active) void finishGoogleSignIn(session)
        }, 0)
      }
    }

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      processSession(session)
    })
    void supabase.auth.getSession().then(({ data: sessionData, error }) => {
      if (!active) return
      if (error) {
        Alert.alert("Could not restore sign-in", error.message)
        return
      }
      processSession(sessionData.session)
    })
    void Promise.resolve(takeDuneWebAuthRedirect()).then((captured) => {
      if (!active || !captured) return
      if (captured.error) {
        Alert.alert("Google sign-in failed", captured.error.message)
        return
      }
      processSession(captured.session)
    })

    return () => {
      active = false
      isMounted.current = false
      data.subscription.unsubscribe()
    }
  }, [finishGoogleSignIn])

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true)
    try {
      await signInWithDuneGoogle()
    } catch (error) {
      Alert.alert(
        "Google sign-in failed",
        error instanceof Error ? error.message : "Please try again."
      )
    } finally {
      setIsSigningIn(false)
    }
  }

  return (
    <Flex p={2}>
      <Touchable
        accessibilityRole="button"
        accessibilityHint="Sign in with Google"
        accessibilityLabel="Continue with Google"
        disabled={isSigningIn}
        onPress={handleGoogleSignIn}
      >
        <Flex
          minHeight={54}
          px={3}
          borderRadius={999}
          backgroundColor="mono0"
          flexDirection="row"
          alignItems="center"
          justifyContent="center"
          gap={1}
        >
          {isSigningIn ? (
            <ActivityIndicator />
          ) : (
            <GoogleIcon width={DEFAULT_ICON_SIZE} height={DEFAULT_ICON_SIZE} />
          )}
          <Text variant="sm-display" color="mono100">
            Continue with Google
          </Text>
        </Flex>
      </Touchable>
      <Spacer y={1} />
      <Text variant="xxs" color={ALWAYS_WHITE} textAlign="center">
        By continuing, you agree to Dune's{" "}
        <LinkText
          variant="xxs"
          color={ALWAYS_WHITE}
          onPress={() => navigation.navigate("OnboardingWebView", { url: "/terms" })}
        >
          Terms and Conditions
        </LinkText>{" "}
        and{" "}
        <LinkText
          variant="xxs"
          color={ALWAYS_WHITE}
          onPress={() => navigation.navigate("OnboardingWebView", { url: "/privacy" })}
        >
          Privacy Policy
        </LinkText>
        .
      </Text>
    </Flex>
  )
}
