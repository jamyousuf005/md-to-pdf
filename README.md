# markdowntopdf

A small Node.js utility for converting Markdown files to PDF (example project).

## Features

- Convert Markdown documents to PDF
- Example `sample.md` included for quick testing

## Prerequisites

- Node.js (v14+ recommended)
- npm (or yarn)

## Installation

Install dependencies (if any) listed in `package.json`:

```
npm install
```

## Dependencies

This project currently uses the following Node.js packages (listed in `package.json`):

- `marked` (^18.0.4): a fast Markdown parser that converts Markdown to HTML.
- `puppeteer` (^25.0.4): a headless Chromium library used to render HTML and generate PDFs.

You can install them explicitly with:

```
npm install marked@^18.0.4 puppeteer@^25.0.4 --save
```

Running `npm install` will install the versions specified in `package.json`.

## Usage

There are two common ways to run the project depending on how `index.js` is implemented:

- If a `start` script exists in `package.json`:

```
npm start
```

- Or run the main file directly:

```
node index.js
```

If `index.js` accepts input and output filenames, a common pattern is:

```
node index.js sample.md sample.pdf
```

Adjust the command above to match this project's actual CLI options. Update this README if the usage differs.

## Example

Try converting the included `sample.md`:

```
node index.js sample.md sample.pdf
```

## Contributing

Contributions are welcome. Open an issue or submit a pull request with changes.

## License

This project is available under the MIT License. See the `LICENSE` file for details.

## Contact

If you have questions, open an issue or contact the repository owner.
