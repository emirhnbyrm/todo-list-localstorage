// const taskInput = document.getElementById("taskInput");
// const addTaskBtn = document.getElementById("addTaskBtn");
// const taskList = document.getElementById("taskList");

// // input değer alma

// var task = document.getElementById("taskInput").value; // Input değerini task değerinin içine aldık

// if (task !== "") // eğer değer yani task"input" boş değil ise 
//     {
//         var li = document.createElement("li"); // li elementini oluşturduk 
//         li.textContent = task; // li nin içine input değerini yazdırdık
        
// }
// nfn

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// localStorage ile kayıtlı olan görevleri çekme, sayfa açılırken okunma
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]" );

// Local storagede kayıtlı olan verilere işlem yapma
tasks.forEach(task => {
    const li = document.createElement("li"); // görev kutularımız
    const span = document.createElement("span"); // görev kutusunun içinde yazan yazı

    span.textContent = task.text; // forEach in dizi içinde dolaştığı her bir görevi yani(task) metnini span metin içeriğine yerleştiriyoruz
    if (task.completed) {
    span.classList.add("completed");
    }

    li.appendChild(span); // bu görevi görev kutusuna li ye yerleştiriyoruz
    li.className = 'list-group-item d-flex justify-content-between align-items-center'; // className kullandık çünkü bu kutu2da sadece bu classlar olacak 
    // className ile yazılırsa ögenin önceki classları da silinmek zorunda kalır sadece yazılan classlar olur, classlistte öyle birşey yoktur
    
    // onay butonları nı oluşturuyoruz bir div içerisinde
    const btnDiv = document.createElement("div"); 
    btnDiv.innerHTML = `
    <button class="btn btn-sm btn-success ok-btn">✓</button>
    <button class="btn btn-sm btn-danger delete-btn">X</button>
    `;

    //silme 
    const deleteBtn = btnDiv.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () =>{
        li.remove();
        tasks = tasks.filter((item) => item !== task ); // filter ayıklamak için kullanılır /şu kısım/ anlamına gelir
        //item(sırasıyla kontrol edilen görev)  task(silme butonuna tıkladığımız görev)
        //burada seçilen göevi localstorage den silmek için ayıklayıp görevleri güncelledik
    
        localStorage.setItem("tasks", JSON.stringify(tasks)); // tırnak içli kısım localstorage içinde hangi isimle kaydedeceğimiz yerdir, diğeri ise js tarafında oluşturduğumuz 
    });
    //onay
    const okBtn = btnDiv.querySelector(".ok-btn");
    okBtn.addEventListener("click", () => {
        span.classList.toggle("completed"); // toggle komutu varsa siler yoksa ekler
        
         task.completed = !task.completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    });


    li.appendChild(btnDiv); // onay butonlarını görev kutusuna koyduk
    taskList.appendChild(li); // son olarak görev kutusunuda, görev listesine aldık
});

const onClickHandler = () => {
    // Input içerisine yazılan metnin başındaki ve sonundaki boşlukları silme
    const inputValue = taskInput.value.trim();

    if (inputValue === "") { // Input bölümü boşken görev eklenirse çıkıcak yazı
        alert("Lütfen bir görev girin");
        return;
    }

    // oluşturulan görevleri local storage e kaydediyoruz
    const newTask = { text: inputValue, completed: false };
    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Oluşturduğumuz ul içerisine li ekleme
    const li = document.createElement('li'); // htmlde oluşturduğumuz ul içerisine li'ler oluşturmaya başlıyoruz
    li.className = 'list-group-item d-flex justify-content-between align-items-center'; // li'lerin bs class ları

    // Input bölümündeki yazıyı görev listesine ekleme
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = inputValue;

    // Div içerisinde silme ve onay butonu
    const btnDiv = document.createElement('div');
    btnDiv.innerHTML = `
        <button class="btn btn-sm btn-success ok-btn">✓</button>
        <button class="btn btn-sm btn-danger delete-btn">X</button>
        `;

    // Silme butonu çalıştırma
    const deleteBtn = btnDiv.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
        li.remove();

        tasks = tasks.filter((item) => item !== newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    })

    // Onay butonu çalıştırma
    const okBtn = btnDiv.querySelector(".ok-btn");
    okBtn.addEventListener("click", () => {
        span.classList.toggle("completed");

         newTask.completed = !newTask.completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    })

    li.appendChild(span);
    li.appendChild(btnDiv);
    taskList.appendChild(li);
    taskInput.value = "";
}



addButton.addEventListener("click", onClickHandler);
taskInput.addEventListener("keydown",  (e) => {
    if(e.key === "Enter"){
        onClickHandler();
    }
} )































