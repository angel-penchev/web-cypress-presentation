/**
 * BentoGrid Component
 * A wrapper grid container.
 */
class BentoGrid extends HTMLElement {
  connectedCallback() {
    // Base grid classes
    const classes = [
      "grid", "w-full", "auto-rows-[22rem]", "grid-cols-3", "gap-4",
    ];

    // Append user-provided classes
    if (this.className) {
      this.classList.add(...this.className.split(" "));
    }
    this.classList.add(...classes);
  }
}

customElements.define('bento-grid', BentoGrid);
