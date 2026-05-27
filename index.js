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
  let result = [];
  
  for(let toDo of todos){
    let i =0;
    let temp =[];
    let penampung =""
    while(i < toDo.length){
      if(toDo[i] === "|"){
        temp.push(penampung)
        penampung ="";
      }else{
        penampung += toDo[i]
      }
      i++
    }
    if(temp.length ===0){
      temp.push(penampung)
      temp.push('')
    }else{
      temp.push(penampung)
    }
   
    result.push(temp)
    
  }
  return result
}
// console.log(splitTodos(todos))

function filterTodos(todos) {
  // your code here
  let result = []
  for(let key of todos){
    
      if(key[1]!== ''){
        result.push(key)
      }
    
  }
  return result
}
// console.log(filterTodos(splitTodos(todos)))



function todoStatus(todos, date) {
  // your code here
  let tanggal = date
  let result = [];
  let i = 0;
  while(i < todos.length){
    let key = todos[i]
    let j = 0;
   
    let hari = key[1][0] + key[1][1]
    if(Number(hari)=== tanggal){
      key.push('ongoing')
    }else if(Number(hari) < tanggal){
      key.push('done')
    }else{
      key.push('pending')
    }
       
    result.push(key)
    i++
  }
  return result
}
// console.log(todoStatus(todos, 18))

// const todos = [
//   ['Buy car signal light', '16/1/2021', 'done'],
//   ['Return bycycle brake', '17/1/2021', 'done'],
//   ['Install Garage Shed', '18/1/2021', 'ongoing'],
//   ['Service PC', '18/1/2021', 'ongoing'],
//   ['Fix rooftops', '19/1/2021', 'pending'],
//   ['Watching TV series', '19/1/2021', 'pending'],
//   ['Buy new toys', '19/1/2021', 'pending']
// ]

function todoStatistic(todos) {
  // your code here
  let group = {};
  for(let key of todos){
    if(isNaN(group['done'])){
      group['done'] = 0
    }if( 'done' === key[2]){
      group.done ++
    }
    if(group['ongoing'] === undefined){
      group['ongoing'] = 0
    }if ( 'ongoing' === key[2]){
      group.ongoing ++
    }
    if(isNaN(group['pending'])){
      group['pending'] =0
    }if( 'pending' === key[2]){
      group.pending ++
    }
  }
  return group

}
// console.log(todoStatistic(todos))

function generateTodos(todos, date) {
  // your code here
  const statistic1 = todoStatistic(todoStatus(filterTodos(splitTodos(todos)),date))
  const todo = todoStatus(filterTodos(splitTodos(todos)),date)

  let group ={};

  group.statistic = statistic1
  if(!group['todos']){
    group.todos = []
  }
  for(let key of todo){
    group.todos.push( {name: key[0],
            dueDate:key[1],
            status: key[2]})
  }
  return group
}
console.log(generateTodos(todos, 18))

// console.log(generateTodo(todos, 18))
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
  let todoObject = generateTodos(todos, 18)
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

let todoObject = generateTodos(todos, 18)

const done = document.getElementById('doneNumber')
const ongoing = document.getElementById('ongoingNumber')
const pending = document.getElementById('pendingNumber')

done.innerText = todoObject.statistic.done
ongoing.innerText = todoObject.statistic.ongoing
pending.innerText = todoObject.statistic.pending

// Uncomment baris ini untuk melakukan testing
// Comment juga semua code yang berhubungan dengan DOM untuk menjalankan testing
module.exports = {
  splitTodos,
  filterTodos,
  todoStatus,
  todoStatistic,
  generateTodo
}
