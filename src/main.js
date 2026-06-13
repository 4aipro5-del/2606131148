import './styles/index.css';
import './styles/auth.css';
import './styles/todo.css';
import { setupAuth, loginAsTeacher, signupAsStudent, logout } from './auth.js';
import { getTodos, addTodo, updateTodo, deleteTodo } from './todo.js';

const appDiv = document.querySelector('#app');

async function renderTodoUI(user) {
    appDiv.innerHTML = `
        <div class="todo-container">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h1>할 일 목록</h1>
                <button id="logoutBtn">로그아웃</button>
            </div>
            <p>환영합니다, ${user.email}님!</p>
            
            <form id="addTodoForm" style="display: flex; gap: 10px; margin-bottom: 20px; flex-direction: row;">
                <input type="text" id="newTodoInput" placeholder="새로운 할 일 입력..." required style="flex: 1;" />
                <button type="submit">추가</button>
            </form>

            <ul class="todo-list" id="todoList"></ul>
        </div>
    `;

    document.getElementById('logoutBtn').addEventListener('click', async () => {
        try {
            await logout();
        } catch (error) {
            alert('로그아웃 실패: ' + error.message);
        }
    });

    document.getElementById('addTodoForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = document.getElementById('newTodoInput');
        const task = input.value;
        try {
            await addTodo(user.uid, task);
            input.value = '';
            loadTodos(user.uid);
        } catch (error) {
            alert('추가 실패: ' + error.message);
        }
    });

    loadTodos(user.uid);
}

async function loadTodos(userId) {
    try {
        const todos = await getTodos(userId);
        const todoList = document.getElementById('todoList');
        if (!todoList) return;
        
        todoList.innerHTML = '';
        todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <input type="checkbox" ${todo.completed ? 'checked' : ''} class="toggle-todo" data-id="${todo.id}">
                    <span>${todo.task}</span>
                </div>
                <button class="delete-todo" data-id="${todo.id}" style="background-color: #ef4444; padding: 0.5rem;">삭제</button>
            `;
            todoList.appendChild(li);
        });

        // Attach event listeners for toggle and delete
        document.querySelectorAll('.toggle-todo').forEach(checkbox => {
            checkbox.addEventListener('change', async (e) => {
                const id = e.target.getAttribute('data-id');
                const completed = e.target.checked;
                await updateTodo(id, { completed });
                loadTodos(userId);
            });
        });

        document.querySelectorAll('.delete-todo').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                await deleteTodo(id);
                loadTodos(userId);
            });
        });
    } catch (error) {
        console.error('할 일 목록 불러오기 실패:', error);
    }
}

function renderAuthUI() {
    appDiv.innerHTML = `
        <div class="auth-container">
            <h2>로그인 / 회원가입</h2>
            <div class="forms">
                <form id="teacherLogin">
                    <h3>교사 로그인</h3>
                    <input type="email" id="tEmail" placeholder="이메일" required />
                    <input type="password" id="tPassword" placeholder="비밀번호" required />
                    <button type="submit">로그인</button>
                </form>
                <form id="studentSignup">
                    <h3>학생 회원가입</h3>
                    <input type="email" id="sEmail" placeholder="이메일" required />
                    <input type="password" id="sPassword" placeholder="비밀번호" required />
                    <button type="submit">가입하기</button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('teacherLogin').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('tEmail').value;
        const password = document.getElementById('tPassword').value;
        try {
            await loginAsTeacher(email, password);
        } catch (error) {
            alert('로그인 실패: ' + error.message);
        }
    });

    document.getElementById('studentSignup').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('sEmail').value;
        const password = document.getElementById('sPassword').value;
        try {
            await signupAsStudent(email, password);
        } catch (error) {
            alert('회원가입 실패: ' + error.message);
        }
    });
}

setupAuth((user) => {
    if (user) {
        renderTodoUI(user);
    } else {
        renderAuthUI();
    }
});
