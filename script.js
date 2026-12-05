var notes = [];

try {
    var savedNotes = localStorage.getItem("data");
    if (savedNotes) {
        var parsedNotes = JSON.parse(savedNotes);
        if (Array.isArray(parsedNotes)) {
            notes = parsedNotes.filter(function (note) {
                return typeof note === "string";
            });
        }
    }
} catch (error) {
    notes = [];
}

function saveNotes() {
    localStorage.setItem("data", JSON.stringify(notes));
}

function show() {
    var list = document.getElementById("list");
    list.textContent = "";

    for (var i = 0; i < notes.length; i++) {
        var li = document.createElement("li");
        var noteText = document.createElement("span");
        var deleteButton = document.createElement("button");

        noteText.textContent = notes[i];
        deleteButton.textContent = "Delete";
        deleteButton.className = "deleteBtn";
        deleteButton.type = "button";
        deleteButton.setAttribute("aria-label", "Delete note: " + notes[i]);

        deleteButton.addEventListener("click", (function (index) {
            return function () {
                del(index);
            };
        })(i));

        li.appendChild(noteText);
        li.appendChild(deleteButton);
        list.appendChild(li);
    }
}

function add(event) {
    event.preventDefault();

    var input = document.getElementById("inputBox");
    var note = input.value.trim();

    if (note === "") {
        input.focus();
        return;
    }

    notes.push(note);
    saveNotes();
    input.value = "";
    show();
    input.focus();
}

function del(index) {
    if (index < 0 || index >= notes.length) {
        return;
    }

    notes.splice(index, 1);
    saveNotes();
    show();
}

document.getElementById("noteForm").addEventListener("submit", add);
show();
