// import
import { selector } from "./categoryView.js";
import Storage from "./storage.js";
// variables
let prodsList;
let products;
let searchInput;
let sortSelection;
let sortSelectionValue;
let noProdError;
// class
export default class AddProdsToDOM {
  constructor(prods) {
    prodsList = selector("#products-list");
    products = Storage.get(prods);
    searchInput = selector("#search-input");
    sortSelection = selector("#sort-products");
    noProdError = selector("#noProd-err");
    products.forEach((p) => {
      AddProdsToDOM.addProductsToDOM(p);
    });
    prodsList.addEventListener("click", (e) => {
      AddProdsToDOM.deleteProd(e);
    });
    searchInput.addEventListener("input", () => {
      AddProdsToDOM.searchProds(searchInput.value, sortSelectionValue);
    });
    sortSelection.addEventListener("change", () => {
      sortSelectionValue = sortSelection.value;
      AddProdsToDOM.searchProds(searchInput.value, sortSelectionValue);
    });
  }
  static addProductsToDOM(p) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("manage", "my-2");
    newDiv.innerHTML = `<h2 class="font-[500] text-slate-500">${p.title}</h2>
              <div class="flex items-center gap-2.5">
                <p class="text-slate-500 hidden md:inline">${new Date(
                  p.createdAt,
                ).toLocaleDateString("fa-IR", {
                  year: "numeric",
                  weekday: "long",
                })}, ${new Date(p.createdAt).toLocaleDateString("fa-IR", {
                  day: "numeric",
                  month: "short",
                })}</p>
                <div class="rounded-2xl border-1 px-3 py-1 text-slate-500">
                  ${p.category}
                </div>
                <div
                  class="flex size-8 items-center justify-center rounded-full border-4 border-slate-300 bg-slate-500 p-4 text-slate-300"
                >
                  ${p.quantity}
                </div>
                <button
                  id="delete-product-btn"
                  class="cursor-pointer rounded-2xl border-1 px-3 py-1 text-[#DC2626] transition duration-300 hover:text-[#ff2525]"
                  data-id=${p.id}
                >
                  delete
                </button>
              </div>`;
    prodsList.append(newDiv);
  }
  static deleteProd(e) {
    const id = e.target.dataset.id;
    if (!id) return;
    products = products.filter((p) => parseInt(p.id) !== parseInt(id));
    prodsList.innerHTML = "";
    Storage.setItemToJSON("products", products);
    products.forEach((p) => {
      AddProdsToDOM.addProductsToDOM(p);
    });
  }
  static searchProds(searched, sortMethod) {
    let filteredProds = products.filter((p) =>
      p.title.toLowerCase().startsWith(String(searched).toLowerCase()),
    );
    if (sortMethod) {
      if (sortMethod === "newest") {
        filteredProds = filteredProds.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
      }
      if (sortMethod === "oldest") {
        filteredProds = filteredProds.sort(
          (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
        );
      }
    }
    if (filteredProds.length === 0) {
      noProdError.classList.remove("hidden");
    } else {
      noProdError.classList.add("hidden");
    }

    prodsList.innerHTML = "";
    filteredProds.forEach((p) => {
      AddProdsToDOM.addProductsToDOM(p);
    });
  }
}
