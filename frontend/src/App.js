import './App.css';
import {useState} from 'react';
import { BrowserRouter as Router ,Routes , Route } from 'react-router-dom';
import Navbar from './componets/Navbar';
import Home from './componets/Home';
import About from './componets/About';
import NoteState from './context/notes/NoteState';
import Alert from './componets/Alert';
import Login from './componets/Login';
import Signup from './componets/Signup';

function App() {
  const [alert , setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg : message,
      type : type
    })

    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }
  

  return (
    <NoteState>
    <Router>
    <div className="App">
      <Navbar/>
      <Alert alert={alert}/>
      <Routes>
        <Route path='/' element={<Home showAlert={showAlert}/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/login' element={<Login showAlert={showAlert}/>}></Route>
        <Route path='/signup' element={<Signup showAlert={showAlert}/>}></Route>

      </Routes>
    </div>
    </Router>
    </NoteState>
  );
}

export default App;
