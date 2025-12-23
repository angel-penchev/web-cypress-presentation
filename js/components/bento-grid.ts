/**
 * BentoGrid Component
 * A wrapper grid container.
 */
class BentoGrid extends HTMLElement {
  connectedCallback() {
    // Base grid classes
    const classes = [
      "grid", "w-full", "auto-rows-[28rem]", "grid-cols-1", "md:grid-cols-3", "lg:grid-cols-4", "gap-4",
    ];

    // Append user-provided classes
    if (this.className) {
      this.classList.add(...this.className.split(" "));
    }
    this.classList.add(...classes);
  }
}

customElements.define('bento-grid', BentoGrid);
