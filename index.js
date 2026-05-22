const fs = require("fs");
const { marked } = require("marked");
const puppeteer = require("puppeteer");

async function convertMarkdownToPDF() {
  try {
    // Read markdown file
    const markdown = fs.readFileSync("sample.md", "utf8");

    // Convert markdown -> HTML
    const htmlContent = marked(markdown);

    // HTML + CSS template
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Markdown PDF</title>

      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 40px;
          line-height: 1.7;
          color: #333;
        }

        h1 {
          color: #111;
          border-bottom: 2px solid #ddd;
          padding-bottom: 10px;
        }

        h2, h3 {
          color: #222;
        }

        p {
          margin: 10px 0;
        }

        code {
          background: #f4f4f4;
          padding: 2px 6px;
          border-radius: 4px;
        }

        pre {
          background: #272822;
          color: white;
          padding: 15px;
          border-radius: 8px;
          overflow-x: auto;
        }

        blockquote {
          border-left: 4px solid #999;
          padding-left: 15px;
          color: #555;
          margin-left: 0;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }

        table, th, td {
          border: 1px solid #ddd;
        }

        th {
          background: #f4f4f4;
        }

        th, td {
          padding: 10px;
          text-align: left;
        }

        ul, ol {
          margin-left: 20px;
        }

        hr {
          border: none;
          border-top: 1px solid #ddd;
          margin: 20px 0;
        }
      </style>
    </head>

    <body>
      ${htmlContent}
    </body>
    </html>
    `;

    // Launch Chromium
    const browser = await puppeteer.launch();

    // Open new page
    const page = await browser.newPage();

    // Set HTML content
    await page.setContent(html, {
      waitUntil: "networkidle0",
    });

    // Create PDF
    await page.pdf({
      path: "output.pdf",
      format: "A4",
      printBackground: true,
      margin: {
        top: "20px",
        bottom: "20px",
        left: "20px",
        right: "20px",
      },
    });

    await browser.close();

    console.log("PDF created successfully!");
  } catch (error) {
    console.error(error);
  }
}

convertMarkdownToPDF();