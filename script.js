let noteInput = document.getElementById("note-input");
let notesContainer = document.getElementById("notes-container");
let massagError = document.getElementById("massag-error");
let addNote = document.getElementById("add-note");
function addNoteBox() {
  let inputValue = noteInput.value;
  if (inputValue === "") {
    massagError.style.display = "block";
  } else {
    let newNote = document.createElement("div");
    newNote.classList.add("note");
    newNote.innerText = inputValue;
    notesContainer.append(newNote);
    massagError.style.display = "none";
    noteInput.value = "";
    newNote.style.backgroundColor = selectBackgroud
    newNote.addEventListener("click",function(){
        newNote.remove()
    })
    noteInput.style.backgroundColor = "#FFFCFB";
  }
}
noteInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addNoteBox();
  }
});
addNote.addEventListener("click", function () {
  addNoteBox();
});
let clearInputButton = document.getElementById("clear-input-button");
clearInputButton.addEventListener("click", function () {
  noteInput.value = "";
});
let noteColor = document.getElementsByClassName("note-color");
let selectBackgroud = "#FFFCFB";
for (let i = 0; i < noteColor.length; i++) {
  noteColor[i].addEventListener("click", function (event) {
    selectBackgroud = event.target.style.backgroundColor;
    noteInput.style.backgroundColor = selectBackgroud;
  });
  
}
