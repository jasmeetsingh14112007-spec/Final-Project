
// Add copy behaviour to every Copy button beside a code example.
document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    // Read the code from the card that contains the clicked button.
    const code = button.parentElement.querySelector("code")?.textContent ?? "";
    // Try to copy the example using the browser clipboard feature.
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied!";
      button.setAttribute("aria-label", "Code copied to clipboard");
      window.setTimeout(() => {
        button.textContent = "Copy";
        button.removeAttribute("aria-label");
      }, 1400);
    // Show a fallback message if the browser does not allow clipboard access.
    } catch {
      button.textContent = "Copy unavailable";
      window.setTimeout(() => { button.textContent = "Copy"; }, 1800);
    }
  });
});

