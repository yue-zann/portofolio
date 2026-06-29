const statusElement = document.getElementById("typing-status");

const statusList = [
    "💻 Coding...",
    "🚀 Deploying VPS...",
    "⚡ Building Projects...",
    "🤖 Creating Automation...",
    "🌐 Learning New Technologies..."
];

let current = 0;

function changeStatus() {

    statusElement.style.opacity = 0;

    setTimeout(() => {

        statusElement.textContent = statusList[current];

        statusElement.style.opacity = 1;

        current++;

        if(current >= statusList.length){
            current = 0;
        }

    },300);

}

changeStatus();

setInterval(changeStatus,2500);