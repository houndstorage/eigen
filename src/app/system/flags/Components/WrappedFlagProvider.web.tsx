import FlagProvider from "@unleash/proxy-client-react"

export const WrappedFlagProvider: React.FC<React.PropsWithChildren> = ({ children }) => (
  <FlagProvider
    startTransition={(fn) => fn()}
    config={{
      url: "https://example.invalid/api/client/features",
      clientKey: "web-disabled",
      appName: "Dune",
    }}
    startClient={false}
  >
    {children}
  </FlagProvider>
)
