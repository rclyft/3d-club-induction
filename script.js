var notes = [];

if (localStorage.getItem("data") != null) {
    notes = JSON.parse(localStorage.getItem("data"));
}

function show() {
    var list = document.getElementById("list");
    list.innerHTML = "";

    for (var i = 0; i < notes.length; i++) {
        var li = document.createElement("li");
        li.innerHTML = notes[i] + " <button class='deleteBtn' onclick='del(" + i + ")'>Delete</button>";
        list.appendChild(li);
    }
}

function add() {
    var input = document.getElementById("inputBox");

    if (input.value == "") {
        return;
    }

    notes.push(input.value);

    localStorage.setItem("data", JSON.stringify(notes));

    input.value = "";

    show();
}

function del(index) {
    notes.splice(index, 1);

    localStorage.setItem("data", JSON.stringify(notes));

    show();
}

show();