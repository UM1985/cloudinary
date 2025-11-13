import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfileList = () => {
  const [profiles, setProfiles] = useState([]);
  const navigate = useNavigate();

  // Fetch profiles
  const fetchProfiles = async () => {
    try {
      const res = await axios.get("http://localhost:5000/profiles");
      setProfiles(res.data);
    } catch (err) {
      console.error("Error fetching profiles:", err);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  // Delete profile
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this profile?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/profiles/${id}`);
      alert("Profile deleted successfully!");
      fetchProfiles(); // Refresh list
    } catch (err) {
      console.error("Error deleting profile:", err);
      alert("Failed to delete profile.");
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5 fw-bold text-primary">All Profiles</h2>

      <div className="row g-4">
        {profiles.map((p) => (
          <div key={p.id} className="col-sm-6 col-md-4 col-lg-3">
            <div
              className="card border-0 shadow-lg h-100 text-center p-2"
              style={{
                borderRadius: "15px",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 5px 10px rgba(0,0,0,0.1)";
              }}
            >
              <div className="overflow-hidden rounded-top">
                <img
                  src={p.image}
                  alt={p.name}
                  className="card-img-top"
                  style={{
                    height: "220px",
                    objectFit: "cover",
                    transition: "transform 0.4s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>

              <div className="card-body">
                <h5 className="card-title text-uppercase fw-semibold text-dark">{p.name}</h5>
                <p className="card-text text-muted">{p.email}</p>
                <div className="d-flex justify-content-center gap-2 mt-3">
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => navigate(`/edit/${p.id}`)}
                  >
                    <i className="bi bi-pencil-square"></i> Edit
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleDelete(p.id)}
                  >
                    <i className="bi bi-trash3"></i> Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {profiles.length === 0 && (
        <div className="text-center mt-5">
        </div>
      )}
    </div>
  );
};
          <p className="text-muted fs-5">No profiles found.</p>

export default ProfileList;
