import UserForm from "./components/UserForm";
import UserList from "./components/UserList";


const App = () => {
  return (
    <section className='max-w-7xl mx-auto'>
     
      <div className='flex justify-center m-20 space-x-10'>
        <UserForm />
        <UserList />
        
      
        <p>hello world</p>
      </div>
     
    </section>
  )
}

export default App;