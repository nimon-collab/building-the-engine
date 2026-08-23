class BehindTheRaiseBody extends HTMLElement {
  static get observedAttributes() {
    return ['body', 'takeaway', 'nextteaser'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  buildParagraphs(text) {
    if (!text) return '';

    // Normalize whitespace first.
    const cleanText = text
      .replace(/\r/g, '')
      .replace(/\n+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) return '';

    // Split the prose into sentences.
    const sentences =
      cleanText.match(/[^.!?]+[.!?]+(?:["']+)?|[^.!?]+$/g) || [cleanText];

    let html = '';
    let paragraph = [];
    let characterCount = 0;

    const flushParagraph = () => {
      if (paragraph.length === 0) return;

      html += `<p class="btr-paragraph">${paragraph.join(' ')}</p>`;

      paragraph = [];
      characterCount = 0;
    };

    sentences.forEach((sentence) => {
      const cleanSentence = sentence.trim();

      if (!cleanSentence) return;

      paragraph.push(cleanSentence);
      characterCount += cleanSentence.length;

      // Aim for natural 3–4 sentence paragraphs.
      if (paragraph.length >= 4 || characterCount >= 420) {
        flushParagraph();
      }
    });

    flushParagraph();

    return html;
  }

  parseContent(text) {
    if (!text) return '';

    const lines = text.replace(/\r/g, '').split('\n');

    let html = '';
    let proseBuffer = [];

    const flushProse = () => {
      if (proseBuffer.length === 0) return;

      const proseText = proseBuffer.join(' ').trim();

      if (proseText) {
        html += this.buildParagraphs(proseText);
      }

      proseBuffer = [];
    };

    lines.forEach((rawLine) => {
      const line = rawLine.trim();

      // Blank CMS lines are ignored.
      if (!line) {
        return;
      }

      // Preserve section headings.
      if (line.startsWith('##')) {
        flushProse();

        const headerText = line.replace(/^##\s*/, '');

        html += `<h2 class="btr-header">${headerText}</h2>`;
        return;
      }

      // Preserve quotations.
      if (line.startsWith('>')) {
        flushProse();

        const quoteText = line.replace(/^>\s*/, '');

        html += `<blockquote class="btr-quote">${quoteText}</blockquote>`;
        return;
      }

      // Everything else becomes normal prose.
      proseBuffer.push(line);
    });

    flushProse();

    return html;
  }

  render() {
    const bodyText = this.getAttribute('body') || '';
    const takeawayText = this.getAttribute('takeaway') || '';
    const nextTeaserText = this.getAttribute('nextteaser') || '';

    const bodyHtml = this.parseContent(bodyText);
    const takeawayHtml = this.parseContent(takeawayText);

    this.innerHTML = `
      <style>
        .btr-container {
          font-family: 'Georgia', serif;
          color: #1a2b3c;
          line-height: 1.7;
        }

        .btr-header {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-weight: 700;
          font-size: 24px;
          color: #0b2545;
          margin: 32px 0 16px;
        }

        .btr-paragraph {
          font-size: 17px;
          line-height: 1.75;
          margin: 0 0 22px;
        }

        .btr-quote {
          border-left: 4px solid #c9a24b;
          margin: 28px 0;
          padding: 12px 20px;
          font-style: italic;
          font-size: 19px;
          line-height: 1.65;
          color: #333;
          background: #faf7ef;
        }

        .btr-takeaway {
          margin-top: 36px;
          padding: 22px 24px;
          background: #f0e6cf;
          border: 1px solid #c9a24b;
          border-radius: 4px;
        }

        .btr-takeaway-label {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-size: 13px;
          color: #a3781f;
          margin-bottom: 12px;
        }

        .btr-takeaway-body .btr-paragraph {
          font-size: 16px;
          line-height: 1.7;
          margin: 0 0 14px;
        }

        .btr-next {
          margin-top: 36px;
          padding-top: 20px;
          border-top: 1px solid #d8cdb8;
        }

        .btr-next-label {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-size: 12px;
          color: #a3781f;
          margin-bottom: 6px;
        }

        .btr-next-text {
          font-size: 15px;
          line-height: 1.6;
          color: #444;
        }

        .btr-footer {
          margin-top: 32px;
          padding-top: 20px;
          border-top: 1px solid #d8cdb8;
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-size: 14px;
          line-height: 1.6;
          color: #5a5348;
        }

        .btr-footer a {
          color: #a3781f;
          text-decoration: underline;
        }
      </style>

      <div class="btr-container">

        <div class="btr-body">
          ${bodyHtml}
        </div>

        ${
          takeawayText
            ? `
          <div class="btr-takeaway">
            <div class="btr-takeaway-label">
              Founder Takeaway
            </div>

            <div class="btr-takeaway-body">
              ${takeawayHtml}
            </div>
          </div>
        `
            : ''
        }

        <div class="btr-footer">
          <strong>Behind the Raise</strong> is an ongoing series exploring the questions,
          decisions, misconceptions, missed opportunities, and real-world thinking
          behind equity crowdfunding. Follow the series at
          <a
            href="https://www.ownh2o.com"
            target="_blank"
            rel="noopener"
          >ownH2O.com</a>.
        </div>

        ${
          nextTeaserText
            ? `
          <div class="btr-next">
            <div class="btr-next-label">
              Next
            </div>

            <div class="btr-next-text">
              ${nextTeaserText}
            </div>
          </div>
        `
            : ''
        }

      </div>
    `;
  }
}

customElements.define(
  'behind-the-raise-body',
  BehindTheRaiseBody
);

console.log('Behind the Raise custom element loaded');
