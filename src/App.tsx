import { useEffect, useState } from 'react'
import UserForm from './components/UserForm'
import UserTable from './components/UserTable'

const App = () => {

  const [userData, setUserData] = useState(()=>{
    const storedData = localStorage.getItem('users')
    
    return storedData ? JSON.parse(storedData) : [];
  });

  useEffect(()=>{
    localStorage.setItem("users",JSON.stringify(userData));
  },[userData])


  return (
    <div >
      <UserForm userData={userData} setUserData={setUserData} />
      <UserTable userData={userData} setUserData={setUserData}/>
    </div>
  )
}

export default App