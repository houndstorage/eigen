import { Flex, useScreenDimensions } from "@artsy/palette-mobile"
import { MotiView } from "moti"
import React from "react"
import { Image } from "react-native"
import { Easing } from "react-native-reanimated"

export const AuthBackground: React.FC = () => {
  return (
    <Flex backgroundColor="transparent" height="100%">
      <AnimatedBackground />
    </Flex>
  )
}

const AnimatedBackground: React.FC = React.memo(() => {
  const { width: screenWidth, height: screenHeight } = useScreenDimensions()

  // size and position the image
  const IMAGE_SCALE = 1.2
  const IMAGE_OFFSET = (IMAGE_SCALE - 1) / 2

  // zoom into the image
  const ZOOM_SCALE = 1.2
  const ZOOM_X = -screenWidth * 0.1
  const ZOOM_Y = -screenHeight * 0.05
  const ZOOM_DURATION = 15000

  // pan across the image
  const PAN_X = screenWidth * 0.15
  const PAN_Y = -screenHeight * 0.1
  const PAN_DURATION = 30000

  /**
   * This component defines 3 animations that happen in the following sequence:
   *
   * 0 - 1s: viewport fades-in image
   * 0 - 15s: viewport zooms-into image and slightly pans to the right
   * 15s - 45s: viewport pans to the bottom-left of the image and slightly zooms-out (and loops)
   *
   */

  return (
    <MotiView
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ type: "timing", duration: 1000 }}
      style={{
        height: screenHeight,
        width: screenWidth,
        position: "absolute",
      }}
    >
      <MotiView
        from={{ scale: 1, translateX: 0, translateY: 0 }}
        animate={{ scale: ZOOM_SCALE, translateX: ZOOM_X, translateY: ZOOM_Y }}
        transition={{ type: "timing", duration: ZOOM_DURATION }}
      >
        <MotiView
          from={{ scale: ZOOM_SCALE, translateX: ZOOM_X, translateY: ZOOM_Y }}
          animate={{
            scale: 1,
            translateX: PAN_X,
            translateY: PAN_Y,
          }}
          transition={{
            type: "timing",
            delay: ZOOM_DURATION,
            duration: PAN_DURATION,
            loop: true,
            easing: Easing.inOut(Easing.ease),
          }}
        >
          <Image
            source={require("images/8f00fcf8-288b-4f66-ac12-0f2c2ad439ec.jpeg")}
            resizeMode="cover"
            style={{
              height: screenHeight * IMAGE_SCALE,
              width: screenWidth * IMAGE_SCALE,
              position: "absolute",
              left: -screenWidth * IMAGE_OFFSET,
              top: -screenHeight * IMAGE_OFFSET,
            }}
          />
        </MotiView>
      </MotiView>
    </MotiView>
  )
})
