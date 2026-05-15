export default function Title({children, ...props}){  

 console.log(props)

  return <>
    <h1{...props}>{children}</h1>  
  </>
} 