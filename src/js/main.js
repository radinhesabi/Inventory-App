// imports
import CategoryView from "./categoryView.js";
import Storage from "./storage.js";
import AddProdsToDOM from "./addToDOM.js";

new Storage();
// events
document.addEventListener("DOMContentLoaded", () => {
  new CategoryView();
  Storage.addCategoriesToDOM();
  new AddProdsToDOM("products");
});
