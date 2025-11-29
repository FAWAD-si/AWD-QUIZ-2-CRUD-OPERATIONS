import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import homebg from "../assets/home-bg.jpeg";

export default function Home() {
  const [userName, setUserName] = useState("");
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const username = localStorage.getItem("username");
    if (!token) {
      navigate("/login");
    } else if (username) {
      setUserName(username);
    }
    fetchNotes();
  }, [navigate, token]);

  // Fetch all notes
  const fetchNotes = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/notes/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Create a new note
  const onSubmit = async (data) => {
    try {
      const res = await fetch("http://localhost:5000/api/notes/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      const newNote = await res.json();
      if (res.ok) {
        setNotes((prev) => [newNote.newNote, ...prev]);
        reset();
      } else {
        alert(newNote.message || "Error adding note");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete note
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/notes/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setNotes((prev) => prev.filter((note) => note._id !== id));
      } else {
        alert(data.message || "Error deleting note");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Edit note
  const handleEdit = async (id) => {
    const note = notes.find((n) => n._id === id);
    const newHeading = prompt("Edit Heading:", note.heading);
    const newDescription = prompt("Edit Description:", note.description);
    if (!newHeading || !newDescription) return;

    if (newHeading.length < 10 || newDescription.length < 10) {
      alert("Both heading and description must be at least 10 characters");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/notes/edit/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          heading: newHeading,
          description: newDescription,
        }),
      });
      const updated = await res.json();
      if (res.ok) {
        setNotes((prev) => prev.map((n) => (n._id === id ? updated.note : n)));
      } else {
        alert(updated.message || "Error updating note");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="relative  min-h-screen flex flex-col justify-start items-center text-center px-6 overflow-hidden pt-12">
      <img
        src={homebg}
        alt="Students preparing for exams"
        className="absolute inset-0 w-full h-full object-cover opacity-15"
      />
      <div className="absolute inset-0 bg-linear-to-b from-blue-950/80 via-blue-950/70 to-blue-950/90"></div>

      <div className="relative z-10 max-w-3xl text-white w-full">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
          {userName ? (
            <>
              Welcome, <span className="text-blue-300">{userName}</span> 👋
            </>
          ) : (
            <>
              Welcome to <span className="text-blue-300">AceIT</span>
            </>
          )}
        </h2>

        {/* Create Note Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-10 flex flex-col gap-4 bg-blue-950/50 p-6 rounded-lg shadow-lg"
        >
          <h3 className="text-2xl font-bold text-blue-200 mb-2">
            Create a New Note
          </h3>

          <input
            type="text"
            placeholder="Heading"
            {...register("heading", { required: true, minLength: 10 })}
            className="w-full px-4 py-3 rounded-md text-black bg-white bg-opacity-90 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition-all"
          />
          {errors.heading && (
            <span className="text-red-400 text-sm mt-1 block font-medium">
              Heading must be at least 10 characters
            </span>
          )}

          <textarea
            placeholder="Description"
            {...register("description", { required: true, minLength: 10 })}
            className="w-full px-4 py-3 rounded-md text-black bg-white bg-opacity-90 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition-all resize-none h-32"
          />
          {errors.description && (
            <span className="text-red-400 text-sm mt-1 block font-medium">
              Description must be at least 10 characters
            </span>
          )}

          <button
            type="submit"
            className="px-6 py-2 bg-blue-700 text-white rounded font-semibold hover:bg-blue-600 transition-all"
          >
            Create
          </button>
        </form>

        {/* Notes List */}
        <div className="mt-10 flex flex-col gap-4">
          {loading ? (
            <p className="text-blue-200">Loading notes...</p>
          ) : notes.length === 0 ? (
            <p className="text-blue-200">No notes created yet</p>
          ) : (
            notes.map((note) => (
              <div
                key={note._id}
                className="bg-blue-900/60 p-4 rounded shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
              >
                <div className="text-left">
                  <h4 className="text-xl font-bold text-blue-300">
                    {note.heading}
                  </h4>
                  <p className="text-blue-100">{note.description}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(note._id)}
                    className="px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-400 transition-all"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(note._id)}
                    className="px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
