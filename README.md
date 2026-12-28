# Dune

Dune is a cross-platform mobile and web application built with React Native and Expo.

## Development

- Node.js 24.x
- Yarn 4.18.1
- Install dependencies with `yarn install:all`
- Start the application with `yarn start`
- Run the web target with the Expo web workflow configured by the project.

## AI assistant

Dune AI is available from the AI tab and the `/art-assistant` route. The interface reuses the existing assistant conversation, image attachment, suggested prompt, and voice-input components.

Provider credentials must remain on a trusted server. Never put Qwen API keys in `EXPO_PUBLIC_*` variables or commit populated `.env` files.

## License

MIT License. See [LICENSE](LICENSE).
