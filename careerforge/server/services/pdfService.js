/**
 * CareerForge Pro — Puppeteer PDF Service
 * Week 3: Headless Chrome renders the React resume component to PDF
 */
const puppeteer = require('puppeteer');

/**
 * Generate a pixel-perfect PDF from an HTML string.
 * @param {string} html — Full HTML of the rendered resume (injected by server)
 * @param {Object} options — paperSize, margin
 * @returns {Buffer} PDF buffer
 */
async function generatePDF(html, options = {}) {
  const { paperSize = 'letter', margin = '0.5in' } = options;

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    // Inject fonts and wait for them
    await page.evaluateHandle('document.fonts.ready');

    const pdf = await page.pdf({
      format: paperSize === 'a4' ? 'A4' : 'Letter',
      printBackground: true,
      margin: { top: margin, bottom: margin, left: margin, right: margin },
    });

    return pdf;
  } finally {
    if (browser) await browser.close();
  }
}

module.exports = { generatePDF };
