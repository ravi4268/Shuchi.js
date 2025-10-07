import React,{useState} from 'react'
const Api7 = () => {
const[username,setUsername]=useState("");
const[email,setEmail]=useState("");
const[password,setPassword]=useState("");
const[country,setCountry]=useState("");
const[error,setError]=useState("");

const handleLogin=()=>{
// Always show success alert and clear error
alert("Login Successful");
setError("");
localStorage.setItem("username",username);
localStorage.setItem("email",email);
localStorage.setItem("password",password);
localStorage.setItem("country",country);
} 

alert("Login Successful");
setError("");
localStorage.setItem("username",username);
localStorage.setItem("email",email);
localStorage.setItem("password",password);

const handlelogout=()=>{
localStorage.removeItem("username");
localStorage.removeItem("email");
localStorage.removeItem("password");
localStorage.removeItem("country");
alert("Logged out successfully");
}
          
return (
<div style={{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",
padding:"20px",boxSizing:"border-box",fontFamily:"Arial, sans-serif",
border:"1px solid navy",boxShadow:"0 4px 16px rgba(0,0,0,0.1)",background:"linear-gradient(45deg,#dfe6e9,#b2bec3)"}}>
  
<div style={{background:"#fff",padding:"32px 40px",borderRadius:"12px",boxShadow:"0 4px 16px rgba(0,0,0,0.08)",minWidth:"340px"}}>
<h1 style={{marginBottom:"24px",color:"#2d3436",fontWeight:"600",fontSize:"2rem",textAlign:"center"}}>Login Form</h1>
<div style={{marginBottom:"16px"}}>
<label style={{display:"block",marginBottom:"6px",fontWeight:"500"}}>Username</label>
<input type="text" placeholder="Enter username" value={username} onChange={(e)=>setUsername(e.target.value)}
style={{width:"100%",padding:"8px",borderRadius:"6px",border:"1px solid #dfe6e9"}}/>
</div>

<div style={{marginBottom:"16px"}}>
<label style={{display:"block",marginBottom:"6px",fontWeight:"500"}}>Email</label>
<input type="email" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)}
style={{width:"100%",padding:"8px",borderRadius:"6px",border:"1px solid #dfe6e9"}}/>
</div>

<div style={{marginBottom:"16px"}}>
<label style={{display:"block",marginBottom:"6px",fontWeight:"500"}}>Password</label>
<input type="password" placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)}
style={{width:"100%",padding:"8px",borderRadius:"6px",border:"1px solid #dfe6e9"}}/>
</div>

<div style={{marginBottom:"24px"}}>
<label style={{display:"block",marginBottom:"6px",fontWeight:"500"}}>Country</label>
<input type="text" placeholder="Enter country" value={country} onChange={(e)=>setCountry(e.target.value)}
style={{width:"100%",padding:"8px",borderRadius:"6px",border:"1px solid #dfe6e9"}}/>
</div>

<div style={{display:"flex",gap:"12px",justifyContent:"center",marginBottom:"12px"}}>
<button onClick={handleLogin} style={{background:"#0984e3",color:"#fff",border:"none",borderRadius:"6px",
padding:"10px 24px",fontWeight:"500",cursor:"pointer",fontSize:"1rem"}}>Login</button>

<button onClick={handlelogout} style={{background:"linear-gradient(45deg,#d63031,#fd79a8)",color:"#fff",border:"none",
borderRadius:"6px",padding:"10px 24px",fontWeight:"500",cursor:"pointer",fontSize:"1rem"}}>Logout</button>


</div>
{error && <p style={{color:"#d63031",textAlign:"center",marginBottom:"16px"}}>{error}</p>}
<div style={{marginTop:"18px",background:"linear-gradient(45deg,#d63031,#fd79a8)",borderRadius:"8px",padding:"16px"}}>
<h3 style={{marginBottom:"10px",color:"#636e72",fontWeight:"600"}}>Stored Credentials:</h3>
<p style={{margin:"4px 0"}}><strong>Username:</strong> {localStorage.getItem("username")}</p>
<p style={{margin:"4px 0"}}><strong>Email:</strong> {localStorage.getItem("email")}</p>
<p style={{margin:"4px 0"}}><strong>Password:</strong> {localStorage.getItem("password")}</p> 
<p style={{margin:"4px 0"}}><strong>Country:</strong> {localStorage.getItem("country")}</p>
</div>
</div>
</div>
);
}

export default Api7