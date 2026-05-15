import { useState } from "react";

export default function ChildComponent ({text , checked, index, handleClick, handleDelete}){

    const [check , setCheked] = useState(checked)
    const handleCheked = (e) => {
        setCheked(e.target.checked);
        handleClick(e);
    }
    const handleBtnClick = (e) => {

      handleDelete(index)
    }

    return <>
       <li>
        <span>{text}</span> <input type="checkbox" checked ={check} onChange={handleCheked}></input>
        <button onClick={handleBtnClick}>delete</button>
       </li>
    </>

}