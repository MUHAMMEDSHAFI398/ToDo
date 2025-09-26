
import { useState } from 'react'
import './App.css'
import ToDoInput from './components/ToDoInput'
import type { ToDo } from './type'
import ToDoList from './components/ToDoList'

function App() {

  const [todos,setToDos] = useState<ToDo[]>([])

  const addToDo = (text:string)=> {
    const newTodos = [...todos,{id: Date.now(),text,completed:false}]
    setToDos(newTodos)
    localStorage.setItem("todos",JSON.stringify(newTodos))
  }


  return (
    <div>
      <ToDoInput addToDo={addToDo}/>
      <ToDoList todos={todos}/>
    </div>
  )
}

export default App
