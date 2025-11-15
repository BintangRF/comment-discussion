import { useState } from "react";
import { ReplyForm } from "./ReplyForm";

export function CommentItem({ comment, replies }) {
  const [open, setOpen] = useState(false);

  const formattedDate = new Date(comment.date).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="bg-white rounded-lg p-4 mb-3 ml-6">
      <div className="flex">
        <img
          src={comment.avatar || "/avatar.png"}
          className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-purple-500"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-purple-700">{comment.author}</p>
            <p className="text-xs text-gray-400">{formattedDate}</p>
          </div>
          <p className="mt-2 text-gray-800">{comment.text}</p>

          <button
            className="mt-3 text-purple-600 underline text-sm hover:text-purple-800 transition-colors duration-150"
            onClick={() => setOpen(!open)}
          >
            Reply
          </button>

          {open && (
            <div className="mt-2">
              <ReplyForm parentId={comment.id} onClose={() => setOpen(false)} />
            </div>
          )}
        </div>
      </div>

      {replies.length > 0 && (
        <div className="mt-4 ml-6 border-l-2 border-purple-200 pl-4">
          {replies}
        </div>
      )}
    </div>
  );
}
