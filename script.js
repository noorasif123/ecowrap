document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("brandForm");
  const result = document.getElementById("briefResult");
  const briefText = document.getElementById("briefText");
  const copyButton = document.getElementById("copyBrief");

  document.getElementById("year").textContent = new Date().getFullYear();

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const selectedItems = [...form.querySelectorAll('input[name="items"]:checked')]
      .map((item) => item.value);

    const value = (id) => document.getElementById(id).value.trim() || "Not provided";

    const brief = [
      "ECOWRAP — CAFE BRANDING ENQUIRY",
      "--------------------------------",
      `Cafe / business name: ${value("cafeName")}`,
      `Tagline: ${value("tagline")}`,
      `About the cafe: ${value("brandInfo")}`,
      `Logo status: ${value("logoStatus")}`,
      `Preferred style: ${value("brandStyle")}`,
      `Brand colours: ${value("brandColours")}`,
      `Packaging requested: ${selectedItems.length ? selectedItems.join(", ") : "Not selected"}`,
      `Extra requirements: ${value("extra")}`
    ].join("\n");

    briefText.textContent = brief;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  copyButton.addEventListener("click", async () => {
    const text = briefText.textContent;
    try {
      await navigator.clipboard.writeText(text);
      copyButton.textContent = "Copied!";
    } catch {
      copyButton.textContent = "Select and copy the brief";
    }
  });
});