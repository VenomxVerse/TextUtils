
import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert'
// import About from './components/About';
// import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {

  const [mode,setMode] = useState('light')
  const[alert,setAlert] = useState(null)

  const showAlert = (message,type) =>{
      setAlert({
        msg:message,
        type:type
      });
      setTimeout(() => {
        setAlert(null);
      }, 1500);
  }

  const togglemode = () => {
    if(mode === 'light'){
        setMode('dark');
        document.body.style.backgroundColor = "#042743";    
        showAlert("Dark mode was enabled","success")
        document.title = "Textutils - Dark Mode";
      }
      else{
        setMode('light');
        document.body.style.backgroundColor = "white";     
        showAlert("light mode was enabled","success")
        document.title = "Textutils - Light Mode";
      }
    }
  

  return (
  
    <>
    
  {/* <BrowserRouter>

    <Navbar title="TextUtils" aboutText="About Us" mode={mode} togglemode={togglemode} />

    <Alert alert={alert} />

    <div className="container my-3">
      <Routes>
        <Route  path="/"  element={<TextForm heading="Enter your text to analyze below" mode={mode} showAlert={showAlert} />}  
          />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>

  </BrowserRouter> */}
    <>
      <Navbar 
        title="TextUtils"
        mode={mode}
        togglemode={togglemode}
      />

      <Alert alert={alert} />

      <div className="container my-3">
        <TextForm 
          heading="Enter your text to analyze below"
          mode={mode}
          showAlert={showAlert}
        />
      </div>
    </>
  );


  
  </>
);

}
export default App;
