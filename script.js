
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const trophyCounter = document.getElementById("trophyCounter");
const messageBox = document.getElementById("messageBox");
const date = document.getElementById("date");

let trophies = parseInt(localStorage.getItem("trophies")) || 0;
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const messages = [

"⭐ Bien hecho",
"🧡 Tan lindo trabajando",
"❤️ Te amo",
"📖 Perfecto en mis libros jsjsjs",
"🤍 Te quiero",
"💪 Tú puedes",
"⚖️ El mejor abogado",
"🥹 Te quiero mucho mucho mucho",
"😴 Vaya a descansar",
"🌙 Vaya a dormir",
"😌 Soy la mejor. Att: Belén",
"🌼 Orgullosa de vos",
"📖 1 Corintios 13:4-8",
"🍽️ ¿Ya comió?",
"🫂 Te extraño",
"💭 Pensando en vos",
"🎉 Una tarea menos",
"👑 El mejor de todos",
"🍊 Un pasito más",
"✨ Qué orgullosa me pone verte avanzar",
"☀️ Espero que hoy también sonriás",
"💧 Acordate de tomar agua",
"📚 El futuro licenciado puede con todo",
"🍮 Pumpum Purin estaría orgulloso",
"🏆 +13 copas bien ganadas",
"🤍 Gracias por esforzarte tanto",
"🍀 Hoy también vas muy bien",
"🌙 Descansar también es avanzar"

];

function showTrophies(){

    trophyCounter.textContent = `🏆 Copas: ${trophies}`;

}
function showDate(){

    const today = new Date();


    const options = {
        weekday:"long",
        day:"numeric",
        month:"long"
    };


    date.textContent = 
    "📅 " + today.toLocaleDateString("es-ES", options);

}
function showRandomMessage(){

    const randomIndex = Math.floor(Math.random() * messages.length);

    messageBox.textContent = messages[randomIndex];

    messageBox.classList.add("show");

    setTimeout(() => {

        messageBox.classList.remove("show");

    },3000);

}

function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function showTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `<span>${task.text}</span>`;



        li.addEventListener("click",()=>{

            
            trophies += 13;

            localStorage.setItem("trophies", trophies);

            
            showRandomMessage();

            
            tasks.splice(index,1);

            saveTasks();

            showTasks();

            showTrophies();

        });


        taskList.appendChild(li);

    });

}

addButton.addEventListener("click",()=>{

    let taskText = taskInput.value.trim();

    if(taskText === "") return;


    tasks.push({

        text: taskText

    });

    saveTasks();

    showTasks();

    taskInput.value = "";

});

showTasks();
showTrophies();
showDate();