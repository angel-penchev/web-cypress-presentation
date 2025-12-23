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
