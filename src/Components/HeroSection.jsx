import React, {useState} from 'react'

const HeroSection = () => {

    const [tasks, setTasks] = useState(["Example task 1"]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(e) {
        setNewTask(e.target.value);
    }

    function addTask() {
        newTask.trim();
        if(!newTask.length) {
            return;
        }
        setTasks([...tasks , newTask]);
        setNewTask("");
    }

    function deleteTask(idx) {
        let arr = [];
        for(let i = 0; i < tasks.length; i++) {
            if(i == idx) {
                continue;
            }
            arr.push(tasks[i]);
        }
        setTasks(arr);
    }
    

  return (
    <div>
        <div className='flex pt-5 justify-center gap-5'>
            <input 
                className='px-5 border border-green-400 rounded-lg'
                type="text"
                placeholder='Enter a task...'
                value={newTask} 
                onChange={handleInputChange}
                onSubmit={addTask}
            />
            <button
                onClick={addTask}
                class="bg-green-500 hover:bg-green-700 text-white py-2 px-4 rounded-lg">
                Add Task
            </button>
        </div>

        <ol>
            {tasks.map((task, idx) => 
                <li className='flex justify-center gap-10 pt-3' key={idx}>
                    <span className='text-center text-xl'>
                        {idx+1}. {task}
                    </span>
                    <button
                        onClick={() => deleteTask(idx)}
                        className='bg-red-500 hover:bg-red-700 text-white py-2 px-4 rounded-lg'>
                        Delete Task
                    </button>
                    {/* <button
                        onClick={() => editTask(idx)}
                        className='bg-cyan-500 hover:bg-cyon-700 text-white py-2 px-4 rounded-lg'>
                        Edit
                    </button> */}
                </li>
            )}
        </ol>
    </div>
  )
}

export default HeroSection;