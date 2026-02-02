const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const addBtn = document.getElementById("add");
const list = document.getElementById("expenses");
const totalText = document.getElementById("total");

let total = 0;

addBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (name === "" || amount <= 0 || category === "") {
    return;
  }

  const li = document.createElement("li");

  const info = document.createElement("span");
  info.textContent = `${name} (${category}) - ₹${amount}`;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";

  delBtn.addEventListener("click", function () {
    list.removeChild(li);
    total -= amount;
    totalText.textContent = total;
  });

  li.appendChild(info);
  li.appendChild(delBtn);
  list.appendChild(li);

  total += amount;
  totalText.textContent = total;

  nameInput.value = "";
  amountInput.value = "";
  categoryInput.value = "";
});
