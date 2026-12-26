//make hidden box
const box=document.createElement("div");
box.style.cssText="position :fixed, z-index: 2147483647, display:none;"+
"background: #fff, color: #111, boarder : 1px solid #888;"+
"boarder radius: 8px, padding: 8px 12px, font: 14px sans-serif;"
document.body.appendChild(box);