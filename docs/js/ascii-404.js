/*
 * Plays the ascii.rest "not found" piece in the 404 page's <pre>.
 * The piece and its mount helper are vendored in js/ascii/ (MIT, @bas3line),
 * so nothing is fetched from ascii.rest: see https://ascii.rest/not-found/
 */
import { mount } from "./ascii/mount.js";
import notFound from "./ascii/pieces/not-found.js";

const el = document.getElementById("ascii-404");

if (el) {
    // The 404 layout carries its own translated copy below the art, so the
    // piece is told to print only the title row.
    mount(el, notFound, {
        title: el.dataset.title || undefined,
        message: "",
    });
}
