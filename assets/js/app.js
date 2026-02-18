const cl = console.log;

const TodoForm = document.getElementById('TodoForm');
const TodoItem = document.getElementById('TodoItem');
const todoContainer = document.getElementById('todoContainer');
const addtodobtn = document.getElementById('addtodobtn');
const updatetodobtn = document.getElementById('updatetodobtn');


// Snackbar function
function snackbar(msg, iconvalue){
    Swal.fire({
        title : msg,
        icon: iconvalue,
        timer : 2000,
        showConfirmButton : false
    });
}


// =======================
// LocalStorage Get
// =======================
let todoarr = localStorage.getItem('todoarr')
            ? JSON.parse(localStorage.getItem('todoarr'))
            : [];


// =======================
// CREATE / READ
// =======================
function createLists(arr){

    if(arr.length === 0){
        todoContainer.innerHTML = `<p class="text-center">No Todo Added Yet</p>`;
        return;
    }

    let result = `<ul class="list-group">`;

    arr.forEach(ele => {

        result += `
            <li id="${ele.todoId}" 
                class="list-group-item d-flex justify-content-between align-items-center">

                <strong>${ele.todoItem}</strong>

                <div>
                    <i onclick="OnEdit(this)" 
                       class="fa-solid fa-pen-to-square fa-2x text-success me-3" 
                       role="button"></i>

                    <i onclick="OnRemove(this)" 
                       class="fa-solid fa-trash fa-2x text-danger" 
                       role="button"></i>
                </div>

            </li>
        `;
    });

    result += `</ul>`;

    todoContainer.innerHTML = result;
}

createLists(todoarr);


// =======================
// ADD TODO
// =======================
function ontodosubmit(eve){

    eve.preventDefault();

    let inputValue = TodoItem.value.trim();

    if(inputValue === ""){
        snackbar("Please Enter Todo Item", "warning");
        return;
    }

    let todo_obj = {

        todoItem : inputValue,
        todoId : Date.now().toString()
    };

    todoarr.push(todo_obj);

    localStorage.setItem('todoarr', JSON.stringify(todoarr));

    TodoForm.reset();

    createLists(todoarr);

    snackbar(`"${todo_obj.todoItem}" Added Successfully`, "success");
}


// =======================
// REMOVE TODO
// =======================
function OnRemove(ele){

    let REMOVE_ID = ele.closest('li').id;

    let confirmDelete = confirm("Are you sure you want to delete?");

    if(!confirmDelete) return;

    let index = todoarr.findIndex(t => t.todoId === REMOVE_ID);

    todoarr.splice(index, 1);

    localStorage.setItem('todoarr', JSON.stringify(todoarr));

    createLists(todoarr);

    snackbar("Todo Deleted Successfully", "success");
}


// =======================
// EDIT TODO
// =======================
function OnEdit(ele){

    let EDIT_ID = ele.closest('li').id;

    localStorage.setItem('EDIT_ID', EDIT_ID);

    let EDIT_OBJ = todoarr.find(t => t.todoId === EDIT_ID);

    TodoItem.value = EDIT_OBJ.todoItem;

    addtodobtn.classList.add('d-none');
    updatetodobtn.classList.remove('d-none');
}


// =======================
// UPDATE TODO
// =======================
function ontodoupdate(){

    let UPDATED_ID = localStorage.getItem('EDIT_ID');

    let updatedValue = TodoItem.value.trim();

    if(updatedValue === ""){
        snackbar("Please Enter Todo Item", "warning");
        return;
    }

    let index = todoarr.findIndex(t => t.todoId === UPDATED_ID);

    todoarr[index].todoItem = updatedValue;

    localStorage.setItem('todoarr', JSON.stringify(todoarr));

    localStorage.removeItem('EDIT_ID');

    TodoForm.reset();

    createLists(todoarr);

    addtodobtn.classList.remove('d-none');
    updatetodobtn.classList.add('d-none');

    snackbar("Todo Updated Successfully", "success");
}


// =======================
// EVENT LISTENERS
// =======================
TodoForm.addEventListener('submit', ontodosubmit);

updatetodobtn.addEventListener('click', ontodoupdate);
