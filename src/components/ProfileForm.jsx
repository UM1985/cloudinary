import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const CLOUD_NAME = "dars3d9ni"; // from Cloudinary dashboard
const UPLOAD_PRESET = "react_unsigned"; // your unsigned preset
const API_URL = "http://localhost:5000/profiles";

const ProfileForm = () => {
  const { id } = useParams(); // get id for editing
  const navigate = useNavigate();
  const { register, handleSubmit, reset, setValue } = useForm();
  const [uploading, setUploading] = useState(false);
  const [existingImage, setExistingImage] = useState(null);

  // 🟦 Fetch profile data if editing
  useEffect(() => {
    if (id) {
      axios
        .get(`${API_URL}/${id}`)
        .then((res) => {
          const data = res.data;
          setValue("name", data.name);
          setValue("email", data.email);
          setExistingImage(data.image);
        })
        .catch((err) => console.error("Error fetching profile:", err));
    }
  }, [id, setValue]);

  // 🟩 Handle Submit (Add or Update)
  const onSubmit = async (data) => {
    try {
      setUploading(true);
      let imageUrl = existingImage;

      // ✅ Upload new image only if selected
      if (data.image && data.image.length > 0) {
        const formData = new FormData();
        formData.append("file", data.image[0]);
        formData.append("upload_preset", UPLOAD_PRESET);

        const uploadRes = await axios.post(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
          formData
        );

        imageUrl = uploadRes.data.secure_url;
      }

      const profileData = {
        name: data.name,
        email: data.email,
        image: imageUrl,
      };

      if (id) {
        // 🟨 Update existing profile
        await axios.put(`${API_URL}/${id}`, profileData);
        alert("Profile updated successfully!");
      } else {
        // 🟩 Create new profile
        await axios.post(API_URL, profileData);
        alert("Profile added successfully!");
      }

      reset();
      navigate("/");
    } catch (err) {
      console.error("Upload error details:", err.response ? err.response.data : err.message);
      alert("Something went wrong!");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="card shadow-lg p-4 mx-auto mt-5" style={{ maxWidth: "450px" }}>
      <h3 className="text-center mb-4 text-primary fw-bold">
        {id ? "Update Profile" : "Add New Profile"}
      </h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="form-label fw-semibold">Full Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter name"
            {...register("name", { required: true })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter email"
            {...register("email", { required: true })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Profile Image</label>
          <input
            type="file"
            accept="image/*"
            className="form-control"
            {...register("image")}
          />
          {existingImage && (
            <div className="text-center mt-3">
              <img
                src={existingImage}
                alt="Existing"
                className="rounded"
                style={{
                  height: "120px",
                  width: "120px",
                  objectFit: "cover",
                  border: "2px solid #ddd",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
              <p className="text-muted small mt-1">(Current Image)</p>
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={uploading}>
          {uploading ? "Uploading..." : id ? "Update Profile" : "Add Profile"}
        </button>
      </form>
    </div>
  );
};

export default ProfileForm;
