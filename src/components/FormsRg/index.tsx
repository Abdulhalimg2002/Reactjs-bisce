
import { useState, type ChangeEvent } from 'react';
import './index.scss'
import type { Userdata } from '../../interface';
import { formlisr } from '../../data';
interface FormsProps{

     
    setloggedIN:(val:boolean)=>void;
    userdata:Userdata;
    setuserdata:(user:Userdata)=>void;
  
  
}
const FormsRg=({setloggedIN,userdata,setuserdata}:FormsProps)=>{

   

const HandleOnChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setuserdata({ ...userdata, [name]: value });
};
const[inputArr,setinputArr]=useState(formlisr);
const Formreander=inputArr.map((input,index)=>(
    <div key={index} style={{display:'flex',alignItems:'center'}}>
    <div  className='form-group'>
 <label htmlFor={input.id} >{input.label}</label>
 <input type={input.type}  name={input.name} id={input.id} value={userdata[input.name]} onChange={HandleOnChange} />
 <button onClick={()=>{
    const Fillter=inputArr.filter(input=>input.name!=formlisr[index]["name"]);
    console.log(`remove index ${index} `);
    setinputArr(Fillter);
    

 }}>❌{index}</button>
 
 </div> </div>) ); 
    return(
        <div>
            <h3>email:{userdata.email}</h3>
        <form action="" className='form' onSubmit={event=>event.preventDefault()}>
           {Formreander}


<br />
<button  onClick={()=>{
    setloggedIN(true);
}}>submit</button>
        </form>
        </div>
    )
}


export default FormsRg;