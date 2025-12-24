class OrbitingCircles extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._observer = null;
  }

  static get observedAttributes() {
    return ["radius", "duration", "delay", "reverse", "path", "icon-size", "speed"];
  }

  get radius() { return parseFloat(this.getAttribute("radius")!) || 160; }
  get duration() { return parseFloat(this.getAttribute("duration")!) || 20; }
  get delay() { return parseFloat(this.getAttribute("delay")!) || 0; }
  get reverse() { return this.hasAttribute("reverse"); }
  get showPath() { return !this.hasAttribute("path") || this.getAttribute("path") !== "false"; }
  get iconSize() { return parseFloat(this.getAttribute("icon-size")!) || 30; }
  get speed() { return parseFloat(this.getAttribute("speed")!) || 1; }

  connectedCallback() {
    this.render();
    this.updateChildren();

    // Observe light DOM children changes to update distribution
    this._observer = new MutationObserver(() => this.updateChildren());
    this._observer.observe(this, { childList: true });
  }

    disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
  }

  attributeChangedCallback() {
    this.render();
    this.updateChildren();
  }

  updateChildren() {
    if (!this.shadowRoot) return;
    const container = this.shadowRoot.querySelector(".orbit-container");
    if (!container) return;

    // Clear existing wrappers (except the SVG path)
    const existingWrappers = container.querySelectorAll(".orbit-wrapper");
    existingWrappers.forEach(el => el.remove());

    // Get legitimate element children
    const children = Array.from(this.children).filter(
        node => node.nodeType === Node.ELEMENT_NODE
    );
    const count = children.length;
    const calculatedDuration = this.duration / this.speed;

    children.forEach((child, index) => {
      // Assign a unique slot name to the light DOM child
      const slotName = `orbit-item-${index}`;
      child.setAttribute("slot", slotName);

      // Create the wrapper in Shadow DOM
      const wrapper = document.createElement("div");
      wrapper.classList.add("orbit-wrapper");

      // Calculate delay to distribute items evenly
      // The negative delay fast-forwards the animation to the correct starting position
      const distributionDelay = (calculatedDuration / count) * index;
      const totalDelay = (this.delay / this.speed) - distributionDelay;

      wrapper.style.setProperty("--delay", `${totalDelay}s`);
      wrapper.style.setProperty("--duration", `${calculatedDuration}s`);

      if (this.reverse) {
        wrapper.classList.add("reverse");
      }

      // 4. Create the slot inside the wrapper
      const slot = document.createElement("slot");
      slot.name = slotName;

      wrapper.appendChild(slot);
      container.appendChild(wrapper);
    });
  }

  render() {
    const r = this.radius;
    const size = r * 2 + 2; // +2 for stroke width

    if (!this.shadowRoot) return;
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          height: 100%;
          /* Default container size if not set by parent */
          min-height: ${size}px;
          --radius: ${r}px;
          --icon-size: ${this.iconSize}px;
        }

        .container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .path-svg {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          width: ${size}px;
          height: ${size}px;
        }

        .path-circle {
          stroke: var(--path-color, rgba(0, 0, 0, 0.1));
          stroke-width: 1px;
          fill: none;
        }
        
        /* Dark mode support via host context or CSS variable */
        @media (prefers-color-scheme: dark) {
          .path-circle {
            stroke: var(--path-color, rgba(128, 128, 128, 1));
          }
        }

        .orbit-container {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
        }

        .orbit-wrapper {
          position: absolute;
          top: 50%;
          left: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          width: var(--icon-size);
          height: var(--icon-size);
          /* Center the wrapper so rotation is accurate */
          margin-top: calc(var(--icon-size) / -2);
          margin-left: calc(var(--icon-size) / -2);
          
          animation: orbit var(--duration) linear infinite;
          animation-delay: var(--delay);
        }

        .orbit-wrapper.reverse {
          animation-direction: reverse;
        }

        @keyframes orbit {
          0% {
            transform: rotate(0deg) translateX(var(--radius)) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(var(--radius)) rotate(-360deg);
          }
        }
        
        /* When reverse, we need the child to rotate clockwise to stay upright 
           while the container rotates counter-clockwise.
           Actually, animation-direction: reverse handles the container path (360 -> 0).
           But the internal counter-rotation needs to match.
           
           Normal: Container 0->360, Child 0->-360.
           Reverse: Container 360->0.
           The child transform is embedded in the keyframe. 
           If animation runs reverse, it goes 100% -> 0%.
           100%: rot(360) trans(R) rot(-360).
           0%: rot(0) trans(R) rot(0).
           This mathematically works out to keep the item upright!
        */
      </style>

      <div class="container">
        ${this.showPath ? `
          <svg class="path-svg" viewBox="0 0 ${size} ${size}">
            <circle class="path-circle" cx="${size/2}" cy="${size/2}" r="${r}"></circle>
          </svg>
        ` : ''}
        
        <div class="orbit-container">
          </div>
      </div>
    `;
  }
}

customElements.define("orbiting-circles", OrbitingCircles);