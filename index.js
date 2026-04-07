const body = document.body
const main = document.querySelector("main")
const list = document.getElementById("listBox")
const backgrounColorBtn = document.getElementsByClassName("bg-btn")
const fontColorBtn = document.getElementsByClassName("font-btn")
const showBtnBox = document.getElementById("show-btn-box")
const fillUpContainer = document.getElementById("fillUpContainer")

let i = 1;

const taskNameInput = document.getElementById("task-name-input")

taskNameInput.placeholder = `task ${i}`


Array.from(backgrounColorBtn).forEach( btn =>{
    btn.addEventListener("click", ()=>{
        Array.from(backgrounColorBtn).forEach( radio =>{
            radio.style.transform = "scale(1)"
        })
        btn.style.transform = "scale(1.15)"
    })
})

Array.from(fontColorBtn).forEach( btn =>{
    btn.addEventListener("click", ()=>{
        Array.from(fontColorBtn).forEach( radio =>{
            radio.style.transform = "scale(1)"
        })
        btn.style.transform = "scale(1.15)"
    })
})
function showFillUp(){
    fillUpContainer.style.display = "flex"
}

function create(){
    const taskDetails = document.getElementById("real-task")
    const taskBgColor = document.querySelector('input[name="bgColor"]:checked')
    const taskFontColor = document.querySelector('input[name="fColor"]:checked')

    if(taskDetails.value !== ""){
        let taskBox = document.createElement("div")
        let checkButton = document.createElement("div")
        let task = document.createElement("h1")
        let taskLabel = document.createElement("h3")
        let taskSetting = document.createElement("div")
        let DeleteTask = document.createElement("button")
        let taskImportant = document.createElement("button")
        let taskDone = false
        let holdTime = null
        
        task.classList = "task"
        taskBox.className = "taskBox"
        checkButton.classList = "checkButton"
        checkButton.innerHTML = `<svg class="check-Svg" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#75FB4C"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>`
        taskLabel.classList = "task-Label"
        taskSetting.classList = "task-setting"
        DeleteTask.textContent = "Delete"
        taskImportant.textContent = "Make it important"
        taskSetting.append(DeleteTask)
        taskSetting.append(taskImportant)
        taskBox.append(task)
        taskBox.append(checkButton)
        taskBox.append(taskLabel)
        taskBox.append(taskSetting)
        list.append(taskBox)
        
        taskNameInput.value === ""? taskLabel.textContent = `task ${i}` : taskLabel.textContent = taskNameInput.value
        task.textContent = taskDetails.value
        taskBox.style.backgroundColor = `${taskBgColor.value}`
        task.style.color = `${taskFontColor.value}`

        checkButton.addEventListener("click", ()=>{
            if(!taskDone){
                taskDone = true
                checkButton.style.transform = "scaleY(0)"
                setTimeout(()=>{
                    checkButton.style.border = "none"
                    checkButton.style.transform = "scaleY(1)"
                    checkButton.querySelector("svg").style.transform = "scale(1)"
                }, 200)
            } else {
                taskDone = false
                checkButton.querySelector("svg").style.transform = "scale(0)"
                checkButton.style.transform = "scaleY(0)"
                setTimeout(()=>{
                    checkButton.style.border = "2px solid"
                    checkButton.style.transform = "scaleY(1)"
                }, 200)
            }
            
        }) 
        i++
        taskNameInput.placeholder = `task ${i}`
        task.addEventListener("touchstart", (event)=>{
            console.log("held for at least 2s")
            holdTime = setTimeout(()=>{
                const touch = event.touches[0]
                const rect = task.getBoundingClientRect();

                taskSetting.style.left = (touch.clientX - rect.left) + "px";
                taskSetting.style.top = (touch.clientY - rect.top) + "px";
                taskSetting.style.display = "flex";
            }, 1300)
        })
        task.addEventListener("touchend", ()=>{
            clearTimeout(holdTime)
        })

        body.addEventListener("touchstart", (event)=>{
            if(!taskSetting.contains(event.target)){
                taskSetting.style.display = "none"
            }
        })
        taskNameInput.value = ""
        taskDetails.value = ""

        taskDetails.style.outlineColor = "black"
        taskDetails.style.borderColor = "black"

        document.querySelector('input[value="white"]').checked = true
        document.querySelector('input[value="black"]').checked = true
        Array.from(backgrounColorBtn).forEach( btn =>{
            btn.style.transform = "scale(1)"
        })
        Array.from(fontColorBtn).forEach( btn =>{
            btn.style.transform = "scale(1)"            
        })
        document.getElementById("font-color-1").style.transform = "scale(1.15)" 
        document.getElementById("bg-color-1").style.transform = "scale(1.15)" 
        document.getElementById("details-sign").style.color = "black"

        fillUpContainer.style.display = "none"
    } else{
        taskDetails.style.outlineColor = "red"
        taskDetails.style.borderColor = "red"
        document.getElementById("details-sign").style.color = "red"
        taskDetails.focus()
    }

} 
const menuButton = document.getElementById("menuButton")
let menuClicked = false
const menu = document.getElementById("menu")

menuButton.addEventListener("click", ()=>{
    if(!menuClicked){
        menu.style.display = "block"
        menuClicked = true
    } else{
        menu.style.display = "none"
        menuClicked = false 
    }
})
body.addEventListener("touchstart", (event)=>{
    if(!menu.contains(event.target) && !menuButton.contains(event.target)){
        menu.style.display = "none"
        menuClicked = false
    }
})
body.addEventListener("click", event =>{
    if(!fillUpContainer.contains(event.target) && !showBtnBox.contains(event.target)){
        fillUpContainer.style.display = "none"
    }
})
