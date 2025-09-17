

import './index.scss'



/*export const menuItems = [
  { name: "Home", link: "/" },
  { name: "Services", link: "/services" },
  { name: "About", link: "/about" },
  { name: "Contact", link: "/contact" },
];

*/
interface NavbarProps {
  myapp:string;
  welcome:string;
  islogged:boolean;
  setloggedIN:(val:boolean)=>void;
  
   

}
const Navbar=({myapp ,welcome,islogged, setloggedIN}:NavbarProps)=>{
 

    return(
      <nav >
     
      <ul className='navbar'  >
        <li ><a href="/">home</a></li>
        <li><a href="/">about</a></li>
        <li><a href="/">contact</a></li>
        <li><button onClick={()=>{
            setloggedIN(!islogged);
        }} >{ islogged ?"logout":"login"}</button></li>
<li></li>
      </ul>
      <h1>{myapp.toLocaleUpperCase()}</h1>
       <h1>{welcome}</h1>
    </nav>
      
    )
}
export default Navbar;