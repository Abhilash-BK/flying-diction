//make hidden box
const box=document.createElement("div");
box.style.cssText="position :fixed, z-index: 2147483647, display:none;"+
"background: #fff, color: #111, boarder : 1px solid #888;"+
"boarder radius: 8px, padding: 8px 12px, font: 14px sans-serif;"
document.body.appendChild(box);
//react to selection 
document.addEventListener("mouseup", async () => {
  const selection = window.getSelection();
  const word = selection.toString().trim();

  if (!word || word.includes(" ")) {
    box.style.display = "none";
    return;
  }

  const rect = selection.getRangeAt(0).getBoundingClientRect();
  box.style.left = rect.left + "px";
  box.style.top = rect.bottom + 8 + "px";
  box.style.maxWidth = "300px";
  box.style.display = "block";
  box.textContent = "Searching...";

  try {
    const url = "https://api.dictionaryapi.dev/api/v2/entries/en/" +
      encodeURIComponent(word);
    const response = await fetch(url);
    if (!response.ok) throw new Error("Lookup failed: " + response.status);

    const data = await response.json();
    const meaning = data[0].meanings[0].definitions[0].definition;
    box.textContent = word + ": " + meaning;
  } catch (error) {
    console.error(error);
    box.textContent = "Couldn't get a meaning for " + word;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") box.style.display = "none";
});