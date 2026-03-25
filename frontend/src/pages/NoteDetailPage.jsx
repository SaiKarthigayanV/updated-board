import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { ArrowLeftIcon, TrashIcon } from "lucide-react";
import api from "../lib/axios"; // your axios instance
import toast from "react-hot-toast";

const NoteDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // 🔹 Fetch Note
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data); // make sure backend returns the note directly
      } catch (err) {
        console.error("Error fetching note:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  // 🔹 Delete Note
  const handleDelete = async () => {
    try {
      await api.delete(`/notes/${id}`);
      navigate("/");
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // 🔹 Update Note
  const handleUpdate = async () => {
    try {
      setSaving(true);
      await api.put(`/notes/${id}`, note);
      toast.success("Note has been successfully changed...")
      navigate("/")
    } catch (err) {
      console.error("Update failed:", err);
    } finally {
      setSaving(false);
    }
  };

  // 🔹 Loading state
  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  // 🔹 If note not found
  if (!note) {
    return <div className="text-center py-10">Note not found</div>;
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8 max-w-2xl">

        {/* 🔹 Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <Link to="/" className="btn btn-ghost">
            <ArrowLeftIcon className="h-5 w-5" />
            Back to Notes
          </Link>

          <button
            onClick={handleDelete}
            className="btn btn-error btn-outline"
          >
            <TrashIcon className="h-5 w-5" />
            Delete
          </button>
        </div>

        {/* 🔹 Card */}
        <div className="card bg-base-100">
          <div className="card-body">

            <h2 className="card-title text-2xl mb-4">
              Edit Note
            </h2>

            <div className="flex flex-col gap-4">

              {/* Title */}
              <div>
                <label className="block mb-1">Title</label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={note.title || ""}
                  onChange={(e) =>
                    setNote({ ...note, title: e.target.value })
                  }
                />
              </div>

              {/* Description */}
              <div>
                <label className="block mb-1">Description</label>
                <textarea
                  className="textarea textarea-bordered w-full"
                  rows="4"
                  value={note.description || ""}
                  onChange={(e) =>
                    setNote({ ...note, description: e.target.value })
                  }
                />
              </div>

              {/* Save Button */}
              <button
                onClick={handleUpdate}
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NoteDetailPage;