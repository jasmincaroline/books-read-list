document.getElementById('addBtn').addEventListener('click', addBook);

function addBook() {
  const bookInput = document.getElementById('bookInput');
  const notaInput = document.getElementById('notaInput');
  const bookName = bookInput.value.trim();
  const nota = notaInput.value;

  if (bookName === '' || nota === '') {
    alert('Por favor, preencha o nome do livro e a nota.');
    return;
  }

  const bookList = document.getElementById('bookList');
  const li = document.createElement('li');

  li.innerHTML = `<span>${bookName}</span> <span class="nota">${nota}</span>`;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = "❌";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = () => {
    li.classList.add("saindo");
    setTimeout(() => li.remove(), 400); 
  };

  li.appendChild(deleteBtn);
  bookList.appendChild(li);

  bookInput.value = '';
  notaInput.value = '';
}

