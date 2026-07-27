class BuildingTheEngineBody extends HTMLElement {
  static get observedAttributes() {
    return ['body', 'takeaway'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  parseContent(text) {
    if (!text) return '';
    const lines = text.split('\n');
    let html = '';
    let inParagraph = false;

    const closeParagraph = () => {
      if (inParagraph) {
        html += '</p>';
        inParagraph = false;
      }
    };

    lines.forEach((rawLine) => {
      const line = rawLine.trim();

      if (line === '') {
        closeParagraph();
        return;
      }

      if (line.startsWith('##')) {
        closeParagraph();
        const headerText = line.replace(/^##\s*/, '');
        html += `<h2 class="bte-header">${headerText}</h2>`;
        return;
      }

      if (line.startsWith('>')) {
        closeParagraph();
        const quoteText = line.replace(/^>\s*/, '');
        html += `<blockquote class="bte-quote">${quoteText}</blockquote>`;
        return;
      }

      if (!inParagraph) {
        html += '<p class="bte-paragraph">';
        inParagraph = true;
      } else {
        html += ' ';
      }
      html += line;
    });

    closeParagraph();
    return html;
  }

  render() {
    const bodyText = this.getAttribute('body') || '';
    const takeawayText = this.getAttribute('takeaway') || '';

    const bodyHtml = this.parseContent(bodyText);
    const takeawayHtml = this.parseContent(takeawayText);

    this.innerHTML = `
      <style>
        .bte-container {
          font-family: 'Georgia', serif;
          color: #1a2b3c;
          line-height: 1.7;
        }
        .bte-header {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-weight: 700;
          font-size: 24px;
          color: #0b2545;
          margin: 28px 0 14px;
        }
        .bte-paragraph {
          font-size: 17px;
          margin: 0 0 16px;
        }
        .bte-quote {
          border-left: 4px solid #c9a24b;
          margin: 24px 0;
          padding: 10px 20px;
          font-style: italic;
          font-size: 19px;
          color: #333;
          background: #faf7ef;
        }
        .bte-takeaway {
          margin-top: 32px;
          padding-top: 20px;
          border-top: 2px solid #c9a24b;
        }
        .bte-takeaway-label {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-size: 13px;
          color: #c9a24b;
          margin-bottom: 8px;
        }
      </style>
      <div class="bte-container">
        <div class="bte-body">${bodyHtml}</div>
        ${takeawayText ? `
          <div class="bte-takeaway">
            <div class="bte-takeaway-label">Takeaway</div>
            <div class="bte-takeaway-body">${takeawayHtml}</div>
          </div>
        ` : ''}
      </div>
    `;
  }
}

customElements.define('building-the-engine-body', BuildingTheEngineBody);
