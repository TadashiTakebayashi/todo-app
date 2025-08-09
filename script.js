// DOMContentLoaded イベントで初期化
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');

    // ローカルストレージからデータを取得
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // タスクを保存する関数
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // タスクを描画する関数
    function renderTodos() {
        list.innerHTML = '';
        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            const span = document.createElement('span');
            span.textContent = todo.text;
            // 完了している場合はスタイルを追加
            if (todo.completed) {
                li.classList.add('completed');
            }
            // タスクのクリックで完了・未完了を切り替え
            span.addEventListener('click', () => {
                todos[index].completed = !todos[index].completed;
                saveTodos();
                renderTodos();
            });
            // 削除ボタン
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '削除';
            deleteBtn.addEventListener('click', () => {
                todos.splice(index, 1);
                saveTodos();
                renderTodos();
            });
            // 要素を組み立てる
            li.appendChild(span);
            li.appendChild(deleteBtn);
            list.appendChild(li);
        });
    }

    // フォーム送信時の処理
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (text !== '') {
            todos.push({ text: text, completed: false });
            saveTodos();
            renderTodos();
            input.value = '';
        }
    });

    // 初期描画
    renderTodos();
});