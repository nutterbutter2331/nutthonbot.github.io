import { marked } from 'https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js';

const response = await fetch("./README.md");
const markdown = await response.text();

const html = marked.parse(markdown);

document.getElementById("content").innerHTML = html;
