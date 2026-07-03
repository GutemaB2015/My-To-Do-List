const inputBox = document.getElementById('input-box');
const addTask = document.getElementById('addBtn');
const listContainer = document.querySelector('.list-container');
const toggleImg = document.getElementById('checkBox-img');


addTask.addEventListener('click', () => {
    let inputText = inputBox.value
    if (inputBox.value === "") {
        alert('Please write a task');
        return;
    }
        let li = document.createElement('li');
            li.innerHTML = `<img src="Images/checkbox.png" class="checkBox-img">${inputText} <i class="delBtn fa-solid fa-trash" style="color: rgb(175, 28, 60);" delBtn></i>`;
                listContainer.appendChild(li);
                inputBox.value = "";

});

listContainer.addEventListener('click', function (e) {
    if (e.target.closest(".delBtn")) {
        e.target.closest('li').remove();
        return;
    }
    if (e.target.classList.contains('checkBox-img')) {

        let image = e.target;
        let li = e.target.closest('li');
        if (image.src.includes('checkbox')) {
            image.src = "Images/circle.png";
            li.style.textDecoration = 'line-through';
        } else {
            image.src = "Images/checkbox.png";
            li.style.textDecoration = 'none';
        }
    }

});