import { useState } from "react";
import ChildComponent from "./ChildComponent";

export default function ParentComponent() {

    const [data , setData] = useState(['arnaud' , 'michelle' , 'mireille' , 'ines' , 'managa' , 'liliane'])
    const [checked , setCheked] = useState(0)
    const handleChlidCheked = (e) => {
        const n = e.target.checked ? 1 : -1
        setCheked(checked + n);
    }
    const handleDelete = (index) => {
       const array = data.filter((_ , i) => index !== i)
       setData(array)
    }

    return <>

    <h1>Liste de prénoms</h1>
    <h2>Prénoms coché : {checked}</h2>
      
      <ul>
        {
            data.map((item , index) => (<ChildComponent text = {item} 
                checked = {false} 
                key = {index} 
                index={index}
                handleClick = {handleChlidCheked}
                handleDelete= {handleDelete}
                />))
        }

      </ul>
    </>
}