let arr = [];

let ul = document.getElementById("list");
let num = document.getElementById("num");

function renderTasks() {

    ul.innerHTML = "";

    arr.forEach((element, index) => {

        let li = document.createElement("li");

        li.textContent = element;

        li.addEventListener("click", () => {

            arr.splice(index, 1);

            renderTasks();

        });

        ul.appendChild(li);

    });

    num.innerHTML = arr.length;

}

function add(event) {

    event.preventDefault();

    let input = document.getElementById("task");

    let val = input.value.trim();

    if (val === "") {
        return;
    }

    arr.push(val);

    input.value = "";

    renderTasks();

}
