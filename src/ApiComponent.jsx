import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'



export default function ApiComponent() {
  // state to store and read the data
  const [posts, setPosts] = useState ([])



  // create an async function to fetch an API and call it inside the useEffect method to mount it
const getPost = async () => {
  try {
    const response = await  axios.get('https://jsonplaceholder.typicode.com/posts')
    setPosts(response.data)
    console.log(await response.data);
    
  } catch (error) {
    console.log(error);
    
  }

}

// create a life-cycle using useEffect

useEffect(() => {
  getPost()
  console.log('API mounted');
  
}, [])

  //..............using fetch 
  return (
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
  {posts.map(post => (
    <div 
      key={post.id} 
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
        {post.title}
      </h2>
      <p className="text-gray-600 leading-relaxed line-clamp-3">
        {post.body}
      </p>
    </div>
  ))}
</div>
)
}


// return (
//   <div>
//     <h1>{posts[0]?.title}</h1>
//     <p>{posts[0]?.body}</p>
//   </div>
// )

// return (
//   <div>
//     {posts.map(post => (
//       <div key={post.id}>
//         <h2>{post.title}</h2>
//         <p>{post.body}</p>
//       </div>
//     ))}
//   </div>
// )

// return (
//     <div>
//       <h1>{posts}</h1>
//     </div>
//   )