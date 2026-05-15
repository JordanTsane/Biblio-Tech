import './../assets/css/studentsShow.css'
import Header from '../components/app/header'
import Footer from '../components/app/footer'
import StudentFilter from '../components/student/StudentFilter'

export default function StudentsShow(){

    return <>
       
     <Header/>
     
    <div className="container">
       <StudentFilter/>

       <div className="row g-4" id="studentsGrid">
            
       </div>
    </div>
      
      <Footer/>
   

    </>
}