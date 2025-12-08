import UserForm from './Components/UserForm'
import UserList from './Components/UserList'
import React from 'react'
import { useState, useEffect } from 'react'
import {v4 as uuid} from 'uuid'

export default function App() {
  const [users, setUsers] = useState(()=> {
    const saved = localStorage.getItem("users");
    if (saved) {
    return JSON.parse(saved); 
    } else {
    return [
    // {name: 'Tony', email: 'tony@email.com', id: uuid()},
    // {name: 'Mary', email: 'mary@email.com', id:  uuid()},
    // {name: 'Atta', email: 'atta@email.com', id:  uuid()},
    // {name: 'Ajoe', email: 'ajoe@email.com', id:  uuid()}, 
  ]}
  })

  useEffect (()=> {
    localStorage.setItem("users", JSON.stringify(users))
  }, [users]);
  const addNewUser = (newUser) => {
    setUsers([...users, newUser]);
         

  };

  const editUser = (userId, newUserDetails) => {
    let arr = users.map((user) => {if (user.id === userId)
    {return newUserDetails}
    else {
      return user;
    }
    }
    );
    setUsers(arr)
  }

  // const editUser = (userId, newUserDetails) => {
  //   setUsers(users.map(user) => {
  //     (user.id === userId) ? newUserDetails : user
  //   })
  // }
const removeUser = (id) => {
  setUsers(users.filter(user => user.id !== id));
};

  console.log(users)

  return (
     <>
     <div className='flex justify-center m-20 space-x-10'>
    <UserForm addUser={addNewUser} />
    <UserList users={users} userEditter={editUser} removeUser={removeUser}  /> 

    {/*  */}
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