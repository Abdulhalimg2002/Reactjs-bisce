import { useState } from 'react'
/*import reactLogo from './assets/react.svg'*/
/*import viteLogo from '/vite.svg'*/
import './App.css'
import Navbar from './components/Navbar'
//import Home from './components/Home'
//import Footer from './components/Footer'
import FormsRg from './components/FormsRg';
import Userd from './components/Userd';

function App() {
//const [count, setCount] = useState(0)
const name="my app";
const name2="welcome to my app";
 const[islogged,setloggedIN]=useState(false);
 
   const[userdata,setuserdata]=useState({
         username:"",
         email:"",
         address:"",
         password:"",
     });
    


  return (
    <>
      <Navbar myapp={name} welcome={name2}  islogged={islogged}setloggedIN={setloggedIN} />
-   
  {islogged ? <Userd user={userdata}/>:<FormsRg  setloggedIN={setloggedIN} userdata={userdata} setuserdata={setuserdata}  />}

    </>

    
  )
}

export default App
