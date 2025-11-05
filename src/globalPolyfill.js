// src/globalPolyfill.js
if (typeof global === "undefined") {
    window.global = window;
}