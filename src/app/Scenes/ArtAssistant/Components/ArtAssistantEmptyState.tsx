import { SparklesMessageIcon } from "@artsy/icons/native"
import { Flex, Text, Touchable } from "@artsy/palette-mobile"
import { useArtAssistantTracking } from "app/Scenes/ArtAssistant/hooks/useArtAssistantTracking"

const EMPTY_STATE_ICON_SIZE = 20

export const ART_ASSISTANT_SUGGESTIONS = [
  "Something similar to my taste, check out my saves for inspiration",
  "Large black and white paintings under $5K",
  "What's trending right now",
]

interface ArtAssistantEmptyStateProps {
  onSelectSuggestion: (suggestion: string) => void
}

export const ArtAssistantEmptyState: React.FC<ArtAssistantEmptyStateProps> = ({
  onSelectSuggestion,
}) => {
  const { trackSuggestionTapped } = useArtAssistantTracking()

  return (
    <Flex flex={1} pt={2}>
      <Flex flexDirection="row" alignItems="center" justifyContent="center">
        <SparklesMessageIcon
          fill="mono60"
          width={EMPTY_STATE_ICON_SIZE}
          height={EMPTY_STATE_ICON_SIZE}
        />
        <Text variant="sm" color="mono60" ml={0.5}>
          Dune AI
        </Text>
      </Flex>

      <Text variant="lg" textAlign="center" mt={2}>
        What can I help you with?
      </Text>

      <Text variant="sm" color="mono60" textAlign="center" mt={1} mb={2}>
        Ask Dune anything. Get help with your work, research, ideas, and everyday tasks.
      </Text>

      <Flex gap={1}>
        {ART_ASSISTANT_SUGGESTIONS.map((suggestion, index) => (
          <Touchable
            accessibilityRole="button"
            key={suggestion}
            onPress={() => {
              trackSuggestionTapped(suggestion, index)
              onSelectSuggestion(suggestion)
            }}
            underlayColor="mono5"
            style={{ borderRadius: 20, overflow: "hidden" }}
          >
            <Flex
              borderColor="mono15"
              borderRadius={20}
              borderWidth={1}
              justifyContent="center"
              minHeight={56}
              px={2}
              py={1}
            >
              <Text variant="sm">{suggestion}</Text>
            </Flex>
          </Touchable>
        ))}
      </Flex>
    </Flex>
  )
}
