    import './ReadEmployee'
    import {useState} from 'react';
   import './AddEmployee.css';
    function AddEmployee(){
    const [employees,setEmployees] = useState('');
    const [employee, setEmployee] = useState({
  firstName: "",
  lastName: "",
  age: "",
  email: "",
  gender: ""
});
const handleChange = (e) => {
  setEmployee({
    ...employee,
    [e.target.name]: e.target.value
  });
};
const handleSubmit = (e) => {
  e.preventDefault();

  setEmployees([
    ...employees,
    {
      firstName: employees.length + 1,
      ...employee,
    },
  ]);
  setEmployee({
    firstName: "",
    lastName: "",
    age: "",
    email: "",
    gender: ""
  });
};

    const [firstName, setFirstName] = useState('');
     const [lastName, setLastName] = useState('');
      const [email, setEmail] = useState('');
      const [phone, setPhone] = useState('');
      const [age, setAge] = useState('');  
      const [gender, setGender] = useState('');
      
    return(
        <div className='container'>
        <h2>Add Employee</h2>,
        <form>
            <label>First Name:</label>
            <input type='text' placeholder='first name' value={firstName} onChange={(e) => setFirstName(e.target.value)}/>
            <br></br>
            <label>Last Name:</label>
            <input type='text' placeholder='last name' value={lastName} onChange={(e) => setLastName(e.target.value)}/>
            <br></br>
            <label>Email:</label>
            <input type='text' placeholder='email' value={email} onChange={(e) => setEmail(e.target.value)}/>
            <br></br>
            <label>Phone:</label>
            <input type='number' placeholder='phone' value={phone} onChange={(e) => setPhone(e.target.value)}/>
            <br></br>
            <label>Age:</label>
            <input type='text' placeholder='age' value={age} onChange={(e) => setAge(e.target.value)}/>
            <br></br>
            <label>Gender:</label>
            <input type='text' placeholder='gender' value={gender} onChange={(e) => setGender(e.target.value)}/>
           <br></br>
            <button type='submit' onSubmit={handleChange} className='s'>Submit</button>
        </form>
        </div>
    )
    }

    export default AddEmployee;