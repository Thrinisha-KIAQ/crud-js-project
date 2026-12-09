let users = [];
let editId = null;

const API = "https://jsonplaceholder.typicode.com/users";

async function getUsers() {

    const response = await fetch(API);
    users = await response.json();

    displayUsers();
}

function displayUsers() {

    const table = document.getElementById("employeeTable");
    table.innerHTML = "";

    users.forEach(user => {

        table.innerHTML += `
        <tr class="border-b">
            <td class="p-3">${user.id}</td>
            <td class="p-3">${user.name}</td>
            <td class="p-3">${user.email}</td>
            <td class="p-3">${user.phone}</td>
            <td class="p-3">
                <button onclick="edit(${user.id})"
                class="bg-blue-500 text-white px-3 py-1 rounded">
                    Edit
                </button>

                <button onclick="deleteUser(${user.id})"
                class="bg-red-500 text-white px-3 py-1 rounded">
                    Delete
                </button>
            </td>
        </tr>`;
    });
}

async function saveEmployee() {

    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        position: document.getElementById("position").value
    };

    if (!user.name || !user.email || !user.phone || !user.position) {
        alert("Please fill all fields");
        return;
    }

    let response;

    if (editId === null) {

        response = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });

        if (!response.ok) {
            alert("Failed to add employee");
            return;
        }

        const data = await response.json();
        const lastId = users.length > 0 ? users[users.length - 1].id : 0;
        const newId = lastId + 1;
        console.log(newId);
        users.push({ ...user, id: newId });

    } else {

        response = await fetch(API + "/" + editId, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });

        if (!response.ok) {
            alert("Failed to update employee");
            return;
        }

        users = users.map(u =>
            u.id === editId ? { ...user, id: editId } : u
        );


        editId = null;
    }

    clearForm();
    displayUsers();
}

function edit(id) {

    const user = users.find(u => u.id === id);

    document.getElementById("name").value = user.name;
    document.getElementById("email").value = user.email;
    document.getElementById("phone").value = user.phone;
    document.getElementById("position").value = user.position || "";

    editId = id;

    document.getElementById("saveBtn").innerText = "Update Employee";
}

async function deleteUser(id) {


    const response = await fetch(API + "/" + id, {
        method: "DELETE"
    });

    if (!response.ok) {
        alert("Failed to delete employee");
        return;
    }

    users = users.filter(user => user.id !== id);

    displayUsers();

}

function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("position").value = "";

    editId = null;

    document.getElementById("saveBtn").innerText = "Add Employee";
}

getUsers();