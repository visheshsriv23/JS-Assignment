let list = document.getElementsByTagName("li");
for(let i=0; i<list.length; i++){
    let span = document.createElement("SPAN");
    let txt = document.createTextNode("X");
    span.className = "close";
    span.appendChild(txt);
    list[i].appendChild(span);
}

let close = document.getElementsByClassName("close");
for(let i=0; i<close.length; i++){
    close[i].onclick = function(){
        let div = this.parentElement;
        div.style.display = "none";
    }
}

let check = document.querySelector('ul');
check.addEventListener('click', function(val){
    if(val.target.tagName === 'LI'){
        val.target.classList.toggle('checked');
    }
    else if(val.target.parentElement.tagName === 'LI'){
        val.target.parentElement.classList.toggle('checked');
    }
 }, false);

function newElement(){
    let li = document.createElement("li");
    let input = document.getElementById("myInput").value;
    let cat = document.getElementById("category").value;
    if(input.trim() === ''){
        alert("You must write a task description!");
        return;
    }
    if(cat.trim() === ''){
        alert("You must write a category!");
        return;
    }
    let text = document.createElement("span");
    text.className = "task";
    text.appendChild(document.createTextNode(input));
    li.appendChild(text);
    let badge = document.createElement("span");
    badge.className = "cat";
    badge.appendChild(document.createTextNode(cat));
    li.appendChild(badge);
    document.getElementById("myUL").appendChild(li);

    let span = document.createElement("span");
    let txt = document.createTextNode("X");
    span.className = "close";
    span.appendChild(txt);
    span.onclick = function(){
        li.remove();
    }
    li.appendChild(span);

    // span.onclick = function(){
    //     let div = this.parentElement;
    //     div.style.display = none;
    // }
    document.getElementById("myUL").appendChild(li);
    document.getElementById("myInput").value = "";
    document.getElementById("category").selectedIndex = 0;
}
