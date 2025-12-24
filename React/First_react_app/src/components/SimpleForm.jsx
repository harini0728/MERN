// import { useState } from "react";

// function SimpleForm() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   function handleSubmit(e) {
//     e.preventDefault();

//     if (name === "" || email === "") {
//       setMessage("Please fill all fields.");
//     } else if (!email.includes("@")) {
//       setMessage("Enter a valid email address.");
//     } else {
//       setMessage("Form submitted successfully!");
//     }
//   }

//   return (
//     <div>
//       <h2>Registration Form</h2>

//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name: </label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//         </div>

//         <br />

//         <div>
//           <label>Email: </label>
//           <input
//             type="text"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </div>

//         <br />

//         <button type="submit">Submit</button>
//       </form>

//       <p>{message}</p>
//     </div>
//   );
// }
// export default SimpleForm;