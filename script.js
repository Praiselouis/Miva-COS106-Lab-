document.addEventListener('DOMContentLoaded', function() {
    let tasks = [];
    const taskInput = document.getElementById('taskfield');
    const addTaskBtn = document.getElementById('addbtn');
    const taskList = document.getElementById('taskContainer');

    if (addTaskBtn && taskInput && taskList) {
        addTaskBtn.addEventListener('click', function() {
            const taskText = taskInput.value.trim();
            
            if (taskText !== "") {
                tasks.push(taskText);
                renderTasks();
                taskInput.value = "";
            } else {
                alert("Please type a task first!");
            }
        });

        function renderTasks() {
            taskList.innerHTML = "";
            for (let i = 0; i < tasks.length; i++) {
                const li = document.createElement('li');
                li.className = 'task-item';
                
                const textSpan = document.createElement('span');
                textSpan.innerText = tasks[i];
                
                textSpan.addEventListener('click', function() {
                    textSpan.classList.toggle('completed');
                });
                
                const deleteBtn = document.createElement('button');
                deleteBtn.innerText = '❌';
                deleteBtn.className = 'delete-btn';
                
                deleteBtn.addEventListener('click', function() {
                    tasks.splice(i, 1);
                    renderTasks();
                });
                
                li.appendChild(textSpan);
                li.appendChild(deleteBtn);
                taskList.appendChild(li);
            }
        }
    }

    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const name = document.getElementById('userName').value.trim();
            const email = document.getElementById('userEmail').value.trim();
            const phone = document.getElementById('userPhone').value.trim();
            const message = document.getElementById('userMessage').value.trim();

            if (name === "" || email === "" || phone === "" || message === "") {
                alert("Please fill in all required fields!");
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert("Please enter a valid email address!");
                return;
            }

            const phoneRegex = /^[0-9]+$/;
            if (!phoneRegex.test(phone)) {
                alert("Phone number must contain only digits!");
                return;
            }

            alert(`Thank you, ${name}! Your message has been sent successfully.`);
            
            contactForm.reset();
        });
    }
});