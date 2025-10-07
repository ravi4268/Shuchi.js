import React,{useEffect, useState} from 'react'

const Api6 = () => {
const[name,setName]=useState("");
const[email,setEmail]=useState("");
const[password,setPassword]=useState("");
const[age,setAge]=useState("");
const[phone,setPhone]=useState(""); 
const[data,setData]=useState(null);
const[allData,setAllData]=useState([]); // Store all posts

useEffect(()=>{
    const fetchData=async()=>{
        try{
            const res=await fetch("https://jsonplaceholder.typicode.com/posts");
            const result=await res.json();
            setAllData(result);
        }catch(error){
            console.error("Error:",error);
        }
    };
    fetchData();
},[]);

const handleSubmit=async(e)=>{
    e.preventDefault();
    const newData={
        name:name,
        email:email,
        password:password,
        age:age,
        phone:phone,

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

const habdleChange=(e)=>{  
    const {name,value}=e.target;
    if(name==="name"){
        setName(value);
    }else if(name==="email"){
        setEmail(value);
    }
    else if(name==="password"){
        setPassword(value);
    }
    else if(name==="age"){
        setAge(value);
    }
    else if(name==="phone"){
        setPhone(value);    
    }
};



  return (
    <>
      <div style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
                background: "linear-gradient(120deg, #74b9ff 0%, #a29bfe 100%)"
            }}>
                <div style={{
                    background: "rgba(255,255,255,0.85)",
                    padding: "44px 32px",
                    borderRadius: "24px",
                    boxShadow: "0 12px 32px 0 rgba(52, 73, 94, 0.18), 0 1.5px 8px 0 rgba(52, 73, 94, 0.08)",
                    minWidth: "340px",
                    maxWidth: "440px",
                    border: "1.5px solid #dfe6e9",
                    backdropFilter: "blur(8px)",
                    animation: "fadeInCard 0.7s",
                    transition: "box-shadow 0.3s, border 0.3s"
                }}>
                    <style>
                        {`
                        @keyframes fadeInCard {
                            from { opacity: 0; transform: translateY(40px);}
                            to { opacity: 1; transform: translateY(0);}
                        }
                        ::-webkit-scrollbar {
                            width: 7px;
                            background: #dfe6e9;
                            border-radius: 8px;
                        }
                        ::-webkit-scrollbar-thumb {
                            background: #b2bec3;
                            border-radius: 8px;
                        }
                        `}
                    </style>
                    <h1 style={{
                        textAlign:"center",
                        marginBottom:"28px",
                        color:"#2d3436",
                        fontWeight: 700,
                        letterSpacing: "1px",
                        fontSize: "2.1rem",
                        textShadow: "0 2px 8px #dfe6e9"
                    }}>GET API Example</h1>
                    <form onSubmit={handleSubmit}>
                        <label style={{
                            fontWeight: 500,
                            color: "#636e72",
                            marginBottom: "6px",
                            display: "block"
                        }}>Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={name}
                            onChange={habdleChange}
                            style={{
                                width: "100%",
                                padding: "12px",
                                marginBottom: "18px",
                                borderRadius: "8px",
                                border: "1px solid #b2bec3",
                                fontSize: "16px",
                                transition: "border 0.2s",
                                outline: "none",
                                boxSizing: "border-box",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                            }}
                            onFocus={e => e.target.style.border = "1.5px solid #0984e3"}
                            onBlur={e => e.target.style.border = "1px solid #b2bec3"}
                        />
                        <label style={{
                            fontWeight: 500,
                            color: "#636e72",
                            marginBottom: "6px",
                            display: "block"
                        }}>Email</label>
                        <input
                            type="text"
                            name="email"
                            placeholder="Email"
                            value={email}
                            onChange={habdleChange}
                            style={{
                                width: "100%",
                                padding: "12px",
                                marginBottom: "18px",
                                borderRadius: "8px",
                                border: "1px solid #b2bec3",
                                fontSize: "16px",
                                transition: "border 0.2s",
                                outline: "none",
                                boxSizing: "border-box",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                            }}
                            onFocus={e => e.target.style.border = "1.5px solid #0984e3"}
                            onBlur={e => e.target.style.border = "1px solid #b2bec3"}
                        />
                        <label style={{
                            fontWeight: 500,
                            color: "#636e72",
                            marginBottom: "6px",
                            display: "block"
                        }}>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={password}
                            onChange={habdleChange}
                            style={{
                                width: "100%",
                                padding: "12px",
                                marginBottom: "18px",
                                borderRadius: "8px",
                                border: "1px solid #b2bec3",
                                fontSize: "16px",
                                transition: "border 0.2s",
                                outline: "none",
                                boxSizing: "border-box",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                            }}
                            onFocus={e => e.target.style.border = "1.5px solid #0984e3"}
                            onBlur={e => e.target.style.border = "1px solid #b2bec3"}
                        />
                        <label style={{
                            fontWeight: 500,
                            color: "#636e72",
                            marginBottom: "6px",
                            display: "block"
                        }}>Age</label>
                        <input
                            type="number"
                            name="age"
                            placeholder="Age"
                            value={age}
                            onChange={habdleChange}
                            style={{
                                width: "100%",
                                padding: "12px",
                                marginBottom: "18px",
                                borderRadius: "8px",
                                border: "1px solid #b2bec3",
                                fontSize: "16px",
                                transition: "border 0.2s",
                                outline: "none",
                                boxSizing: "border-box",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                            }}
                            onFocus={e => e.target.style.border = "1.5px solid #0984e3"}
                            onBlur={e => e.target.style.border = "1px solid #b2bec3"}
                        />
                        <label style={{
                            fontWeight: 500,
                            color: "#636e72",
                            marginBottom: "6px",
                            display: "block"
                        }}>Phone</label>
                        <input
                            type="number"
                            name="phone"
                            placeholder="Phone"
                            value={phone}
                            onChange={habdleChange}
                            style={{
                                width: "100%",
                                padding: "12px",
                                marginBottom: "22px",
                                borderRadius: "8px",
                                border: "1px solid #b2bec3",
                                fontSize: "16px",
                                transition: "border 0.2s",
                                outline: "none",
                                boxSizing: "border-box",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                            }}
                            onFocus={e => e.target.style.border = "1.5px solid #0984e3"}
                            onBlur={e => e.target.style.border = "1px solid #b2bec3"}
                        />
                        <button
                            type="submit"
                            style={{
                                width: "100%",
                                padding: "15px",
                                background: "linear-gradient(90deg, #0984e3 60%, #6c5ce7 100%)",
                                color: "#fff",
                                border: "none",
                                borderRadius: "10px",
                                fontSize: "18px",
                                fontWeight: "bold",
                                cursor: "pointer",
                                marginBottom: "12px",
                                boxShadow: "0 2px 12px #dfe6e9",
                                transition: "background 0.2s, transform 0.2s, box-shadow 0.2s"
                            }}
                            onMouseOver={e => {
                                e.target.style.background = "linear-gradient(90deg, #6c5ce7 60%, #0984e3 100%)";
                                e.target.style.boxShadow = "0 4px 16px #b2bec3";
                            }}
                            onMouseOut={e => {
                                e.target.style.background = "linear-gradient(90deg, #0984e3 60%, #6c5ce7 100%)";
                                e.target.style.boxShadow = "0 2px 12px #dfe6e9";
                            }}
                            onMouseDown={e => e.target.style.transform = "scale(0.98)"}
                            onMouseUp={e => e.target.style.transform = "scale(1)"}
                        >
                            Submit
                        </button>
                        {data && (
                            <div style={{
                                marginTop:"24px",
                                background: "rgba(241,242,246,0.95)",
                                padding: "18px",
                                borderRadius: "12px",
                                fontSize: "15px",
                                maxHeight: "200px",
                                overflowY: "auto",
                                wordBreak: "break-word",
                                boxShadow: "0 2px 8px #dfe6e9",
                                border: "1px solid #b2bec3"
                            }}>
                                <h3 style={{
                                    marginBottom:"12px",
                                    color: "#636e72",
                                    fontWeight: 600,
                                    fontSize: "1.1rem"
                                }}>Response Data:</h3>
                                <pre style={{
                                    background: "#dfe6e9",
                                    padding: "12px",
                                    borderRadius: "7px",
                                    fontSize: "14px",
                                    margin: 0,
                                    maxHeight: "140px",
                                    overflowY: "auto"
                                }}>{JSON.stringify(data,null,2)}</pre>
                            </div>
                        )}
                    </form>
                    {/* Show all posts from dummy API */}
                    <div style={{
                        marginTop:"36px",
                        background: "rgba(241,242,246,0.97)",
                        padding: "20px",
                        borderRadius: "14px",
                        fontSize: "15px",
                        maxHeight: "320px",
                        overflowY: "auto",
                        wordBreak: "break-word",
                        boxShadow: "0 2px 12px #dfe6e9",
                        border: "1px solid #b2bec3"
                    }}>
                        <h3 style={{
                            marginBottom:"14px",
                            color: "#636e72",
                            fontWeight: 700,
                            fontSize: "1.15rem"
                        }}>All Dummy API Data:</h3>
                        {allData.length > 0 ? (
                            <ul style={{paddingLeft:0, margin:0, listStyle:"none"}}>
                                {allData.map(post => (
                                    <li key={post.id} style={{
                                        marginBottom:"14px",
                                        padding:"12px",
                                        background:"#dfe6e9",
                                        borderRadius:"9px",
                                        boxShadow: "0 1px 4px #b2bec3",
                                        transition: "background 0.2s, box-shadow 0.2s",
                                        cursor: "pointer"
                                    }}
                                    onMouseOver={e => {
                                        e.currentTarget.style.background = "#b2bec3";
                                        e.currentTarget.style.boxShadow = "0 2px 8px #636e72";
                                    }}
                                    onMouseOut={e => {
                                        e.currentTarget.style.background = "#dfe6e9";
                                        e.currentTarget.style.boxShadow = "0 1px 4px #b2bec3";
                                    }}
                                    >
                                        <span style={{color:"#6c5ce7", fontWeight:600}}><strong>ID:</strong> {post.id}</span><br/>
                                        <span style={{color:"#0984e3", fontWeight:500}}><strong>Title:</strong> {post.title}</span><br/>
                                        <span style={{color:"#636e72"}}><strong>Body:</strong> {post.body}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div>Loading...</div>
                        )}
                    </div>
                </div>
            </div>
    </>
  )
}

export default Api6