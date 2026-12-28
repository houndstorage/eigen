import { registerScreen, StackNavigator } from "app/Navigation/AuthenticatedRoutes/StackNavigator"
import { sharedRoutes } from "app/Navigation/AuthenticatedRoutes/sharedRoutes"
import { modules } from "app/Navigation/utils/modules"
import { ArtAssistant } from "app/Scenes/ArtAssistant/ArtAssistant"
import { navigate } from "app/system/navigation/navigate"

export const InboxTab: React.FC = () => {
  return (
    <StackNavigator.Navigator screenOptions={{ headerShown: false }} initialRouteName="ArtAssistant">
      {registerScreen({
        name: "ArtAssistant",
        module: {
          ...modules["ArtAssistant"],
          Component: (props) => <ArtAssistant {...props} onClose={() => navigate("/")} />,
        },
      })}

      {sharedRoutes()}
    </StackNavigator.Navigator>
  )
}
