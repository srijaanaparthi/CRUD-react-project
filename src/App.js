import ReadEmployee from './components/ReadEmployee';
import AddEmployee from './components/AddEmployee';
import {Routes,Route} from 'react-router-dom';
import './App.css';
function App()  {
  return(
    <h1>Employee Management System</h1>,
    <button><a href='/read'>Read Employee</a></button>,
    <Routes>
      <Route path='/read' element={<ReadEmployee/>}/>
      <Route path='/add' element={<AddEmployee/>}/>
    </Routes>
  )
}
export default App;