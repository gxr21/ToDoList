function app() {
  const input = document.querySelector('.inputtask');
  const addButton = document.getElementById('addbutton');
  const list = document.getElementById('listtask');
  const clearButton = document.getElementById('clearbutton');
  let items = [];

  const render = () => {
    list.innerHTML = '';
    items.forEach((item, index) => {
      const li = document.createElement('li');
      li.classList.add('list-group-item');
      li.innerHTML = `
        <span class="task">${item}</span>
        <button class="btn btn-danger float-end delete" data-index="${index}">Delete</button>
      `;
      list.appendChild(li);
    });
  };

  addButton.addEventListener('click', () => {
    const task = input.value.trim();
    if (task !== '') {
      items.push(task);
      input.value = '';
      render();
    }
  });

  list.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
      const index = e.target.getAttribute('data-index');
      items.splice(index, 1);
      render();
    }
  });

  clearButton.addEventListener('click', () => {
    items = [];
    render();
  });
  const MemmoryTask = localStorage.getItem('tasks');
  if (MemmoryTask) {
    items = JSON.parse(MemmoryTask);
    render();
  } 
    window.addEventListener('beforeunload', () => {
        localStorage.setItem('tasks', JSON.stringify(items));
    }); 
}
window.onload = app;
