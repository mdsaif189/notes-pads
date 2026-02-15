// let main = document.querySelector("#main");
// let btn = document.querySelector("#btn");

// function savenotes() {
//   let notes = document.querySelectorAll(".div textarea");
//   console.log(notes);
//   let data = [];
//   notes.forEach((note) => {
//     data.push(note.value);
//   });
//   localStorage.setItem("notes", JSON.stringify(data));
// }

// btn.addEventListener("click", () => {
//   addnotes();
// });

// function addnotes() {
//   const div = document.createElement("div");
//   div.classList.add("note");
//   div.innerHTML = `<div class="tool">
//                 <i id="save" class="far fa-save"></i>
//                <i id="del" class="fas fa-trash"></i>

//             </div>
//             <textarea placeholder="Write Your Notes here........"></textarea>
//     `;

//   div.querySelector("#del").addEventListener("click", () => {
//     div.remove();
//     savenotes();
//   });

//   div.querySelector("#save").addEventListener("click", () => {
//     savenotes();
//   });

//   main.appendChild(div);
//   savenotes();
// }
const Btn = document.querySelector("#btn");
const main = document.querySelector("#main");
Btn.addEventListener("click", function () {
  addNote();
});
const saveNotes = () => {
  const notes = document.querySelectorAll(".note textarea");
  console.log(notes);
  const data = [];
  notes.forEach((note) => {
    data.push(note.value);
  });
  // console.log(data)
  if (data.length === 0) {
    localStorage.removeItem("notes");
  } else {
    localStorage.setItem("notes", JSON.stringify(data));
  }
};

//  <div class="note">
// <div class="tool">
//     <i class="fas fa-save"></i>
//     <i class="fas fa-trash"></i>
// </div>
// <textarea></textarea>
// </div>

const addNote = (text = "") => {
  const note = document.createElement("div");
  note.classList.add("note");
  note.innerHTML = `
    <div class="tool">
                <i id="save" class="far fa-save"></i>
               <i id="del" class="fas fa-trash"></i>

            </div>
            <textarea placeholder="Write Your Notes here........"></textarea>
    `;

  note.querySelector("#del").addEventListener("click", () => {
    note.remove();
    saveNotes();
  });

  note.querySelector("#save").addEventListener("click", () => {
    saveNotes();
  });
  note.querySelector("textarea").addEventListener("focusout", function () {
    saveNotes();
  });
  main.appendChild(note);
  saveNotes();
};

(function () {
  const lsNotes = JSON.parse(localStorage.getItem("notes"));
  if (lsNotes === null) {
    addNote();
  } else {
    lsNotes.forEach((lsNote) => {
      addNote(lsNote);
    });
  }
})();
