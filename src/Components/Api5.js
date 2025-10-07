import React,{useState} from 'react'

const Api5 = () => {
const[name,setName]=useState("");
const[email,setEmail]=useState("");
const[password,setPassword]=useState("");
const[age,setAge]=useState("");
const[data,setData]=useState(null);

const handleSubmit=async(e)=>{
    e.preventDefault();
    const newData={
        name:name,
        email:email,
        password:password,
        age:age,
    };
    try{
        const res=await fetch("https://jsonplaceholder.typicode.com/posts",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(newData),
        });
        const result=await res.json();
        setData(result);
    }catch(error){
        console.error("Error:",error);
    }
};

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "#f5f6fa"
    }}>
      <div style={{
        background: "#fff",
        padding: "32px 40px",
        borderRadius: "12px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        minWidth: "350px",
        textAlign: "center"
      }}>
        <h2 style={{marginBottom: "24px", color: "#2d3436"}}>POST API Example</h2>
        <form onSubmit={handleSubmit}>
          <div style={{marginBottom: "18px"}}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #dfe6e9",
                fontSize: "16px"
              }}
            />
          </div>
          <div style={{marginBottom: "18px"}}>
            <input
              type="text"
              name="email"
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #dfe6e9",
                fontSize: "16px"
              }}
            />
          </div>
          <div style={{marginBottom: "18px"}}>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #dfe6e9",
                fontSize: "16px"
              }}
            />
          </div>
          <div style={{marginBottom: "18px"}}>
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={age}
              onChange={(e)=>setAge(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #dfe6e9",
                fontSize: "16px"
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "#0984e3",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              cursor: "pointer",
              fontWeight: "bold",
              marginBottom: data ? "20px" : "0"
            }}
          >
            Submit
          </button>
        </form>
        {data && (
          <div style={{
            marginTop:"20px",
            background: "#f1f2f6",
            padding: "16px",
            borderRadius: "8px",
            textAlign: "left"
          }}>
            <h3 style={{marginBottom: "8px"}}>Response Data:</h3>
            <pre style={{fontSize: "14px"}}>{JSON.stringify(data,null,2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}     

export default Api5