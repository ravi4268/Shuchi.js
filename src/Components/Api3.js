import React, { useState } from 'react';

function Api3() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [description, setDescription] = useState("");
  const [name, setName] = useState("");         
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { title, body, description, name, age, phone };
    console.log("Submitting:", data);

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
                           
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      } else {
        console.log("Form submitted successfully!");
      } 
      
      const result = await response.json();
      console.log("Response from API:", result);

      setTitle("");
      setBody("");
      setDescription("");
      setName("");
      setAge("");
      setPhone("");

    } catch (error) {   
      console.error("Error submitting post:", error);
    }
  }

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
        maxWidth: "400px"
      }}>
        <h2 style={{marginBottom: "24px", color: "#2d3436", textAlign: "center"}}>Create New Post</h2>
        <form onSubmit={handleSubmit}>
          <div style={{marginBottom: "18px"}}>
            <label htmlFor="title" style={{display: "block", marginBottom: "6px", fontWeight: "bold"}}>Title:</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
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
            <label htmlFor="description" style={{display: "block", marginBottom: "6px", fontWeight: "bold"}}>Description:</label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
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
            <label htmlFor="body" style={{display: "block", marginBottom: "6px", fontWeight: "bold"}}>Body:</label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #dfe6e9",
                fontSize: "16px",
                minHeight: "60px"
              }}
            />
          </div>
          <div style={{marginBottom: "18px"}}>
            <label htmlFor="name" style={{display: "block", marginBottom: "6px", fontWeight: "bold"}}>Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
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
            <label htmlFor="age" style={{display: "block", marginBottom: "6px", fontWeight: "bold"}}>Age:</label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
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
            <label htmlFor="phone" style={{display: "block", marginBottom: "6px", fontWeight: "bold"}}>Phone:</label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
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
              fontWeight: "bold"
            }}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Api3;
