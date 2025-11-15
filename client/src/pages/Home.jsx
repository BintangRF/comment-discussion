import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { CommentList } from "../components/CommentList";
import { getComments, postComment } from "../api/comments";
import { useAuth } from "../context/AuthContext";
import { CommentContext } from "../context/CommentContext";
import { Link } from "react-router-dom";

export function Home() {
  const { user, logout } = useAuth();
  const qc = useQueryClient();
  const [text, setText] = useState("");

  const { data: comments = [] } = useQuery({
    queryKey: ["comments"],
    queryFn: getComments,
  });

  const mutation = useMutation({
    mutationFn: postComment,
    onSuccess: () => qc.invalidateQueries(["comments"]),
  });

  const handleReply = (parentId, commentText) => {
    if (!user) return alert("Please login to comment");

    mutation.mutate({
      text: commentText,
      parentId,
    });
  };

  const handleSubmit = () => {
    if (!text.trim()) return;
    handleReply(null, text);
    setText("");
  };

  const value = { comments, handleReply };

  return (
    <CommentContext.Provider value={value}>
      <div className="max-w-3xl mx-auto p-8">
        <h1 className="text-3xl font-extrabold mb-6 text-center">Discussion</h1>

        {user ? (
          <div className="mb-8 bg-gray-50 p-6 rounded-lg shadow-sm">
            <p className="mb-3 text-lg">
              Hi, <span className="font-semibold">{user.username}</span>
            </p>

            <div className="flex gap-2 mb-4">
              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>

            <textarea
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-purple-400 focus:outline-none resize-none"
              rows={4}
              placeholder="Write a comment…"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button
              onClick={handleSubmit}
              className="mt-3 w-full bg-purple-600 hover:bg-purple-700 text-white font-medium px-4 py-2 rounded transition"
            >
              Submit
            </button>
          </div>
        ) : (
          <div className="mb-8 p-6 bg-gray-50 rounded-lg shadow-sm text-center">
            <p>
              Please{" "}
              <Link
                to="/signin"
                className="text-blue-500 underline hover:text-blue-600"
              >
                login
              </Link>{" "}
              or{" "}
              <Link
                to="/signup"
                className="text-blue-500 underline hover:text-blue-600"
              >
                signup
              </Link>{" "}
              to comment.
            </p>
          </div>
        )}

        <CommentList />
      </div>
    </CommentContext.Provider>
  );
}
