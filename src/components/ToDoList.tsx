import type { ToDo } from '../type'
import ToDoItem from './ToDoItem';

interface Props {
    todos: ToDo[]
}

const ToDoList = ({ todos }: Props) => {
  if (!todos || todos.length === 0) {
    return <div>No task available</div>;
  }

  return (
    <div className="space-y-2 mt-5">
      {todos.map((todo) => (
        <ToDoItem key={todo.id} todo={todo}/>
      ))}
    </div>
  );
};

export default ToDoList;
