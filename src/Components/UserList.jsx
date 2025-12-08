 import React from 'react'
import UserItem from './UserItem'
 
 export default function UserList(props) {
  // console.log(props.users.length)
  console.log(props.userEditter);
  
   return (
       
      <div className='bg-orange-500 border p-10 '>
       <h1  className='bg-red-500 border p-10 mb-2 font-extrabold block'>
        List of bad Players
       </h1>
       <div className='bg-gray-500'>
      {props.users.map((user) =>{
       
        return(
         <div key={user.id}>
          <UserItem userRemoval={props.removeUser} details={user} userEditter={props.userEditter} />
         {/* <button onClick={() => props.removeUser(user.id)}>Delete</button>
         */}
        </div>

        )
        
       })}</div>
         </div>
       
   )
 }
 

//  (
//           <div>
//         <h1>{user.name}</h1>
//          <h1>{user.email}</h1>
//           <h1>{user.id}</h1>
//         </div>

//         )