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
        .bte-footer {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #d8cdb8;
          font-family: 'Helvetica Neue', Arial, sans-serif;
          font-size: 14px;
          line-height: 1.6;
          color: #5a5348;
        }
        .bte-footer a {
          color: #a3781f;
          text-decoration: underline;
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

        <div class="bte-footer">
          Building an AI Growth Engine from Zero is being documented at <a href="https://www.ownh2o.com" target="_blank" rel="noopener">ownH2O.com</a>, where readers can follow the build, explore Caribbean Water Technologies and SHORES Premium Boxed Water, and understand the broader growth campaign behind the company. Follow the next chapter—and share the series with someone who may find the journey valuable.
        </div>

        ${nextTeaserText ? `
          <div class="bte-next">
            <div class="bte-next-label">Next</div>
            <div class="bte-next-text">${nextTeaserText}</div>
          </div>
        ` : ''}
      </div>
    `;
  }
}

customElements.define('building-the-engine-body', BuildingTheEngineBody);
