/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */

const path = require("path")
const webModuleAliases = {
  "@d11/react-native-fast-image": path.resolve(__dirname, "src/app/system/web/FastImage.web.js"),
  "@invertase/react-native-apple-authentication": path.resolve(
    __dirname,
    "src/app/system/web/AppleAuthentication.web.js"
  ),
  "@stripe/stripe-react-native": path.resolve(__dirname, "src/app/system/web/Stripe.web.js"),
  "react-native-web-webview": path.resolve(__dirname, "src/app/system/web/WebView.web.js"),
  "react-native-webview": path.resolve(__dirname, "src/app/system/web/WebView.web.js"),
  "@rnmapbox/maps": path.resolve(__dirname, "src/app/system/web/Mapbox.web.js"),
  "@braze/react-native-sdk": path.resolve(__dirname, "src/app/system/web/Braze.web.js"),
  "@segment/analytics-react-native-plugin-braze": path.resolve(
    __dirname,
    "src/app/system/web/SegmentBraze.web.js"
  ),
  "react-native-blurhash": path.resolve(__dirname, "src/app/system/web/Blurhash.web.js"),
  "react-native-keys": path.resolve(__dirname, "src/app/system/web/Keys.web.js"),
  "react-native-launch-arguments": path.resolve(
    __dirname,
    "src/app/system/web/LaunchArguments.web.js"
  ),
  "react-native-share": path.resolve(__dirname, "src/app/system/web/Share.web.js"),
  "react-native-pager-view": path.resolve(__dirname, "src/app/system/web/PagerView.web.js"),
  "@preeternal/react-native-cookie-manager": path.resolve(
    __dirname,
    "src/app/system/web/CookieManager.web.js"
  ),
  "react-native-linear-gradient": path.resolve(
    __dirname,
    "src/app/system/web/LinearGradient.web.js"
  ),
}
const { mergeConfig } = require("@react-native/metro-config")
const { withRozeniteExpoAtlasPlugin } = require("@rozenite/expo-atlas-plugin")
const { withRozenite } = require("@rozenite/metro")
const { getSentryExpoConfig } = require("@sentry/react-native/metro")
const { FileStore } = require("metro-cache")

const config = {
  // metro cache locally
  cacheStores: [new FileStore({ root: "./.cache/metro" })],

  // this is to avoid OOM errors in CI.
  maxWorkers: process.env.CI == "true" ? 0 : 4,

  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: true, // this is so `import React from "react"` is not needed.
        inlineRequires: true,
      },
    }),
  },
  resolver: {
    resolverMainFields: ["react-native", "browser", "main"],
    extraNodeModules: {
      images: path.resolve(__dirname, "./images"), // Add this line for Metro to resolve 'images folder'
    },
  },
}

const mergedConfig = mergeConfig(getSentryExpoConfig(__dirname), config)

const resolveRequest = mergedConfig.resolver.resolveRequest
mergedConfig.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === "web" && webModuleAliases[moduleName]) {
    return { type: "sourceFile", filePath: webModuleAliases[moduleName] }
  }

  return resolveRequest
    ? resolveRequest(context, moduleName, platform)
    : context.resolveRequest(context, moduleName, platform)
}

module.exports = withRozenite(mergedConfig, {
  enhanceMetroConfig: (config) => withRozeniteExpoAtlasPlugin(config),
  enabled: process.env.WITH_ROZENITE === "true", // enable only in dev environment
})
