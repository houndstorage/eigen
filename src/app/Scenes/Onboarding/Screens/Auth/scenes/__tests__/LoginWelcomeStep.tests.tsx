import { fireEvent, screen } from "@testing-library/react-native"
import { AuthContext } from "app/Scenes/Onboarding/Screens/Auth/AuthContext"
import { LoginWelcomeStep } from "app/Scenes/Onboarding/Screens/Auth/scenes/LoginWelcomeStep"
import { signInWithDuneGoogle } from "app/utils/auth/supabase"
import { renderWithWrappers } from "app/utils/tests/renderWithWrappers"

jest.mock("app/utils/auth/supabase", () => ({
  signInWithDuneGoogle: jest.fn(),
  takeDuneWebAuthRedirect: jest.fn().mockResolvedValue(null),
  supabase: {
    auth: {
      onAuthStateChange: jest.fn(() => ({
        data: { subscription: { unsubscribe: jest.fn() } },
      })),
      getSession: jest.fn().mockResolvedValue({ data: { session: null }, error: null }),
      signOut: jest.fn().mockResolvedValue({ error: null }),
    },
  },
}))
jest.mock("app/store/GlobalStore", () => ({
  GlobalStore: {
    actions: {
      auth: {
        setSessionState: jest.fn(),
        authGoogle2: jest.fn().mockResolvedValue({ success: true }),
        signInFromDuneSession: jest.fn(),
      },
    },
  },
}))

describe("LoginWelcomeStep", () => {
  it("offers only Google sign-in", async () => {
    await renderWithWrappers(
      <AuthContext.Provider>
        <LoginWelcomeStep />
      </AuthContext.Provider>
    )

    expect(screen.getAllByHintText("Sign in with Google")).toHaveLength(1)
    expect(screen.queryByText("Apple")).not.toBeOnTheScreen()
    expect(screen.queryByText("Facebook")).not.toBeOnTheScreen()
  })

  it("starts Supabase Google OAuth", async () => {
    await renderWithWrappers(
      <AuthContext.Provider>
        <LoginWelcomeStep />
      </AuthContext.Provider>
    )

    await fireEvent.press(screen.getByHintText("Sign in with Google"))
    expect(signInWithDuneGoogle).toHaveBeenCalledTimes(1)
  })
})
