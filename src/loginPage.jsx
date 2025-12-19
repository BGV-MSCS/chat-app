import { useState } from "react";
import { useNavigate } from "react-router";
export default function LoginPage(){
    const [userId, setUserId]= useState("");
    const [to, setTo] = useState("");
    const navigate = useNavigate();
    function handleClick(){
        if(userId && to){
            navigate(`/chat?userId=${userId}&toWhome=${to}`);
        }
        
    }
    return (
        <div className="mx-auto my-6 p-2 w-1/2 font-bold rounded shadow-2xl">
            <h1 className="text-orange-500 mt-5 text-2xl">Welcome to ChatApp</h1>
            <p className="text-sm">From Phone:-</p>
            <input type="text" className="border h-10 w-full rounded mt-2 focus:border-orange-500 pl-2" onChange={(e)=>{setUserId(e.target.value)}} value={userId}></input>
            <p className="text-sm">To Phone:-</p>
            <input type="text" className="border h-10 w-full rounded mt-2 pl-2" onChange={(e)=>setTo(e.target.value)} value={to}></input>
            <button className="bg-orange-500 text-white p-2 m-1 rounded mt-5" onClick={handleClick}>Continue</button>
        </div>
    );
}