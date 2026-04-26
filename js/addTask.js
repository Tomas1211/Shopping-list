import { state } from "./state.js"
import { render } from "./render.js"

export function addTask(vstup) {
    if (vstup.value === "") return
    
    state.polozky.push( { text: vstup.value, kupene: false } )
    
    render()
    
    vstup.value = ""
}