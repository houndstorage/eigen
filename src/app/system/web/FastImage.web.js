import { Image } from "react-native"

export default Object.assign(Image, {
  resizeMode: {
    contain: "contain",
    cover: "cover",
    stretch: "stretch",
    center: "center",
  },
  priority: {
    low: "low",
    normal: "normal",
    high: "high",
  },
  cacheControl: {
    immutable: "immutable",
    web: "web",
    cacheOnly: "cacheOnly",
  },
  preload: () => {},
  clearMemoryCache: async () => {},
  clearDiskCache: async () => {},
})
