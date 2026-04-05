document.getElementById("btn").onclick = function() {
    let more = document.getElementById("more");
    more.style.display = (more.style.display === "none") ? "block" : "none";
}


document.getElementById("add").onclick = function() {
    let skill = prompt("Enter a new skill:");
    if(skill) {
        let li = document.createElement("li");
        li.textContent = skill;
        document.getElementById("list").appendChild(li);
    }
}


document.getElementById("search").onkeyup = function() {
    let value = this.value.toLowerCase();
    document.querySelectorAll("#proj li").forEach(function(item){
        item.style.display = item.textContent.toLowerCase().includes(value) ? "list-item" : "none";
    });
}