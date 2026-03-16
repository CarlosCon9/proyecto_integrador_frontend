import { apiFetch } from "../utils/api.js";
import { getToken } from "../utils/auth.js";

const form = document.getElementById("expenseForm");
const inputId = document.getElementById("expenseId");
const inputTitle = document.getElementById("expenseTitle");
const inputAmount = document.getElementById("expenseAmount");
const selectCategory = document.getElementById("expenseCategory");
const inputDate = document.getElementById("expenseDate");
const btnSave = document.getElementById("saveExpense");
const btnUpdate = document.getElementById("updateExpense");
const btnCancel = document.getElementById("cancelUpdate");
const expenseList = document.getElementById("expenseList");

//Cargar categorias en el select
async function loadCategories() {
  try {
    const token = getToken();
    const categories = await apiFetch("/categories/list", "GET", null, token);

    selectCategory.innerHTML = `<option value="">Seleccionar una categoria</option>`;
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category._id;
      option.textContent = category.name;
      selectCategory.appendChild(option);
    });
  } catch (error) {
    console.error(error);
    alert("Error al cargar las categorías");
  }
}

//Funcion para guardar un gasto

async function saveExpense() {
  const title = inputTitle.value.trim();
  const amount = inputAmount.value.trim();
  const category = selectCategory.value;
  const date = inputDate.value;
  console.log(date);

  if (!title || !amount || !category) {
    alert("Por favor, completa todos los campos");
    return;
  }
  try {
    const token = getToken();
    await apiFetch(
      "/expenses/new",
      "POST",
      { title, amount, category, date },
      token,
    );
    alert("Gasto guardado correctamente");
    loadExpenses(); // Recargar la lista de gastos
    form.reset();
  } catch (error) {
    console.error(error);
    alert("Error al guardar el gasto");
  }
}

//Funcion para cargar los gastos existentes
async function loadExpenses() {
  try {
    const token = getToken();
    const expenses = await apiFetch("/expenses/list", "GET", null, token);
    expenseList.innerHTML = "";
    expenses.forEach((expense) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${expense.title} - $${expense.amount} (${expense.category.name})</span>
        <div>
          <button id="editExpense" class="edit">Editar</button>
          <button id="deleteExpense" class="delete">Eliminar</button>
        </div>
      `;
      // Al hacer clic en "Eliminar" se borra el gasto
      li.querySelector("#deleteExpense").addEventListener("click", () =>
        deleteExpense(expense._id),
      );
      // Al hacer clic en "Editar"
      li.querySelector("#editExpense").addEventListener("click", () =>
        editExpense(expense),
      );
      expenseList.appendChild(li);
    });
  } catch (error) {
    console.error("Error al cargar gastos:", error.message);
    alert("No se pudieron cargar los gastos.");
  }
}

//Funciones auxiliares

function editExpense(expense) {
  inputId.value = expense._id;
  inputTitle.value = expense.title;
  inputAmount.value = expense.amount;
  inputDate.value = expense.date ? expense.date.split("T")[0] : "";
  selectCategory.value = expense.category._id;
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

//funcion de actulizar un gasto

async function updateExpense() {
  const id = inputId.value;
  const title = inputTitle.value.trim();
  const amount = inputAmount.value.trim();
  const category = selectCategory.value;
  const date = inputDate.value;

  if (!title || !amount || !category || !date) {
    alert("Por favor, completa todos los campos");
    return;
  }
  try {
    const token = getToken();
    await apiFetch(
      `/expenses/${id}`,
      "PUT",
      { title, amount, category, date },
      token,
    );
    alert("Gasto actualizado correctamente");
    loadExpenses(); // Recargar la lista de gastos
    form.reset();
  } catch (error) {
    console.error(error);
    alert("Error al actualizar el gasto");
  }
}

//Funcion de eliminar un gasto

async function deleteExpense(id) {
  console.log("ID del gasto a eliminar:", id); // Agrega este log para verificar el ID
  if (!confirm("¿Estás seguro de que deseas eliminar este gasto?")) {
    return;
  }
  try {
    const token = getToken();
    await apiFetch(`/expenses/${id}`, "DELETE", null, token);
    alert("Gasto eliminado correctamente");
    loadExpenses(); // Recargar la lista de gastos
  } catch (error) {
    console.error(error);
    alert("Error al eliminar el gasto");
  }
}

btnSave.addEventListener("click", saveExpense);

btnUpdate.addEventListener("click", updateExpense);

btnCancel.addEventListener("click", cancelUpdate);

document.addEventListener("DOMContentLoaded", () => {
  loadCategories();
  loadExpenses();
});
