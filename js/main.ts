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
