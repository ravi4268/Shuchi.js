import React, { useState } from "react";

const Api4 = () => {
  const [formData, setFormData] = useState({
    title: "",
    body: "",
    userId: "",
  });
  const [responseData, setResponseData] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await res.json();
      setResponseData(data);
      console.log("Response:", data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>POST API Example</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Enter title"
          value={formData.title}
          onChange={handleChange}
          style={{ margin: "8px", padding: "5px" }}
        />
        <br />
        <input
          type="text"
          name="body"
          placeholder="Enter body"
          value={formData.body}
          onChange={handleChange}
          style={{ margin: "8px", padding: "5px" }}
        />
        <br />
        <input
          type="text"
          name="userId"
          placeholder="Enter user ID"
          value={formData.userId}
          onChange={handleChange}
          style={{ margin: "8px", padding: "5px" }}
        />
        <br />
        <button type="submit" style={{ marginTop: "10px", padding: "5px 15px" }}>
          Submit
        </button>
      </form>

      {responseData && (
        <div style={{ marginTop: "30px" }}>
          <h2>Response:</h2>
          <pre>{JSON.stringify(responseData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default Api4;
