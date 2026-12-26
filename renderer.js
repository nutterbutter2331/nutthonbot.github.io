import { marked } from 'https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js';
const README = await fetch("./README.md")
const html = marked.parse(README.text())
const container = document.createElement("p")
container.innerHTML = html
document.body.appendChild(container)