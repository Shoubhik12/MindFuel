import { useState } from "react"
import {Line} from "react-chartjs-2"
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export const habits = [{
    id:1,
    name:"Walking",
    icon:<i className="bi bi-person-walking"></i>,
    completed:0,
},
{
    id:2,
    name:"Cycling",
    icon:<i className="bi bi-bicycle"></i>,
    completed:0,
},
{
    id:3,
    name:"Swimming",
    icon:<span role="img" aria-label="swimming">🏊</span>,
    completed:0,
}
]

const HabitList=()=>{

    const [isCompleted, setIsCompleted] = useState(habits)
    const [checkedState, setCheckedState ] = useState({})

    const showProgress = (id)=>{

        const isCurrentlyChecked = checkedState[id] || false

        if(!isCurrentlyChecked){
            setIsCompleted(prevHabits => 
            prevHabits.map(habit => 
                habit.id === id 
                    ? { ...habit, completed: habit.completed + 1 }
                    : habit
            ))
        }

        setCheckedState(prev =>({
            ...prev,
            [id]:!isCurrentlyChecked
        }))
    }

   const habitLists = isCompleted.map((habit)=>(
    
         <li className="list-group-item py-4">  {habit.icon}  {habit.name}
             <input type="checkbox" checked={checkedState[habit.id] || false}  onChange={()=>showProgress(habit.id)}  />
              <div className="progress" role="progressbar" aria-label="Basic example" aria-valuenow={habit.completed} aria-valuemin="0" aria-valuemax="100">
              <div className="progress-bar" style={{width:`${habit.completed}%`}}></div>
              </div>
         </li>
        

   ))
   

   return(
       <div className="row ps-2">
             <div className="col py-2 my-4 ">
             <ul className="list-group">
               <li className="list-group-item bg-dark-subtle">
                   <h2>Habits</h2>
               </li>
               {habitLists}
            </ul>
           </div>
            <div className="col py-2 ps-2">
            <Line data={{labels:isCompleted.map(habit=>habit.name),
            datasets:[{
                label: "Habit Completion ",
                data: isCompleted.map(habit=>habit.completed),
                borderColor: "rgb(75, 192, 192)",
                backgroundColor: "rgba(75, 192, 192, 0.2)",
                tension: 0.3,
                fill: true,
                pointRadius: 5,
            }]
             }} />
         </div>
       </div>
   )


}



export default HabitList