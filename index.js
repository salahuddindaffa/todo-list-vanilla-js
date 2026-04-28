// TODO LIST
const todos = [
  'Buy car signal light|16/1/2021',
  'Return bycycle brake|17/1/2021',
  'Buy A4 Paper',
  'Install Garage Shed|18/1/2021',
  'Service PC|18/1/2021',
  'Fix rooftops|19/1/2021',
  'Watching TV series|19/1/2021',
  'Buy new toys|19/1/2021',
  'Playing Mobile Legends'
]

function splitTodos(todos) {
  // code here
}

function filterTodos(todos) {
  // your code here
}

function todoStatus(todos, date) {
  // your code here
}

function todoStatistic(todos) {
  // your code here
}

function generateTodo(todos, date) {
  // your code here
}

console.log(generateTodo(todos, 18))
/**
 * {
    statistic: { done: 2, ongoing: 2, pending: 3 },
    todos: [
        {
            name: 'Buy car signal light',
            dueDate: '16/1/2021',
            status: 'done'
        },
        {
            name: 'Return bycycle brake',
            dueDate: '17/1/2021',
            status: 'done'
        },
        {
            name: 'Install Garage Shed',
            dueDate: '18/1/2021',
            status: 'ongoing'
        },
        { name: 'Service PC', dueDate: '18/1/2021', status: 'ongoing' },
        { name: 'Fix rooftops', dueDate: '19/1/2021', status: 'pending' },
        {
            name: 'Watching TV series',
            dueDate: '19/1/2021',
            status: 'pending'
        },
        { name: 'Buy new toys', dueDate: '19/1/2021', status: 'pending' }
    ]
  }
 */

// Silahkan tulis kode kamu untuk Manipulasi DOM disini

// RENDER DI BROWSER
// selectors
const todoList = document.querySelector('.todo-list')

// ABAIKAN code dibawah ini
function render() {
  // get todo list
  let todoObject = generateTodo(todos, 18)
  // put all task to html
  for (let i = 0; i < todoObject.todos.length; i++) {
    // create div
    const todo = document.createElement('div')
    todo.classList.add('todo')
    // create list
    const newTodo = document.createElement('li')
    newTodo.innerText = `${todoObject.todos[i].name} -- ${todoObject.todos[i].dueDate}`
    newTodo.classList.add('todo-item')
    todo.appendChild(newTodo)

    // create completed button
    const infoButton = document.createElement('button')
    infoButton.innerHTML = todoObject.todos[i].status[0].toUpperCase() + todoObject.todos[i].status.substring(1)
    if (infoButton.innerHTML === 'Done') {
      infoButton.classList.add('done-btn')
    } else if (infoButton.innerHTML === 'Ongoing') {
      infoButton.classList.add('ongoing-btn')
    } else {
      infoButton.classList.add('pending-btn')
    }
    todo.appendChild(infoButton)
    // append to todoList
    todoList.appendChild(todo)
  }
}
render()

// Uncomment baris ini untuk melakukan testing
// Comment juga semua code yang berhubungan dengan DOM untuk menjalankan testing
// module.exports = {
//   splitTodos,
//   filterTodos,
//   todoStatus,
//   todoStatistic,
//   generateTodo
// }
