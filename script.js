let todoListArray = [
            { task: "Wake up time", time: "7AM" },
            { task: "Breakfast time", time: "9AM" },
            { task: "Reading time", time: "10AM" },
        ];

    let currentEditIndex = -1; 

    function display() {
        const refElem = document.getElementById("ref");
        if (todoListArray.length === 0) {
            refElem.innerHTML = "<p class='text-center text-muted'>No tasks yet. Add one above!</p>";
            return;
        }

        let rows = "";
        todoListArray.forEach((item, index) => {
            rows += `
                <tr>
                    <td>${item.task}</td>
                    <td>${item.time}</td>
                    <td>
                        <button class="btn btn-danger btn-sm" onclick="deleteTask(${index})">Delete</button>
                    </td>
                    <td>
                        <button class="btn btn-warning btn-sm text-white" onclick="prepareEdit(${index})">Edit</button>
                    </td>
                </tr>`;
        });

        const table = `
            <table class="table table-striped table-hover">
                <thead class="table-dark">
                    <tr>
                        <th>Task</th>
                        <th>Time</th>
                        <th>Actions</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    ${rows}
                </tbody>
            </table>`;
        
        refElem.innerHTML = table;
    }

    function deleteTask(index) {
        if (confirm("Are you sure you want to delete this task?")) {
            todoListArray.splice(index, 1);
            display();
        }
    }

    function prepareEdit(index) {
        currentEditIndex = index;
        const task = todoListArray[index];
        document.getElementById("editTaskTB").value = task.task;
        document.getElementById("editTimeTB").value = task.time;

        const modal = new bootstrap.Modal(document.getElementById('exampleModal'));
        modal.show();
    }

    function saveEdit() {
        const taskInput = document.getElementById("editTaskTB");
        const timeInput = document.getElementById("editTimeTB");

        if (!taskInput.value.trim() || !timeInput.value.trim()) {
            alert("Please fill both task and time.");
            return;
        }

        todoListArray[currentEditIndex] = {
            task: taskInput.value.trim(),
            time: timeInput.value.trim()
        };
        display();
    }

    // Event Listeners
    document.getElementById("todoForm").addEventListener("submit", function(e) {
        e.preventDefault();
        const task = document.getElementById("task").value.trim();
        const time = document.getElementById("time").value.trim();

        if (!task || !time) {
            alert("Please enter both task and time.");
            return;
        }

        todoListArray.push({ task, time });
        this.reset(); 
        display();
    });

    document.getElementById("saveBtn").addEventListener("click", saveEdit);

    // Initial display
    display();