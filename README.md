# Merriam Webster Dictionary Parser

This application uses OpenAI's GPT-4 Vision API to analyze images of dictionary pages and extract word definitions into a structured JSON format.

## Prerequisites

- Node.js version 18 or higher
- An OpenAI API key
- Images of dictionary pages in JPG, PNG, or WEBP format

## Setup

1. Install the required dependencies:
   ```bash
   npm install
   ```

2. Obtain an OpenAI API key from [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

3. Create an `images` directory in the project root and place your dictionary page images in it, numbered in order (e.g., `page1.jpg`, `page2.jpg`, etc.)

4. Set your OpenAI API key as an environment variable:
   
   On Windows:
   ```cmd
   set OPENAI_API_KEY=your-api-key-here
   node index.js
   ```
   
   On macOS/Linux:
   ```bash
   export OPENAI_API_KEY=your-api-key-here
   node index.js
   ```

## Usage

Run the application:
```bash
npm start
```

The application will:
1. Read all images from the `./images` directory
2. Process them in alphabetical order
3. Send each image to the OpenAI Vision API
4. Extract words and definitions from each page
5. Store the results as a 2D array (each sub-array corresponds to a page)
6. Save everything to `dictionary-output.json`

## Output Format

The resulting JSON file will contain a 2D array in this format:
```json
[
  [
    {"word": "abacus", "definition": "Frame with beads used for calculating"},
    {"word": "abandon", "definition": "To give up completely"}
  ],
  [
    {"word": "cactus", "definition": "A succulent plant with spines"},
    {"word": "daisy", "definition": "A flower with white petals and yellow center"}
  ]
]
```

Each sub-array represents the words and definitions found on a single page of the dictionary.

## Notes

- Make sure your images are clear and well-lit for best OCR results
- The processing might take some time depending on the number of pages
- Costs apply when using the OpenAI API based on the number of requests made