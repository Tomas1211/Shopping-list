import { render } from "./render.js"
import { addTask } from "./addTask.js"

const vstup = document.querySelector("#vstup")
const tlacidlo = document.querySelector("#tlacidlo")

render()

tlacidlo.addEventListener("click", () => addTask(vstup))
vstup.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask(vstup)
    }
})

