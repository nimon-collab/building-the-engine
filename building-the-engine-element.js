class BuildingTheEngineBody extends HTMLElement {
  static get observedAttributes() {
    return ['body', 'takeaway', 'nextteaser'];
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
    const nextTeaserText = this.getAttribute('nextteaser') || '';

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
          padding: 22px 24px;
          background: #f0e6cf;
          border: 1px solid #c9a24b;
          border-radius: 4px;
        }
        .bte-takeaway-label {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-size: 13px;
          color: #a3781f;
          margin-bottom: 10px;
        }
        .bte-takeaway-body p {
          font-size: 16px;
          margin: 0 0 12px;
        }
        .bte-next {
          margin-top: 36px;
          padding-top: 20px;
          border-top: 1px solid #d8cdb8;
        }
        .bte-next-label {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-size: 12px;
          color: #a3781f;
          margin-bottom: 6px;
        }
        .bte-next-text {
          font-size: 15px;
          color: #444;
        }
        .bte-cta {
          margin-top: 28px;
          padding: 20px 24px;
          background: #0b2545;
          border-radius: 4px;
          text-align: center;
        }
        .bte-cta-label {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-size: 12px;
          color: #c9a24b;
          margin-bottom: 8px;
        }
        .bte-cta-text {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-size: 15px;
          color: #f5f0e6;
          margin-bottom: 14px;
        }
        .bte-cta-button {
          display: inline-block;
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-weight: 700;
          font-size: 14px;
          color: #0b2545;
          background: #c9a24b;
          padding: 10px 22px;
          border-radius: 3px;
          text-decoration: none;
        }
      </style>
      <div class="bte-container">
        <div class="bte-body">${bodyHtml}</div>

        ${takeawayText ? `
          <div class="bte-takeaway">
            <div class="bte-takeaway-label">Founder Takeaway</div>
            <div class="bte-takeaway-body">${takeawayHtml}</div>
          </div>
        ` : ''}

        ${nextTeaserText ? `
          <div class="bte-next">
            <div class="bte-next-label">Next</div>
            <div class="bte-next-text">${nextTeaserText}</div>
          </div>
        ` : ''}

        <div class="bte-cta">
          <div class="bte-cta-label">Follow the Log</div>
          <div class="bte-cta-text">New entries most days, in real time.</div>
          <a class="bte-cta-button" href="https://www.ownh2o.com" target="_blank" rel="noopener">See the Full Story</a>
        </div>
      </div>
    `;
  }
}

customElements.define('building-the-engine-body', BuildingTheEngineBody);
