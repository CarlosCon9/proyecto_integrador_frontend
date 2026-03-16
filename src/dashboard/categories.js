import { apiFetch } from "../utils/api.js";
import { getToken } from "../utils/auth.js";

//Rferenecia a los elementos del DOM
const form = document.getElementById("categoryForm");
const inputName = document.getElementById("categoryName");
const inputId = document.getElementById("categoryId");
const btnSave = document.getElementById("saveCategory");
const btnUpdate = document.getElementById("updateCategory");
const btnCancel = document.getElementById("cancelUpdate");
const list = document.getElementById("categoryList");

//guardar una categoria nueva
async function saveCategory() {
  const name = inputName.value.trim();
  if (!name) {
    alert("El nombre de la categoria es requerido");
    return;
  }
  try {
    const token = getToken();
    await apiFetch("/categories/new", "POST", { name }, token);
    alert("Categoria creada exitosamente");
    form.reset();
    loadCategories(); //recargar la lista de categorias
  } catch (error) {
    alert("Error al crear la categoria");
    console.error(error);
  }
}

//cargar las categorias existentes
async function loadCategories() {
  try {
    const token = getToken();
    const categories = await apiFetch("/categories/list", "GET", null, token);
    list.innerHTML = "";
    categories.forEach((category) => {
      const li = document.createElement("li");
      li.innerHTML = `
                <span>${category.name}</span>
                <button class="edit">Editar</button>
            `;
      li.querySelector("button").addEventListener("click", () =>
        editCategory(category),
      );
      list.appendChild(li);
    });
  } catch (error) {
    console.error(error);
    alert("No se pudieron cargar las categorias");
  }
}

document.addEventListener("DOMContentLoaded", loadCategories);

//Asignar eventos a los botones

//Editar una categoria existente
function editCategory(category) {
  inputId.value = category._id;
  inputName.value = category.name;
  btnSave.style.display = "none";
  btnUpdate.style.display = "inline-block";
  btnCancel.style.display = "inline-block";
}

function cancelUpdate() {
  btnSave.style.display = "inline-block";
  btnUpdate.style.display = "none";
  btnCancel.style.display = "none";
  form.reset();
}

async function updateCategory() {
  const id = inputId.value;
  const name = inputName.value.trim();

  if (!name || !id) {
    alert("El nombre de la categoria es requerido");
    return;
  }
  try {
    const token = getToken();
    await apiFetch(`/categories/${id}`, "PUT", { name }, token);
    alert("Categoria actualizada exitosamente");
    cancelUpdate();
    loadCategories();
  } catch (error) {
    alert("Error al actualizar la categoria");
    console.error(error);
  }
}

//Boton para guardar una nueva categoria
btnSave.addEventListener("click", saveCategory);

//Boton para cancelar una actulizacion de una categoria existente
btnCancel.addEventListener("click", cancelUpdate);

//Boton para actualizar una categoria existente
btnUpdate.addEventListener("click", updateCategory);
