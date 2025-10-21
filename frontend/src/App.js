import './App.css';
import React from 'react';
import { BrowserRouter as Router ,Routes , Route } from 'react-router-dom';
import Navbar from './componets/Navbar';
import Home from './componets/Home';
import About from './componets/About';
import NoteState from './context/notes/NoteState';
import Alert from './componets/Alert';
import Login from './componets/Login';
import Signup from './componets/Signup';

function App() {
  return (
    <NoteState>
    <Router>
    <div className="App">
      <Navbar/>
      <Alert message="This is Alert For Tempory"/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/signup' element={<Signup/>}></Route>

      </Routes>
    </div>
    </Router>
    </NoteState>
  );
}

export default App;
