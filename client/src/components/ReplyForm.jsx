import { useState } from "react";
import { useComment } from "../context/CommentContext";

export function ReplyForm({ parentId, onClose }) {
  const [text, setText] = useState("");
  const { handleReply } = useComment();

  const submit = () => {
    if (!text.trim()) return;
    handleReply(parentId, text);
    setText("");
    if (onClose) onClose();
  };

  return (
    <div className="mt-2">
      <textarea
        className="w-full border p-2 rounded"
        placeholder="Write a reply…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={submit}
        className="mt-2 text-white bg-purple-600 px-3 py-1 rounded"
      >
        Submit
      </button>
    </div>
  );
}
