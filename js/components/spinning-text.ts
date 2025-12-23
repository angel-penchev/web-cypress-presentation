export class SpinningTextElement extends HTMLElement {
  private readonly root: ShadowRoot;
  private readonly container: HTMLDivElement;
  private readonly resizeObserver: ResizeObserver;

  static get observedAttributes() {
    return ['text', 'duration', 'reverse', 'radius'];
  }

  constructor() {
    super();
    this.root = this.attachShadow({ mode: 'open' });

    // Create the container structure
    const template = document.createElement('template');
    template.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          vertical-align: middle;
          box-sizing: border-box;
        }

        /* The rotating wrapper */
        .spinner {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          /* Animation Logic */
          animation-name: spin;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          /* CSS variables controlled by JS */
          animation-duration: var(--duration, 10s);
          animation-direction: var(--direction, normal);
          width: 0;
          height: 0;
        }

        /* Individual Characters */
        .char {
          position: absolute;
          top: 50%;
          left: 50%;
          display: inline-block;
          white-space: pre; /* Preserves spaces */
          
          /* Transform Logic matching the React component */
          transform-origin: center;
          transform: 
            translate(-50%, -50%) 
            rotate(calc(360deg / var(--total) * var(--index))) 
            translateY(calc(var(--radius, 5) * -1ch));
        }

        /* Screen reader only text */
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border-width: 0;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      </style>
      <div class="spinner" part="container"></div>
      <span class="sr-only"></span>
    `;

    this.root.appendChild(template.content.cloneNode(true));
    this.container = this.root.querySelector('.spinner') as HTMLDivElement;

    // Watch for text content changes (if user doesn't use 'text' attribute)
    this.resizeObserver = new ResizeObserver(() => {
      // Optional: logic if layout shifts are needed
    });
  }

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    this.resizeObserver.disconnect();
  }

  attributeChangedCallback(_: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  // Getters for convenience
  get text() { return this.getAttribute('text') || this.textContent?.trim() || ''; }
  get duration() { return this.getAttribute('duration') || '10'; }
  get reverse() { return this.hasAttribute('reverse'); }
  get radius() { return this.getAttribute('radius') || '5'; }

  render() {
    if (!this.container) return;

    //  Setup CSS Variables for container
    this.container.style.setProperty('--duration', `${this.duration}s`);
    this.container.style.setProperty('--direction', this.reverse ? 'reverse' : 'normal');
    this.container.style.setProperty('--radius', this.radius);

    // Process Text
    const cleanText = this.text.replaceAll(/\s+/g, ' ');
    const letters = cleanText.split('');
    letters.push(' '); // Add the trailing space logic from React source

    // Clear and Rebuild DOM
    this.container.innerHTML = '';

    letters.forEach((letter, index) => {

      const span = document.createElement('span');
      span.textContent = letter;
      span.style.userSelect = 'none';
      span.className = 'char';
      if (letter === '█') {
        span.style.cursor = 'pointer';
        span.onclick = function () {
          const brailleString = Array.from({ length: 256 }, (_, i) =>
              String.fromCodePoint(0x2800 + i)
          ).join('');

          span.textContent = brailleString.charAt(
              Math.floor(Math.random() * brailleString.length)
          );
          span.className = 'char unveiled';

          const unveiledChars = (span.getRootNode() as HTMLElement).querySelectorAll('.char.unveiled');
          if (unveiledChars.length >= 8) {
            console.log('lmao');
            globalThis.location.href = 'https://youtu.be/xvFZjo5PgG0';
          }

          span.onclick = null; // Remove onclick after first click
          span.style.cursor = 'default';
        }
      }
      span.setAttribute('aria-hidden', 'true');
      span.style.setProperty('--index', index.toString());
      span.style.setProperty('--total', letters.length.toString());
      this.container.appendChild(span);
    });

    // Update Screen Reader text
    const srSpan = this.root.querySelector('.sr-only');
    if (srSpan) srSpan.textContent = cleanText;
  }
}

// Register the custom element
if (!customElements.get('spinning-text')) {
  customElements.define('spinning-text', SpinningTextElement);
}