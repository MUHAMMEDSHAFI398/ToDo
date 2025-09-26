import { useState } from "react";

interface Props {
  addToDo: (todo: string) => void;
}


const ToDoInput = ({addToDo}:Props) => {

    const [value,setValue] = useState<string>("")

     const handleSubmit = (e: React.FormEvent) => {
       e.preventDefault();
       if (!value.trim()) return;
       addToDo(value.trim());
       setValue("");
     };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Enter something..."
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={value}
            onChange={(e)=>setValue(e.target.value)}
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 active:scale-95 transition"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default ToDoInput;
