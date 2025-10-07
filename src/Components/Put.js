import React, { useState } from "react";

const PutAndPatchApi = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [response, setResponse] = useState(null);

  const handlePut = async (e) => {
    e.preventDefault();

    const updatedData = {
      title: title,
      body: body,
      userId: 2,           
    };

    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });
              

      const data = await res.json();
      setResponse(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handlePatch = async (e) => {
    e.preventDefault();

    const partialUpdate = {
      title: title, 
    };

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(partialUpdate),
      });

      const data = await res.json();
      setResponse(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>PUT & PATCH API Example</h1>
      <form>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <br />
        <textarea
          placeholder="Enter body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <br />
        <br />

        {/* PUT button */}
        <button onClick={handlePut}>Update with PUT</button>
        &nbsp; &nbsp;
        {/* PATCH button */}
        <button onClick={handlePatch}>Update with PATCH</button>
      </form>

      {response && (
        <div style={{ marginTop: "20px" }}>
          <h3>API Response:</h3>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default PutAndPatchApi;
