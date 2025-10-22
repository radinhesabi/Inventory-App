// import
import Storage from "./storage.js";

// helper function
const selector = (id) => document.querySelector(id);

// variables
let newCategoryTitle;
let newCategoryDesc;
let productTitle;
let prodQuantity;
let prodCategory;
// class
class CategoryView {
  constructor() {
    selector("#toggle-add-category").addEventListener("click", (e) => {
      this.editCategories(e);
    });
    selector("#add-new-category").addEventListener("click", (e) => {
      this.addNewCategory(e);
    });
    selector("#add-new-product").addEventListener("click", (e) => {
      productTitle = selector("#product-title");
      prodQuantity = selector("#product-quantity");
      prodCategory = selector("#product-category");
      CategoryView.addNewProd(e);
      CategoryView.clearValueOfProduct(
        productTitle,
        prodQuantity,
        prodCategory,
      );
    });
    selector("#cancel-add-category").addEventListener("click", () => {
      newCategoryTitle = selector("#category-title");
      newCategoryDesc = selector("#category-description");
      CategoryView.clearValueOf(newCategoryTitle, newCategoryDesc);
    });
  }
  editCategories(e) {
    e.preventDefault();
    selector("#category-wrapper").classList.toggle("hidden");
    selector("#toggle-add-category").classList.toggle("hidden");
  }
  addNewCategory(e) {
    e.preventDefault();
    newCategoryTitle = selector("#category-title");
    newCategoryDesc = selector("#category-description");
    if (!newCategoryTitle || !newCategoryDesc) return;
    const categories = JSON.parse(localStorage.getItem("categories") || "[]");
    const newCategory = {
      id: categories.length + 1,
      title: newCategoryTitle.value,
      description: newCategoryDesc.value,
      createdAt: new Date().toISOString(),
    };
    Storage.addNewCategory(newCategory);
    CategoryView.clearValueOf(newCategoryTitle, newCategoryDesc);
  }
  static clearValueOf(title, desc) {
    title.value = "";
    desc.value = "";
  }
  static addNewProd(e) {
    e.preventDefault();
    if (!productTitle || !prodQuantity || !prodCategory) return;
    const prods = JSON.parse(localStorage.getItem("products") || "[]");
    const newProd = {
      id: prods.length + 1,
      title: productTitle.value,
      quantity: parseInt(prodQuantity.value),
      category: prodCategory.value,
      createdAt: new Date().toISOString(),
    };
    Storage.addNewProd(newProd);
  }
  static clearValueOfProduct(Title, Quantity, Category) {
    Title.value = "";
    Quantity.value = "";
    Category.value = "1";
  }
}

export default CategoryView;
export { selector };
