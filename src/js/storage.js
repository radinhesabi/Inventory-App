// import
import AddProdsToDOM from "./addToDOM.js";
// vars
let productCategory;

const products = [
  {
    id: 1,
    title: "React.js",
    quantity: 10,
    category: "frontend",
    createdAt: "2021-10-31T15:02:00.411Z",
  },
  {
    id: 2,
    title: "Node.js",
    quantity: 25,
    category: "backend",
    createdAt: "2021-10-31T15:03:23.556Z",
  },
  {
    id: 3,
    title: "Vue.js",
    quantity: 20,
    category: "frontend",
    createdAt: "2021-11-01T10:47:26.889Z",
  },
];

const categories = [
  {
    id: 1,
    title: "frontend",
    description: "frontend of applications",
    createdAt: "2021-11-01T10:47:26.889Z",
  },
  {
    id: 2,
    title: "backend",
    description: "the backend of the applications",
    createdAt: "2021-10-01T10:47:26.889Z",
  },
];
// class
export default class Storage {
  constructor() {
    const defaults = { categories, products };
    Object.entries(defaults).forEach(([key, value]) => {
      if (!localStorage.getItem(key)) Storage.setItemToJSON(key, value);
    });
  }
  static setItemToJSON(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }
  static get(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
  }
  static addCategoriesToDOM() {
    productCategory = document.querySelector("#product-category");
    const categories = Storage.get("categories");

    categories.forEach((p) => {
      Storage.createOption(p);
    });
  }
  static addNewCategory(newCategory) {
    const categories = Storage.get("categories");
    categories.push(newCategory);
    Storage.setItemToJSON("categories", categories);
    productCategory.innerHTML = "";
    Storage.addCategoriesToDOM();
  }
  static addNewProd(newProd) {
    const prods = Storage.get("products");
    prods.push(newProd);
    Storage.setItemToJSON("products", prods);
    AddProdsToDOM.addProductsToDOM(newProd);
  }
  static createOption(p) {
    const newOption = document.createElement("option");
    newOption.dataset.value = p.id;
    newOption.innerHTML = `${p.title}`;
    productCategory.append(newOption);
  }
}
