import UserForm from './Components/UserForm'
import UserList from './Components/UserList'
import React from 'react'
import { useState } from 'react'
import {v4 as uuid} from 'uuid'

export default function App() {
  const [users, setUsers] = useState([{name: 'Tony', email: 'tony@email.com', id: uuid()},
    {name: 'Mary', email: 'mary@email.com', id:  uuid()},
    {name: 'Atta', email: 'atta@email.com', id:  uuid()},
    {name: 'Ajoe', email: 'ajoe@email.com', id:  uuid()}
  ])

  const addNewUser = (newUser) => {
    setUsers([...users, newUser]);
         

  };

  

  console.log(users)

  return (
     <>
     <div className='flex justify-center m-20 space-x-10'>
    <UserForm addUser={addNewUser} />
    <UserList users={users} />
    </div>
   
    
    </>
  )
}

  // const nextArray = users.slice()
  //   nextArray[4] = newUser;
  //   setUsers(nextArray)
    // console.log(nextArray)

  //      const nextArray = users.slice()
  //  nextArray.push (newUser);
  //   setUsers(nextArray)
  //   console.log(nextArray)