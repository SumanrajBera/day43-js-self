let target = null;
let input = document.querySelector("#task")
let btn = document.querySelector(".create")
let fields = document.querySelectorAll("div[class*='field']");

// function createCard() {
//     const card = document.createElement("div");
//     card.className = "card";
//     card.draggable = true;

//     const p = document.createElement("p");
//     p.textContent = input.value;

//     card.appendChild(p);
//     fields[0].appendChild(card);
// }

// btn.addEventListener("click", createCard)

// for (let field of fields) {
//     field.addEventListener("dragstart", function (e) {
//         target = e.target;
//     })

//     field.addEventListener("dragover", function (e) {
//         e.preventDefault()
//     })

//     field.addEventListener("drop", function () {
//         field.appendChild(target)
//     })
// }


const dragnDrop = {
    target: null,
    init: function () {
        btn.addEventListener("click", this.createCard);

        for (let field of fields) {
            field.addEventListener("dragstart", function (e) {
                target = e.target;
            })

            field.addEventListener("dragover", function (e) {
                e.preventDefault()
            })

            field.addEventListener("drop", function () {
                if(target.draggable === true) field.appendChild(target)
            })
        }
    },
    createCard: function () {
        const card = document.createElement("div");
        card.className = "card";
        card.draggable = true;

        const p = document.createElement("p");
        p.textContent = input.value;

        input.value = "";

        card.appendChild(p);
        fields[0].appendChild(card);
    },
}

dragnDrop.init()