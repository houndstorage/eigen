import { GoogleIcon } from "@artsy/icons/native"
import { Button, DEFAULT_ICON_SIZE, Flex, LinkText, Spacer, Text } from "@artsy/palette-mobile"
import { NavigationProp, useNavigation } from "@react-navigation/native"
import LoadingModal from "app/Components/Modals/LoadingModal"
import { GlobalStore } from "app/store/GlobalStore"
import { signInWithDuneGoogle } from "app/utils/auth/supabase"
import React, { useState } from "react"
import type { OnboardingNavigationStack } from "app/Scenes/Onboarding/Screens/Onboarding"

export const LoginWelcomeStep: React.FC = () => {
  const [isSigningIn, setIsSigningIn] = useState(false)
  const navigation = useNavigation<NavigationProp<OnboardingNavigationStack>>()
  const isLoading = GlobalStore.useAppState((state) => state.auth.sessionState.isLoading)

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true)
    GlobalStore.actions.auth.setSessionState({ isLoading: true })
    try {
      await signInWithDuneGoogle()
    } catch (error) {
      console.error("Dune Google sign-in failed", error)
    } finally {
      setIsSigningIn(false)
      GlobalStore.actions.auth.setSessionState({ isLoading: false })
    }
  }

  return (
    <Flex p={2}>
      <LoadingModal isVisible={isLoading} dark />
      <Text variant="sm-display" textAlign="center">
        Continue with Google
      </Text>
      <Spacer y={2} />
      <Button
        block
        width="100%"
        onPress={handleGoogleSignIn}
        loading={isSigningIn}
        accessibilityHint="Sign in with Google"
        accessibilityLabel="Continue with Google"
        icon={<GoogleIcon width={DEFAULT_ICON_SIZE} height={DEFAULT_ICON_SIZE} />}
      >
        Continue with Google
      </Button>
      <Spacer y={2} />
      <Text variant="xxs" color="mono60" textAlign="center">
        By continuing, you agree to Dune&apos;s{" "}
        <LinkText
          variant="xxs"
          onPress={() => navigation.navigate("OnboardingWebView", { url: "/terms" })}
        >
          Terms and Conditions
        </LinkText>{" "}
        and{" "}
        <LinkText
          variant="xxs"
          onPress={() => navigation.navigate("OnboardingWebView", { url: "/privacy" })}
        >
          Privacy Policy
        </LinkText>
        .
      </Text>
    </Flex>
  )
}
