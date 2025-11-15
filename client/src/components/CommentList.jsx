import { useComment } from "../context/CommentContext";
import { CommentItem } from "./CommentItem";

export function CommentList() {
  const { comments } = useComment();

  const buildTree = (parent = null) =>
    comments
      .filter((c) => c.parentId === parent)
      .map((c) => (
        <CommentItem key={c.id} comment={c} replies={buildTree(c.id)} />
      ));

  return <div>{buildTree()}</div>;
}
