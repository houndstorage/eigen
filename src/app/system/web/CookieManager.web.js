const CookieManager = {
  clearAll: async () => {
    if (typeof document !== "undefined") {
      document.cookie.split(";").forEach((cookie) => {
        document.cookie = `${cookie.split("=")[0].trim()}=;expires=${new Date(
          0
        ).toUTCString()};path=/`
      })
    }
  },
}

export default CookieManager
