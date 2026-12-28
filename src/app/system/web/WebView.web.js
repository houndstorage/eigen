import React from "react"

export const WebView = React.forwardRef(({ source, style, ...props }, ref) => {
  const sourceProps = source?.html ? { srcDoc: source.html } : { src: source?.uri }

  return React.createElement("iframe", {
    ...sourceProps,
    ref,
    style,
    title: "Embedded content",
    ...props,
  })
})

export default WebView
