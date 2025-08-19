import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import 'bootstrap-icons/font/bootstrap-icons.css';
import Header from '../Components/Header'
import HabitList from '../Components/HabitList'
import QuoteCard from '../Components/QuoteCard';


function App() {
  

  return (
    <>
       <Header />
       <HabitList /> 
       <QuoteCard />
    </>
  )
}

export default App
