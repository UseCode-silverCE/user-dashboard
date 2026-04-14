const input = document.querySelector(".name-input");
const addBtn = document.querySelector(".add-user-btn");
const userList = document.querySelector(".user-list");

function createUserItem(name) {
  const userItem = document.createElement("div");
  userItem.classList.add("user-item");

  const userText = document.createElement("span");
  userText.textContent = name;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.style.marginLeft = "10px";

  deleteBtn.addEventListener("click", () => {
    userItem.remove();
  });

  userItem.appendChild(userText);
  userItem.appendChild(deleteBtn);

  return userItem;
}

addBtn.addEventListener("click", () => {
  const name = input.value.trim();

  if (name === "") {
    alert("Fut emrin");
    return;
  }

  const newUser = createUserItem(name);
  userList.appendChild(newUser);

  input.value = "";
});

document.querySelectorAll(".user-item").forEach(item => {
  const name = item.textContent;
  const newItem = createUserItem(name);
  item.replaceWith(newItem);
});