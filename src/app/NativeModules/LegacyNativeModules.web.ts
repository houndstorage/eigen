const nativeState = {
  authenticationToken: "",
  launchCount: 0,
  userAgent: typeof navigator === "undefined" ? "Dune/Web" : navigator.userAgent,
  userEmail: "",
  userID: "",
}

export const LegacyNativeModules = {
  ARTemporaryAPIModule: {
    fetchNotificationPermissions: (_callback: (error: unknown, result: number) => void) => {},
    markNotificationsRead: (callback: (error?: Error) => void) => callback(),
    setApplicationIconBadgeNumber: (_count: number) => {},
    getUserEmail: () => "",
  },
  ArtsyNativeModule: {
    updateAuthState: (_token: string, _expiresIn: string, _user: unknown) => {},
    clearUserData: async () => {},
    getPushToken: async () => null,
    getRecentPushPayloads: async () => [],
  },
  ARNotificationsManager: {
    getConstants: () => nativeState,
    postNotificationName: (_type: string, _data: object) => {},
    didFinishBootstrapping: () => {},
    reactStateUpdated: (_state: object) => {},
  },
  ARPHPhotoPickerModule: {
    requestPhotos: async () => [],
  },
  ARCocoaConstantsModule: {
    AREnabled: false,
    CurrentLocale: "en_US",
    UIApplicationOpenSettingsURLString: "",
    LocalTimeZone: "UTC",
  },
  ARTNativeScreenPresenterModule: {
    presentAugmentedRealityVIR: () => {},
    presentEmailComposerWithBody: () => {},
    presentEmailComposerWithSubject: () => {},
  },
  ARTDeeplinkTimeoutModule: {
    invalidateDeeplinkTimeout: () => {},
  },
}
