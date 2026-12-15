// Search topic cards and copy code examples on the cheat-sheet pages.

// Find the search field, topic cards, result counter and no-results message.
const searchInput = document.querySelector(".topic-search");
const cards = document.querySelectorAll(".topic-card");
const resultCount = document.querySelector(".result-count");
const noResults = document.querySelector(".no-results");

// Run the live search only when all required search-page elements exist.
if (searchInput && resultCount && noResults) {
  resultCount.textContent = `Showing ${cards.length} topics`;

  // Update the visible topic cards every time the user types in the search field.
  searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.trim().toLowerCase();
    let visibleCards = 0;

    // Check each card title, description and search keywords for a match.
    cards.forEach((card) => {
      const cardText = `${card.textContent} ${card.dataset.search || ""}`.toLowerCase();
      const matches = cardText.includes(searchText);
      card.hidden = !matches;
      if (matches) visibleCards++;
    });

    resultCount.textContent = `Showing ${visibleCards} of ${cards.length} topics`;
    noResults.hidden = visibleCards !== 0;
  });
}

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

