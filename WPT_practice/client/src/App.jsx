import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  useEffect(()=>{
    getStudents();
  }, []);

  const getStudents = () =>{
    axios.get("http://localhost:5000/students")
    .then((res)=>{
      setStudents(res.data);
    });
  };

  const addStudent = () =>{
    axios.post("http://localhost:5000/addStudent", {
      name, address
    })
    .then(() =>{
      getStudents();
    });
  };

  const deleteStudent = (id) => {
    axios.delete(`http://localhost:5000/deleteStudent/${id}`)
    .then(()=>{
      getStudents();
    });
  };

  const updateStudent =(id) =>{
    axios.put(`http://localhost:5000/updateStudent/${id}`,{
      name, 
      address
    })
    .then(()=>{
      getStudents();
    });
  };

  return(
    <>
      <h1>CRUD Application</h1>

      <input type="text" placeholder="Enter name" onChange={(e) => setName(e.target.value)}/>

      <br /><br />

      <input type="text"  placeholder="Enter Adddress" onChange={(e) => setAddress(e.target.value)} />

      <br /><br />

      <button onClick={addStudent}>Add Student</button>
      {
        students.map((s)=>(
          <div key={s.id}>
            <h3>{s.name}</h3>
            <p>{s.address}</p>

            <button onClick={()=>deleteStudent(s.id)}>Delete</button>

            <button onClick={()=>updateStudent(s.id)}>Update</button>
            <hr />
          </div>
        ))
      }
    </>
  )
}

export default App;