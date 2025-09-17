import type { Userdata } from "../interface";

interface Iprops{
    user:Userdata
}


const Userd=({user}:Iprops)=>{
    return(
        <>
<h1>username:{user.username}</h1>

        </>
    )
}
export default Userd;