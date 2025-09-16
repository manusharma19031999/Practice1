import React, { useEffect, useState } from "react";
import axios from "axios";

const AllProfiles = () => {
  const [profiles, setProfiles] = useState([]);

  const fetchProfiles = async () => {
    const response = await axios.get("http://localhost:4000/getProfiles");
    console.log(response.data);

    setProfiles(response.data.data);
  };

  useEffect(() => {
    fetchProfiles();
  }, []);
  return (
    <>
      {profiles.length > 0 ? (
        <table style={{ border: "2px solid red" }}>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((profile, index) => (
              <tr key={index}>
                <td>{profile._id}</td>
                <td>{profile.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <h3>Loading Profiles...</h3>
      )}
    </>
  );
};

export default AllProfiles;
