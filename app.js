const add = document.querySelector('#add');
// for insert dom
add.addEventListener('click', function(){
    if(document.querySelector('#newtask input').value.length === 0){
        alert('please enter a value')
    }else {
        document.querySelector('#tasks').innerHTML += `
        <div class="task"> 
            <span id="taskname">${document.querySelector('#newtask input').value} </span>

            <button class="delete">X</button>
        </div>
        `;
        document.querySelector('#newtask input').value = '';
    }
    // delete dom
var current_tasks = document.querySelectorAll('.delete');

for(var i=0; i<current_tasks.length; i++){
    current_tasks[i].onclick = function() {
        this.parentNode.remove();
    }
}
// complete task
var tasklist = document.querySelectorAll('.task');
for(var i=0; i<tasklist.length; i++){
    tasklist[i].onclick = function() {
        this.classList.toggle('completed')
    }
}
})

