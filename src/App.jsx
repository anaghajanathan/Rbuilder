
import './App.css'
import Header from "./components/Header";
import Footer from "./components/Footer";
import {Routes,Route} from "react-router-dom";
import ResumeGenarator from './pages/ResumeGenarator';
import  LandingPage from "./pages/LandingPage";
import  History from "./pages/History";
import  UserForm from "./pages/UserForm";
import  PageNotFound  from "./pages/PageNotFound";



function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/resume' element={<ResumeGenarator/>}/>
        <Route path='/form' element={<UserForm/>}/>
        <Route path='/histroy' element={<History/>}/>
        <Route path='/*' element={<PageNotFound/>}/>
        
      </Routes>
      

      <Footer />



    </>
  )
}

export default App
