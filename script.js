  
  // Matnni chiqarish uchun kod
  const input = document.getElementById('userInput');

    const btn = document.getElementById('showBtn');
    const output = document.getElementById('output');

    
    btn.addEventListener('click', () => {
      output.textContent = input.value;
    });

 
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        output.textContent = input.value;
      }
    });






   // To-do ro'yxati uchun kod
     const input2 = document.getElementById('todoInput');
    const btn2 = document.getElementById('addBtn');
    const list = document.getElementById('todoList');

    
    btn.addEventListener('click', () => {
      if (input.value.trim() !== '') {
        const li = document.createElement('li');
        li.textContent = input.value;
        list.appendChild(li);
        input.value = '';
      }
    });

    // Enter bosilganda ham qo‘shish
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim() !== '') {
        const li = document.createElement('li');
        li.textContent = input.value;
        list.appendChild(li);
        input.value = '';
      }
    });



    // Rang o'zgarishi uchun kod

     const box = document.getElementById('colorBox');

  
    box.addEventListener('mouseenter', () => {
      box.style.backgroundColor = 'skyblue';
    });

    box.addEventListener('mouseleave', () => {
      box.style.backgroundColor = 'lightgray';
    });