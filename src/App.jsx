import React, { useState } from 'react'
import Card from './components/Card'

const App = () => {


  const [title, setTitle] = useState('')

  const [allUsers, setallUsers] = useState(['seth'])

  const submitHandler = (e)=>{
    e.preventDefault()
    const newAllUsers = [...allUsers]
    newAllUsers.push(title)

    console.log(newAllUsers);

    setTitle('')
  } 

  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input type="text" placeholder="Enter Name"
        value={title}
        required
        onChange={(e)=>{
          setTitle(e.target.value);
        }}
        />
        <button>Submit</button>
      </form>
      <Card user='seth' />
    </div>
  )
}

export default App
