import { useState } from "react";



const Header=()=>{

     const [colour,setColour] = useState(true)
     const [streak, setStreak] = useState(1)
     return(
        <div className={colour ? "bg-dark-subtle  text-dark":"bg-dark text-white"} >
             <nav className="py-4 px-5 "  >
                 
                  <ul className="nav">
                      <li className="nav-item pe-5"   >
                         <h2>MindFuel</h2>
                      </li>
                      <li className="nav-item "  style={{paddingTop:"5px",paddingLeft:"500px"}}>
                         <h4>User</h4>
                      </li>
                      <li className="nav-item ps-5 "  style={{paddingTop:"10px"}}>
                        <p onClick={()=>setStreak(streak+1)} >{streak}</p>
                      </li>
                      <li className="nav-item ps-5">
                           <button className={colour ? "btn btn-outline-dark" : "btn btn-outline-light"} onClick={()=>setColour(!colour)}   >Change colour</button>
                      </li>
                  </ul>
             </nav>
        </div>
     )

}


export default Header