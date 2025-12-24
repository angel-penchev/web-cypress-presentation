/**
 * BentoCard Component
 * Interactive card with hover effects.
 */
class BentoCard extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    const name = this.getAttribute("name") || "";
    const description = this.getAttribute("description") || "";
    const href = this.getAttribute("href") || "#";
    const cta = this.getAttribute("cta") || "Learn more";
    const className = this.getAttribute("class") || "";

    // Extract Slot Content (Light DOM approach)
    // We remove them from DOM temporarily to inject them into the template
    const backgroundNode = this.querySelector('[slot="background"]');
    const iconNode = this.querySelector('[slot="icon"]');

    const backgroundHtml = backgroundNode ? backgroundNode.outerHTML : "";
    // Add specific classes to icon if it exists to match React styling
    if (iconNode) {
      iconNode.removeAttribute("slot");
      iconNode.classList.add(
          "h-12", "w-12", "origin-left", "transform-gpu",
          "text-neutral-700", "transition-all", "duration-300",
          "ease-in-out", "group-hover:scale-75"
      );
    }
    const iconHtml = iconNode ? iconNode.outerHTML : "";

    // Arrow Icon SVG (Inline replacement for Radix UI icon)
    const arrowIcon = `
      <svg class="ms-2 h-4 w-4 rtl:rotate-180" width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.1584 3.13508C6.35985 2.94621 6.67627 2.95642 6.86514 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86514 11.8418C6.67627 12.0433 6.35985 12.0535 6.1584 11.8646C5.95694 11.6757 5.94673 11.3593 6.1356 11.1579L9.565 7.49985L6.1356 3.84182C5.94673 3.64036 5.95694 3.32394 6.1584 3.13508Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path>
      </svg>
    `;

    // Styles for the <bento-card> tag itself
    const hostClasses = [
      "group", "relative", "flex", "flex-col", "justify-between", "overflow-hidden", "rounded-xl",
      // Light styles
      "bg-white", "[box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
      // Dark styles
      "dark:bg-black", "transform-gpu", "dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]", "dark:[border:1px_solid_rgba(255,255,255,.1)]"
    ];

    // Clean up current classes and merge
    this.className = "";
    this.classList.add(...hostClasses);
    if (className) this.classList.add(...className.split(" "));

    // Build
    this.innerHTML = `
      <div>${backgroundHtml}</div>
      
      <div class="pointer-events-none z-10 flex transform-gpu flex-col gap-1 p-6 transition-all duration-300 lg:group-hover:-translate-y-10">
        ${iconHtml}
        <p class="bg-white dark:bg-black text-xl font-semibold text-neutral-700 dark:text-neutral-300">
          ${name}
        </p>
        <p class="bg-white dark:bg-black max-w-lg text-neutral-400">
          ${description}
        </p>
      </div>

      <div class="pointer-events-none absolute bottom-0 flex w-full translate-y-10 transform-gpu flex-row items-center p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <a href="${href}" class="pointer-events-auto inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 variant-link p-0 text-neutral-700 dark:text-neutral-300 font-bold">
          ${cta}
          ${arrowIcon}
        </a>
      </div>

      <div class="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-black/[.03] group-hover:dark:bg-neutral-800/10"></div>
    `;
  }
}

customElements.define('bento-card', BentoCard);
