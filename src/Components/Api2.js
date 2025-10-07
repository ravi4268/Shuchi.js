import React, { useState } from "react";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [description, setDescription] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title,
            body: body,
            description: description,
            name: name,
            age: age,
            phone: phone,
          }),
        }
      );

          if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    setTitle('');
    setBody('');
    setDescription('');
    setName('');
    setAge('');
    setPhone('');
  } catch (error) {
    console.error("Error submitting post:", error);}

};
  return (
    <div>
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="body">Body:</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          ></textarea>
          <br />
          <label htmlFor="description">description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
          <br />
          <label htmlFor="name">name:</label>
          <textarea
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          ></textarea>
          <br />
          <label htmlFor="age">age:</label>
          <textarea
            id="age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          ></textarea>
          <br />
          <label htmlFor="phone">Phone:</label>
          <textarea
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit">Submit Post</button>
      </form>
    </div>
  );
}

export default CreatePost;
