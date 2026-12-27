export const appleAuth = {
  Operation: { LOGIN: 1 },
  Scope: { EMAIL: 0, FULL_NAME: 1 },
  Error: { CANCELED: "ERR_REQUEST_CANCELED" },
  performRequest: async () => {
    throw new Error("Apple authentication is not available on web")
  },
}

export const AppleButton = () => null
