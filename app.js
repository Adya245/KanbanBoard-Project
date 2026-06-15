const addBtn = document.getElementById('btn')
const input = document.getElementById('ip')
const first = document.getElementById('one')
const allContainers = document.getElementsByClassName('abc')


window.addEventListener("keydown", (e) => {
    if(e.key == "Enter")
    {
        addBtn.click()
    }
})

addBtn.addEventListener("click", () => {

    if(!input.value){
        alert('Enter Text')
        return
    }
    const card = document.createElement("article")
    card.innerText = input.value

    first.append(card)

    card.style.backgroundColor = "#7288AE"
    card.style.fontSize = "25px"
    card.style.padding = "10px"
    card.style.margin = "10px"
    card.style.borderRadius = "10px"
    card.style.border = "5px solid red"
    card.style.cursor = "pointer"

    card.id = Date.now()
    card.draggable = 'true'
    
    input.value = ""
    input.focus()

})


for(let item of allContainers)
{
    item.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("value", e.target.id)
    })

    item.addEventListener("dragover", (e) => {
        e.preventDefault()
    })

    item.addEventListener("drop", (e) => {
        e.preventDefault()

        const id = e.dataTransfer.getData("value")
        const card = document.getElementById(id)

        if(e.target.id == "one")
        {
            card.style.border = "5px solid red"
        }
        else if(e.target.id == "two")
        {
            card.style.border = "5px solid yellow"
        }
        else if(e.target.id == "three")
        {
            card.style.border = "5px solid green"
        }

        e.target.tagName != "ARTICLE" && e.target.append(card)
        
    })
}

