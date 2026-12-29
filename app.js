const form = document.getElementById('form');
const input = document.getElementById('text');
const list = document.getElementById('list');
const message = document.getElementById('message');
const emptyState = document.getElementById('empty-state');
const taskCount = document.getElementById('task-count');

const STORAGE_KEY = 'practice-tasks';
let tasks = loadTasks();

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const saved = JSON.parse(raw);
    if (!Array.isArray(saved)) {
      return [];
    }

    return saved
      .filter(item => typeof item === 'string')
      .map(item => item.trim())
      .filter(item => item.length > 0);
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    setMessage('Unable to save tasks in this browser storage.', 'error');
    return false;
  }
}

function setMessage(text, type = '') {
  message.textContent = text;
  message.className = 'status-message';
  if (type === 'error') {
    message.classList.add('status-message--error');
  } else if (type === 'success') {
    message.classList.add('status-message--success');
  }
}

function updateSummary() {
  const count = tasks.length;
  taskCount.textContent = count === 1 ? '1 task' : `${count} tasks`;
  emptyState.hidden = count > 0;
  list.hidden = count === 0;
}

function render() {
  list.replaceChildren();

  tasks.forEach((text, index) => {
    const row = document.createElement('li');
    row.className = 'task-item';

    const label = document.createElement('span');
    label.className = 'task-text';
    label.textContent = text;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn-delete';
    button.textContent = 'Delete';
    button.setAttribute('aria-label', `Delete task: ${text}`);
    button.onclick = () => {
      tasks.splice(index, 1);
      input.removeAttribute('aria-invalid');
      const savedOk = save();
      render();
      if (savedOk) {
        setMessage('Task deleted.', 'success');
      }
      input.focus();
    };

    row.append(label, button);
    list.append(row);
  });

  updateSummary();
}

input.addEventListener('input', () => {
  if (input.getAttribute('aria-invalid') === 'true' && input.value.trim().length > 0) {
    input.removeAttribute('aria-invalid');
    setMessage('');
  }
});

form.onsubmit = event => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    input.setAttribute('aria-invalid', 'true');
    setMessage('Please enter a task description before adding.', 'error');
    input.focus();
    return;
  }

  input.removeAttribute('aria-invalid');
  tasks.push(text);
  const savedOk = save();
  render();
  input.value = '';
  input.focus();

  if (savedOk) {
    setMessage('Task added.', 'success');
  }
};

render();
