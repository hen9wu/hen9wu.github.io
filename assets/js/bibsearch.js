import { highlightSearchTerm } from "./highlight-search-term.js";

document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("bibsearch");
  const counter = document.getElementById("bibsearch-count");
  if (!input || !counter) return;

  const itemSelector = ".publications ol.bibliography > li";
  const items = Array.from(document.querySelectorAll(itemSelector));
  const groups = Array.from(document.querySelectorAll(".publications h2.bibliography")).map((heading) => {
    const lists = [];
    let sibling = heading.nextElementSibling;
    while (sibling && sibling.tagName !== "H2") {
      if (sibling.matches("ol.bibliography")) lists.push(sibling);
      sibling = sibling.nextElementSibling;
    }

    const entries = lists.flatMap((list) => Array.from(list.querySelectorAll(":scope > li")));
    const count = document.createElement("span");
    count.className = "small";
    count.style.color = "inherit";
    heading.appendChild(count);
    return { heading, lists, entries, count };
  });

  const paperLabel = (count) => (count === 1 ? "paper" : "papers");

  const filterItems = (value) => {
    const searchTerm = value.trim().toLowerCase();
    const searching = searchTerm.length > 0;

    // Match each publication once, regardless of how many fields contain the search term.
    items.forEach((item) => {
      const matches = !searching || item.textContent.toLowerCase().includes(searchTerm);
      item.classList.toggle("unloaded", !matches);
    });

    // Keep the existing browser-native search highlighting where supported.
    if (typeof CSS !== "undefined" && CSS.highlights) {
      highlightSearchTerm({ search: searchTerm, selector: itemSelector });
    }

    const total = items.length;
    const visible = items.filter((item) => !item.classList.contains("unloaded")).length;
    counter.textContent = searching ? `${visible} of ${total} ${paperLabel(total)} found` : `${total} ${paperLabel(total)} in total`;

    groups.forEach(({ heading, lists, entries, count }) => {
      const groupTotal = entries.length;
      const groupVisible = entries.filter((item) => !item.classList.contains("unloaded")).length;

      count.textContent = searching
        ? ` (${groupVisible} of ${groupTotal} ${paperLabel(groupTotal)})`
        : ` (${groupTotal} ${paperLabel(groupTotal)})`;
      heading.classList.toggle("unloaded", searching && groupVisible === 0);

      lists.forEach((list) => {
        const empty = !list.querySelector(":scope > li:not(.unloaded)");
        list.classList.toggle("unloaded", searching && empty);
      });
    });
  };

  const updateInputField = () => {
    try {
      input.value = decodeURIComponent(window.location.hash.substring(1));
    } catch {
      input.value = window.location.hash.substring(1);
    }
    filterItems(input.value);
  };

  // Wait until the user pauses typing before filtering.
  let timeoutId;
  input.addEventListener("input", () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => filterItems(input.value), 300);
  });

  window.addEventListener("hashchange", () => {
    clearTimeout(timeoutId);
    updateInputField();
  });

  updateInputField();
});
