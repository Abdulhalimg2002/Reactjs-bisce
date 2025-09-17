

interface IHome {
  mycount: number;
  setmycount: (val: number) => void;
}

const Home = ({ mycount,setmycount}:IHome) => {
  return (
    <>
  
    <br></br>
    <div>
      <button onClick={()=>{
        setmycount(mycount+1);
      }} >{mycount}</button>
    </div>
    <ul>
      <li>{mycount}</li>
    </ul>
    </>
  );
};

export default Home;
