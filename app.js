const add = document.querySelector('#add');
// for insert dom
add.addEventListener('click', function(){
    if(document.querySelector('#newtask input').value.length === 0){
        alert('please enter a value')
    }else {
        document.querySelector('#tasks').innerHTML += `
        <div class="task"> 
            <span id="taskname">${document.querySelector('#newtask input').value} </span>

            <button class="delete">Delete</button>
        </div>
        `;
    }
    // delete dom
var current_tasks = document.querySelectorAll('.delete');
console.log(current_tasks)
for(var i=0; i<current_tasks.length; i++){
    current_tasks[i].onclick = function() {
        this.parentNode.remove();
    }
}

})

