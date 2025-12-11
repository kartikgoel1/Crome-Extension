# My Chrome Extension

This is a Chrome extension project that enhances your browsing experience by providing useful features directly in your browser.

## Features

- Background script for managing events and long-running tasks.
- Content script for interacting with web pages.
- Popup interface for quick access to extension features.
- Options page for configuring extension settings.

## Project Structure

```
my-chrome-extension
├── src
│   ├── manifest.json
│   ├── background
│   │   └── background.ts
│   ├── content
│   │   └── contentScript.ts
│   ├── popup
│   │   ├── popup.html
│   │   └── popup.ts
│   ├── options
│   │   ├── options.html
│   │   └── options.ts
│   └── styles
│       └── popup.css
├── package.json
├── tsconfig.json
├── webpack.config.js
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd my-chrome-extension
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Load the extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `my-chrome-extension/src` directory.
2. Click on the extension icon to open the popup and access its features.

## Contributing

Feel free to submit issues or pull requests for any improvements or bug fixes.

## License

This project is licensed under the MIT License.