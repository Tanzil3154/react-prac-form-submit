import React from 'react'
import Hero from './components/Hero'

const App = () => {

const btnclick=(e)=>{
  e.preventDefault();
alert('i am monir')
 
}
  return (
    <div>

       <form onSubmit={btnclick}>
        <input type="text" placeholder='Name' />
        <button>Submit</button>




       </form>
       

    </div>
  )
}

export default App