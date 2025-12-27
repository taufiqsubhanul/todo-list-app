function addTask() {
  const task = document.getElementById("taskInput").value;

  if (task === "") {
    alert("Tugas tidak boleh kosong");
    return;
  }

  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.innerText = task;

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "X";
  deleteBtn.onclick = function () {
    li.remove();
  };

  checkbox.onclick = function () {
    span.classList.add("done");
    li.removeChild(checkbox);
    document.getElementById("doneList").appendChild(li);
  };

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
  document.getElementById("taskInput").value = "";
}

function deleteAll() {
  document.getElementById("taskList").innerHTML = "";
  document.getElementById("doneList").innerHTML = "";
}
