import { useState,useEffect } from "react";
import './App.css';

function App(){
  const [users,setUsers]=useState([]);
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [editingId,setEditingId]=useState(null);

  useEffect(()=>{
    fetch("http://localhost:5000/users")
    .then((res)=>res.json())
    .then((data)=>setUsers(data));
  },[]);

  const addUser = () => {
    // if(!name||!email) return;
    fetch("http://localhost:5000/users", {
      method : "POST",
      headers : {"Content-Type" : "application/json"},
      body : JSON.stringify({name,email}),
    })
    .then((res) => res.json())
    .then((newUser) => {
      setUsers([...users,newUser]);
      setName("");
      setEmail("");
    });
  };
  const editUser=(user)=>{
    if(editingId === null){
      setEditingId(user._id);
      setName(user.name);
      setEmail(user.email);
    }
    if(editingId === user._id){
      fetch( `http://localhost:5000/users/${user._id}`,{
        method: "PUT",
        headers: {"Content-Type":"application/json"},
        body:JSON.stringify({name,email}),
      })
        .then((res)=>res.json())
        .then((updatedUser)=>{
          setUsers(users.map((u)=>(u._id===user._id?updatedUser:u)));
          setEditingId(null);
          setName("");
          setEmail("");
        });   
    }
  }

const deleteUser = (id) => {
  fetch(`http://localhost:5000/users/${id}`, {
    method: "DELETE",
  })
  .then((res) => res.json())
  .then(() => {
    setUsers(users.filter((u) => u.id !== id));
  });
};


  return(
    <div>
      <h1>User List</h1>
      <input  value={name} placeholder="Name" onChange={(e) => setName(e.target.value)}/>
      <input  value={email} placeholder="Email" onChange={(e) => setEmail(e.target.value)}/>
      <button onClick={addUser}>Add</button>
      <ul>
        {users.map((u)=>(
          <li key={u._id}>
            {u.name}-{u.email}
          <button type="button" onClick={()=> editUser(u)}>
            {editingId ===u._id?"Save" : "Edit"}
          </button>
          <button type="button" onclick={()=>deleteUser(u._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;