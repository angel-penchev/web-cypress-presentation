// Make every dialog close when clicking outside of it
document.addEventListener('DOMContentLoaded', () => {
  const dialogs = document.querySelectorAll('dialog');
  dialogs.forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });
});

// Add close buttons to all dialogs
document.addEventListener('DOMContentLoaded', () => {
  const dialogs = document.querySelectorAll('dialog > div');
  // get the first child of each dialog and append the button there
  dialogs.forEach((dialog) => {
    const closeButton = document.createElement('button');
    closeButton.setAttribute('type', 'button');
    closeButton.setAttribute('aria-label', 'Close dialog');
    closeButton.classList.add('dialog-close-button');
    closeButton.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x-icon lucide-x">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    `;
    closeButton.addEventListener('click', () => {
      (dialog.parentNode as HTMLDialogElement).close();
    });
    dialog.appendChild(closeButton);
  });
});

const dialogs = Array.from(document.querySelectorAll("dialog"));

function nextDialog(dialogs: HTMLDialogElement[], currentIndex: number) {
  dialogs[currentIndex].close();
  const nextIndex = (currentIndex + 1) % dialogs.length;
  dialogs[nextIndex].showModal();
}

function prevDialog(dialogs: HTMLDialogElement[], currentIndex: number) {
  dialogs[currentIndex].close();
  const prevIndex = (currentIndex - 1 + dialogs.length) % dialogs.length;
  dialogs[prevIndex].showModal();
}


document.addEventListener("DOMContentLoaded", () => {
  // Inject markup into every dialog
  dialogs.forEach((dialog, index) => {
    // The HTML for the floating hints
    const hintsMarkup = `
    <div class="flex flex-col items-center gap-1 text-black/80 dark:text-white/80 animate-in fade-in duration-500">
      <div>
        <span class="text-[10px] uppercase tracking-widest opacity-70">Навигация</span>
      </div>
      <div class="flex items-center gap-3 text-sm font-mono bg-black/50 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md shadow-2xl">
        <a href="javascript:prevDialog(dialogs, ${index})">
          <span class="text-xs text-white">НАЗАД</span> 
          <kbd class="bg-white/20 px-2 py-0.5 rounded text-white min-w-[24px] text-center">←</kbd> 
        </a>
        <span class="opacity-30">•</span> 
        <a href="javascript:nextDialog(dialogs, ${index})">
          <kbd class="bg-white/20 px-2 py-0.5 rounded text-white min-w-[24px] text-center">→</kbd> 
          <span class="text-xs text-white">НАПРЕД</span>
        </a>
      </div>
      <div class="mt-2 text-[10px] opacity-50">
        НАТИСНИ <kbd class="border border-black/30 dark:border-white/30 px-1 rounded mx-1">ESC</kbd> ЗА ДА ЗАТВОРИШ
      </div>
    </div>
  `;

    // Create a wrapper div to hold the hints
    const hintContainer = document.createElement("div");
    hintContainer.classList.add("p-2", "translate-y-[37vh]");
    hintContainer.innerHTML = hintsMarkup;
    dialog.appendChild(hintContainer);

    // Keyboard Navigation Logic
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextDialog(dialogs, index);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevDialog(dialogs, index);
      }
    });
  });
});
