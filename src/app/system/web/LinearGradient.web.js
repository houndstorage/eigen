import React from "react"
import { View } from "react-native"

const LinearGradient = ({ colors, locations, start, end, style, ...props }) => {
  const x = (end?.x ?? 0) - (start?.x ?? 0)
  const y = (end?.y ?? 1) - (start?.y ?? 0)
  const angle = (Math.atan2(x, -y) * 180) / Math.PI
  const stops = colors
    .map((color, index) =>
      locations?.[index] == null ? color : `${color} ${Math.round(locations[index] * 100)}%`
    )
    .join(", ")

  return React.createElement(View, {
    ...props,
    style: [style, { backgroundImage: `linear-gradient(${angle}deg, ${stops})` }],
  })
}

export default LinearGradient
