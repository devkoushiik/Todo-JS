const add = document.querySelector('#add');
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
})