import useUsersStore from '../Store/usersStore';
import UserItem from './UserItem'

export default function UserList() {
  const users = useUsersStore((state) => state.users);
  const removeUser = useUsersStore((state) => state.removeUser);

  return (
    <div className='bg-orange-500 border p-10 '>
      <h1 className='bg-red-500 border p-10 mb-2 font-extrabold block'>
        List of Contact List
      </h1>
      <div className='bg-gray-500'>
     {users.map((user) => (
          <UserItem key={user.id} userId={user.id} />  
        ))}
      </div>
    </div>
  )
}