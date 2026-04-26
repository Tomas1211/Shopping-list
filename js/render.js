import { state } from "./state.js"

const pocet = document.querySelector("#pocet")
const zoznam = document.querySelector("#zoznam")

export function render() {
    zoznam.innerHTML = ""

    state.polozky.forEach((polozka, index) => {
        const li = document.createElement("li")
        li.textContent = polozka.text

        const deleteBtn = document.createElement("button")
        deleteBtn.textContent = "❌"

        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation()
            state.polozky.splice(index, 1)
            render()
        })

        li.appendChild(deleteBtn)

        if (polozka.kupene) {
            li.classList.add("kupene")
        }

        li.addEventListener("click", () => {
            polozka.kupene = !polozka.kupene
            render()
        })

        zoznam.appendChild(li)

    })

    pocet.textContent = `Počet položiek: ${state.polozky.length}`
}