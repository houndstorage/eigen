import React from "react"
import { View } from "react-native"

const PagerView = React.forwardRef(({ children, ...props }, ref) =>
  React.createElement(View, { ...props, ref }, children)
)

export default PagerView
