import { Box, Flex, useTheme } from "@artsy/palette-mobile"
import { AuthContext } from "app/Scenes/Onboarding/Screens/Auth/AuthContext"
import { useOnboardingAuthTracking } from "app/Scenes/Onboarding/Screens/Auth/hooks/useOnboardingAuthTracking"
import { useScreenDimensions } from "app/utils/hooks"
import { useEnvironmentColor } from "app/utils/hooks/useEnvironmentColor"
import { MotiView } from "moti"
import { useEffect, useMemo } from "react"
import { Easing } from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"

const HEIGHT = {
  LoginWelcomeStep: 320,
  LoginEmailStep: 320,
  LoginPasswordStep: 320,
  ForgotPasswordStep: 320,
  LoginOTPStep: 280,
  OnboardingWebView: 300,
  SignUpPasswordStep: 300,
  SignUpNameStep: 500,
  collapsed: 300,
}

export const AuthModal: React.FC<React.PropsWithChildren> = ({ children }) => {
  const environmentColor = useEnvironmentColor()
  const { height: screenHeight } = useScreenDimensions()

  const { isModalExpanded, isMounted, currentScreen } = AuthContext.useStoreState((state) => state)
  const isWelcomeScreen = currentScreen?.name === "LoginWelcomeStep"

  const { color, space } = useTheme()
  const insets = useSafeAreaInsets()

  const tracking = useOnboardingAuthTracking()

  useEffect(() => {
    // Delay tracking so deeplink and push events are tracked first
    setTimeout(() => {
      tracking.authImpression()
      tracking.authModalScreenView()
      return
    }, 1000)
  }, [tracking])

  const height = useMemo(() => {
    if (isModalExpanded) {
      return HEIGHT[currentScreen?.name ?? "LoginWelcomeStep"]
    }

    if (isWelcomeScreen) return 150

    return HEIGHT.collapsed
  }, [currentScreen, isWelcomeScreen, isModalExpanded])

  const translateY = useMemo(() => {
    // Position the modal in the center of the screen, minus some padding
    if (isModalExpanded) {
      return insets.top + space(6)
    }

    return screenHeight - height - insets.bottom
  }, [isModalExpanded, height, screenHeight, insets.bottom, insets.top, space])

  return (
    <Box flex={1} height="100%">
      <MotiView
        from={{
          translateY: isModalExpanded ? 0 : screenHeight,
        }}
        animate={{
          translateY,
        }}
        transition={{
          type: "timing",
          duration: isModalExpanded ? 800 : 600,
          delay: isMounted ? 0 : 500,
          easing: Easing.out(Easing.exp),
        }}
        style={{
          width: "100%",
          backgroundColor: isWelcomeScreen ? "transparent" : color("mono0"),
          borderRadius: isWelcomeScreen ? 0 : space(1),
          overflow: isWelcomeScreen ? "visible" : "hidden",
          position: "relative",
          ...(!!environmentColor && { borderTopWidth: 2, borderTopColor: color(environmentColor) }),
        }}
      >
        <Flex justifyContent="center" p={1}>
          {children}
        </Flex>
      </MotiView>
    </Box>
  )
}
