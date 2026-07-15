# rn-invoice-payment

## Overview

A small Expo React Native app that demonstrates invoice capture, OCR-based data extraction, and a simple invoice payment flow (enter/auto-fill invoice → choose payment option → confirm → mocked backend response).

- Primary user flow: Enter or automatically populate invoice data (receiver, amount, due date) by picking an image or scanning a document → choose payment option → confirm payment → view success screen.
- Notable functionality:
  - Image picker + Document Scanner integration for invoice capture.
  - On-device OCR using ML Kit to extract receiver, total amount and due date from recognized blocks.
  - Minimal API client with a local mock (axios-mock-adapter) used in development.
  - Lightweight client state with Zustand and server interactions via TanStack Query.

Given the limited time available, implementation effort was intentionally focused on the invoice processing pipeline (capture → OCR → parsing → payment) rather than extensive UI polish.

## Architecture

```text
src/
├── app/                    # Expo Router screens and route entry points
├── features/
│   └── invoice-payment/   # Invoice payment domain module
│       ├── api/           # Feature API calls
│       ├── components/    # Feature UI components
│       ├── hooks/         # Feature hooks
│       ├── screens/       # Feature screens
│       ├── services/      # OCR/payment helpers
│       ├── store/         # Zustand state
│       └── types/         # Feature-specific types
├── api/                   # Shared API client, endpoints, and types
├── shared/                # Reusable components, hooks, services, utils, and constants
├── mocks/                 # Axios mock handlers and mock data
```

- **Routing**: Expo Router with file-based navigation.
- **State**: Zustand for lightweight client state and TanStack Query for server interactions.
- **OCR**: ML Kit text recognition combined with rule-based parsing to extract invoice data.
- **Networking**: Shared Axios client with development mocks.

### Data Flow

Image → OCR → invoice parsing → form state → payment request → mocked backend → success screen.

## Setup

**Prerequisites:** Node.js, iOS Simulator or Android Emulator

```bash
npm install
```

Create a `.env` file with:

```env
EXPO_PUBLIC_API_URL=<your-api-url>
```

Run the project:

```bash
npm start          # Expo dev server
npm run prebuild   # Generate native projects (CNG)
npm run ios        # Run on iOS
npm run android    # Run on Android
npm run lint       # ESLint
```

### Notes

- OCR and document scanning rely on native modules and therefore require an Expo development build.
- The current OCR implementation uses `@infinitered/react-native-mlkit-text-recognition`. During development, this dependency prevented the application from running on the iOS Simulator, so OCR functionality was implemented and validated on the Android Emulator.
- The Android Emulator must have access to the Google Play Store in order to use document scanning.
- The image picker can be used as an alternative when testing OCR with static invoice images.

## Development Process

### Tools Used

- Development tools: Expo (SDK 57), Android Emulator, iOS Simulator, ESLint, Prettier, TypeScript.
- AI tools: ChatGPT, Cursor, and GitHub Copilot were used for implementation scaffolding, documentation assistance, and exploring architectural alternatives. All generated code was reviewed and adjusted manually.
- Important libraries/frameworks:
  - Expo, expo-image-picker, expo-router
  - @infinitered/react-native-mlkit-text-recognition (ML Kit wrapper)
  - react-native-document-scanner-plugin (document capture)
  - @tanstack/react-query (server interactions)
  - axios + axios-mock-adapter (API + dev mocks)
  - zustand (client state)

### Skills Demonstrated

- Mobile feature scoping and tradeoff analysis.
- Native plugin selection and Expo-managed workflow handling.
- Designing OCR parsing heuristics and spatial block matching.
- Building a simple, testable API client with dev mocks.
- Feature-folder architecture and TypeScript-based hooks/components.

## Architectural & Implementation Decisions

### Use Expo managed flow + prebuild when needed

Expo provides a productive developer experience and reduces native maintenance overhead for timeboxed work. Tradeoff: native modules require prebuild/dev-build when introduced.

### Use react-native-document-scanner-plugin and ML Kit for OCR

`react-native-document-scanner-plugin` provides automatic document detection, cropping, and perspective correction, while ML Kit enables fast offline OCR. This combination provided a practical solution for the challenge. For a production system, however, I would likely evaluate cloud document intelligence services to improve extraction accuracy across a wider range of invoice layouts.

### Parse OCR blocks with rule-based heuristics

Deterministic and fast to implement for common invoice formats (label detection, same-row heuristics, numeric normalization). Tradeoff: less robust than cloud document intelligence or LLM-based extraction.

### Use integers (minor units) for amounts

Avoids rounding errors when exchanging currency values; UI formats the integer cents for display. Tradeoff: requires consistent backend contract.

### Mock backend with axios-mock-adapter

msw has limited RN/Expo support; axios-mock-adapter is simple to integrate for rapid dev testing. Tradeoff: less realistic than a separate mock server.

### Zustand for handling client state

Chosen for its lightweight API and minimal setup, allowing client-side state to be implemented quickly without the boilerplate required by Redux Toolkit. Given the limited amount of shared client state in this challenge, Zustand was sufficient while keeping the implementation simple. For a larger production application, I would likely choose Redux Toolkit together with RTK Query to provide stronger conventions, better tooling, and a more scalable architecture.

## Implementation Strategy

Development prioritized delivering the core user goal—successfully paying an invoice—as early as possible. The application evolved through small, functional increments: first validating the payment flow with hardcoded data, then supporting manual invoice entry, followed by image upload and OCR extraction, and finally integrating in-app document scanning. This minimized risk while continuously increasing user value.

## Testing Approach

- Manual exploratory testing was performed on Android Emulator (scanner) and iOS Simulator (where supported), with image picker used for OCR validation.
- Chosen for speed and focus on the core UX and parsing correctness within the timeboxed challenge.

## AI Assistance

- How AI was used: scaffolded small UI components and suggested parsing strategies. Generated snippets were reviewed and adapted by the developer.
  - Accepted directly: simple UI scaffolding snippets after manual review.
  - Thoroughly reviewed: OCR parsing, native hooks, and API wiring.
- Representative prompts:
  - "Create a React Native RadioGroup component with TypeScript that supports label/value options and exposes onValueChange."
  - "Generate a CurrencyField component that accepts an integer-cent value and returns updated minor-unit integer on change."
  - "Suggest heuristics to extract invoice total and due date from OCR block rectangles and line text."

## Future Improvements

- Integrate cloud document intelligence (Google Document AI, Azure AI Document Intelligence, or Amazon Textract) or LLM-based extraction to improve invoice parsing accuracy, while retaining an on-device fallback to reduce cloud costs and maintain functionality offline.
- Perform live OCR during scanning so invoice fields are populated automatically as soon as sufficient information is detected.
- Replace axios-mock-adapter with MSW or a dedicated mock server for more realistic API behavior and improved integration testing.
- Add localization using expo-localization together with an external translation management platform.
- Build automated testing with unit tests for invoice parsing and end-to-end tests using Maestro. If authentication eventually requires app switching (e.g. BankID/MitID), Appium would likely be needed for those scenarios.
- Refine the Expo Router structure by grouping the payment flow into nested routes that better reflect the feature hierarchy.
- Add runtime validation for both user input and API responses (e.g. with Zod) to improve robustness against invalid data.
- Improve invoice parsing with confidence scoring and additional fallback heuristics to better support diverse invoice layouts.
