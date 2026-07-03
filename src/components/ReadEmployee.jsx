import {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom'
import './ReadEmployee.css';
import AddEmployee from './AddEmployee';
function ReadEmployee(){
    const Navigate =useNavigate();
    const [employees, setEmployees] = useState([]);  
    const [filteredEmployees, setFilteredEmployees] = useState([]);
    function deleteEmployee(firstName){
      setEmployees(employees.filter((employee)=>employee.firstName !== firstName));
    }
    useEffect(()=>{
        fetch('https://dummyjson.com/users')
        .then((response)=>response.json())
        .then((data)=>{
            setEmployees(data.users);
        })
    }, []);
    return(
        <div>
            <h1>Employee Details</h1>
            <input  className='searchh' type='text' placeholder='search employee' onChange={(e)=>{
                const searchTerm = e.target.value.toLowerCase();
                const filtered = employees.filter((employee) =>    
                    employee.firstName.toLowerCase().includes(searchTerm) ||
                    employee.lastName.toLowerCase().includes(searchTerm) ||
                    employee.email.toLowerCase().includes(searchTerm) ||
                    employee.phone.toLowerCase().includes(searchTerm) ||
                    employee.age.toString().includes(searchTerm));
                setFilteredEmployees(filtered);
            }}/>
            <button className='add' onClick={() => Navigate('/add')}>Add Employee</button>
            <table className='tablee'>
                <thead>
                    <tr>
                        <th>first name</th>
                        <th>last name</th>
                        <th>email</th>
                        <th>phone</th>
                        <th>age</th>
                        <th>gender</th>
                        <th>Action</th>
                        <th>Edit</th>
                        
                    </tr>
                </thead>
                <tbody>
                     {employees?.map((employee)=>(
          <tr key={employee.id}>
            <td>{employee.firstName}</td>
            <td>{employee.lastName}</td>
            <td>{employee.email}</td>
            <td>{employee.phone}</td>
             <td>{employee.age}</td>  
             <td>{employee.gender}</td>
             <td><button onClick={() =>deleteEmployee(employee.firstName)} className='btn'>delete</button></td>
             <td><button className='edit' >+</button></td>
          </tr>
        ))}
                </tbody>
            </table>
        </div>
    )
}

export default ReadEmployee;