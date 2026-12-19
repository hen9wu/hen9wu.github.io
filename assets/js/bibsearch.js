import { highlightSearchTerm } from "./highlight-search-term.js";

document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("bibsearch");
  const counter = document.getElementById("bibsearch-count");
  if (!input || !counter) return;

  const itemSelector = ".publications ol.bibliography > li";
  const items = Array.from(document.querySelectorAll(itemSelector));
  const preprintSection = document.getElementById("preprints");
  const preprints = items.filter((item) => preprintSection && preprintSection.contains(item));
  const papers = items.filter((item) => !preprints.includes(item));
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
    heading.appendChild(count);
    const isPreprint = preprintSection && preprintSection.contains(heading);
    return { heading, lists, entries, count, isPreprint };
  });

  const itemLabel = (count, isPreprint) => (isPreprint ? (count === 1 ? "preprint" : "preprints") : count === 1 ? "paper" : "papers");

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

    const countVisible = (entries) => entries.filter((item) => !item.classList.contains("unloaded")).length;
    const total = papers.length;
    const visible = countVisible(papers);
    const totalPreprints = preprints.length;
    const visiblePreprints = countVisible(preprints);

    const paperCount = searching ? `${visible} of ${total} ${itemLabel(total, false)}` : `${total} ${itemLabel(total, false)}`;
    const preprintCount = searching
      ? `${visiblePreprints} of ${totalPreprints} ${itemLabel(totalPreprints, true)}`
      : `${totalPreprints} ${itemLabel(totalPreprints, true)}`;
    counter.textContent = totalPreprints
      ? `${paperCount} · ${preprintCount}${searching ? " found" : " in total"}`
      : `${paperCount}${searching ? " found" : " in total"}`;

    if (preprintSection) preprintSection.classList.toggle("unloaded", searching && visiblePreprints === 0);

    groups.forEach(({ heading, lists, entries, count, isPreprint }) => {
      const groupTotal = entries.length;
      const groupVisible = entries.filter((item) => !item.classList.contains("unloaded")).length;

      count.textContent = searching
        ? ` (${groupVisible} of ${groupTotal} ${itemLabel(groupTotal, isPreprint)})`
        : ` (${groupTotal} ${itemLabel(groupTotal, isPreprint)})`;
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
