async function loadApplicationLink() {
  try {
    const response = await fetch("application-link.json", { cache: "no-store" });
    if (!response.ok) return;
    const settings = await response.json();
    const url = publicApplicationUrl(settings.url);
    if (!url) return;
    document.getElementById("application-link").href = url;
    document.getElementById("application-intro").textContent =
      "Use the house application to get started. You can also email the house with questions about availability or for help applying.";
    document.getElementById("application-action").hidden = false;
  } catch {
    // The house email remains available when the link file is missing or invalid.
  }
}

loadApplicationLink();
