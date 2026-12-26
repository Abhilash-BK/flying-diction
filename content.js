//make hidden box
const box=document.createElement("div");
box.style.cssText="position :fixed, z-index: 2147483647, display:none;"+
"background: #fff, color: #111, boarder : 1px solid #888;"+
"boarder radius: 8px, padding: 8px 12px, font: 14px sans-serif;"
document.body.appendChild(box);
//react to selection 
document.addEventListener("mouseup",()=>{
    const selection =window.getSelection();
    const word = selection.toString().trim();
    if(!word||word.includes(" ")){
        body.style.display="none";
        return;

    }

    const rect= selection.getRangeAt(0).getBoundingClientRect();
    box.textContent="you selected"+word;
     box.style.left = rect.left + "px";
  box.style.top = rect.bottom + 8 + "px";
  box.style.display = "block";

});