
import ApiComponent from './ApiComponent'

import ChildComponent from './ChildComponent'
import Layout from './Layout'
import { useState } from 'react'


export default function App() {
    // create a state that unmount component
  const [show, setShow] = useState(true)
  // function that unmount component 
  
  const handleShow = () => {
    setShow(!show)
    return console.log('component unmounted');
  }

  return (
    <Layout>
   <section className=''><button className='px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition duration-300' onClick={handleShow}>
component unmounted
   </button>
   {show &&  <div >
      <ChildComponent />
 { show && <ApiComponent />}
      
    </div>}
    </section>
    </Layout>
  )
}








