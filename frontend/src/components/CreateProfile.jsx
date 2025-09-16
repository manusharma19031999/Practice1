import React, { useState } from "react";
import axios from "axios";

const CreateProfile = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await axios.post("http://localhost:4000/addProfile", {
      id,
      name,
    });

    if (response.data.success) {
      alert("Profile Created Successfully !!");
      setId("");
      setName("");
    }
  };
  return (
    <div>
      CreateProfile
      <form
        style={{
          border: "2px solid black",
          maxWidth: "fit-content",
          padding: "1rem",
        }}
        onSubmit={handleSubmit}
      >
        <label htmlFor="id">ID: </label>
        <input
          type="text"
          placeholder="Enter Id for profile"
          value={id}
          onChange={(e) => {
            setId(e.target.value);
          }}
        />
        <br />
        <br />

        <label htmlFor="name">Name: </label>
        <input
          type="text"
          placeholder="Enter name for profile"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <br />
        <br />

        <button type="submit">Create Profile</button>
      </form>
    </div>
  );
};

export default CreateProfile;
