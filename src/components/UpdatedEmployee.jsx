import {useState} from 'react'
function HandleEdit(){
    const [firstName, setFirstName] = useState('');
         const [lastName, setLastName] = useState('');
          const [email, setEmail] = useState('');
          const [phone, setPhone] = useState('');
          const [age, setAge] = useState('');  
          const [gender, setGender] = useState('');

    const handleEdit=(employee) => {
        setFirstName(employee.firstName)
        setLastName(employee.lastName)
        setEmail(employee.email)
        setPhone(employee.phone)
        setAge(employee.age)
        setGender(employee.gender)
    }
    }
    // const UpdatedEmployee = () =>{
    //   const updatedemployees=employees.map(employee => {
    //     if(employee.firstName==editEmployee.firstName)
    //     {
    //         return{
    //             ...employee,firstName:firstName,

    //         }
    //     }
    //   })
    //     }
    export default HandleEdit