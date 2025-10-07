import React, { useState } from 'react'

const Shuchi = () => {
const[name,setName]=useState("");
const[email,setEmail]=useState("");
const[password,setPassword]=useState("");
const[error,setError]=useState("");

const handleLogin=()=>{
// Always show success alert and clear error
alert("Login Successful");
setError("");
localStorage.setItem("name",name);
localStorage.setItem("email",email);
localStorage.setItem("password",password);
}

const handleLogout=()=>{
// Clear localStorage and reset states
localStorage.clear();
setName("");
setEmail("");
setError("");
setPassword("");
alert("Logged out successfully");
}

const handleChange=(e)=>{
const {name,value}=e.target;
if(name==="name"){
    setName(value);
}else if(name==="email"){
    setEmail(value);
}
else if(name==="password"){
    setPassword(value);
}
}

return (
<>
<div style={{display: "flex",justifyContent: "center",alignItems: "center",height: "100vh",padding: "20px",boxSizing: "border-box",
fontFamily: "Arial, sans-serif",border: "1px solid navy",boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
background: "linear-gradient(45deg,#dfe6e9,#b2bec3)"}}>

<div style={{background: "#fff",padding: "32px 40px",borderRadius: "12px",boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
minWidth: "340px"}}>

<h1 style={{marginBottom: "24px",color: "#2d3436",fontWeight: "600",fontSize: "2rem",textAlign: "center"}}>Login Form</h1>
<div style={{ marginBottom: "16px" }}>
<label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Name</label>

<input type="text" name="name" placeholder="Enter Name" value={name} onChange={handleChange}
style={{width: "100%",padding: "8px",borderRadius: "6px",border: "1px solid #dfe6e9"}}/>
</div>

<div style={{ marginBottom: "16px" }}>
<label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Email</label>

<input type="email" name="email" placeholder="Enter Email" value={email} onChange={handleChange}
style={{width: "100%",padding: "8px",borderRadius: "6px",border: "1px solid #dfe6e9"}}/>
</div>
<div style={{ marginBottom: "24px" }}>
<label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Password</label>

<input type="password" name="password" placeholder="Enter Password" value={password} onChange={handleChange}
style={{width: "100%",padding: "8px",borderRadius: "6px",border: "1px solid #dfe6e9"}}
/>
</div>
{error && <div style={{ color: "red", marginBottom: "12px" }}>{error}</div>}

<button onClick={handleLogin}
style={{width: "100%",padding: "10px",borderRadius: "6px",border: "none",backgroundColor: "#0984e3",color: "#fff",
fontWeight: "600",cursor: "pointer",marginBottom: "12px",boxShadow: "0 2px 8px rgba(0,0,0,0.1)",transition: "background-color 0.3s"}}
onMouseOver={e => e.target.style.backgroundColor = "#74b9ff"}
onMouseOut={e => e.target.style.backgroundColor = "#0984e3"}>Login</button>

<button onClick={handleLogout}style={{width: "100%",padding: "10px",borderRadius: "6px",border: "none",backgroundColor: "#d63031",
color: "#fff",fontWeight: "600",cursor: "pointer",boxShadow: "0 2px 8px rgba(0,0,0,0.1)",transition: "background-color 0.3s"}}
onMouseOver={e => e.target.style.backgroundColor = "#ff7675"}
onMouseOut={e => e.target.style.backgroundColor = "#d63031"}>Logout</button>
</div>
</div>
</>
)
}

export default Shuchi