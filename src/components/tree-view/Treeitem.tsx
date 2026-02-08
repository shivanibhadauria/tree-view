import { useEffect, useState } from "react"
import type { TreeNode } from "./types"

type Props = {
  node: TreeNode
  onToggle: (id: string) => void
  onAdd: (id: string) => void
  onEdit: (id: string, name: string) => void
  onDelete: (id: string) => void
}

const TreeItem = ({ node, onToggle, onAdd, onEdit, onDelete }: Props) => {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(node.name)

  useEffect(() => setValue(node.name), [node.name])

  const save = () => {
    if (!value.trim()) return
    onEdit(node.id, value)
    setEditing(false)
  }

  return (
    <div className="ml-4">
      <div className="flex items-center gap-2 rounded px-2 py-1 hover:bg-gray-100">
        {/* expand / collapse */}
        <button
          onClick={() => onToggle(node.id)}
          className="w-4 text-center font-mono text-gray-500"
        >
          {node.isExpanded ? "−" : "+"}
        </button>

        {/* name / edit */}
        {editing ? (
          <input
            value={value}
            autoFocus
            onChange={e => setValue(e.target.value)}
            onBlur={save}
            onKeyDown={e => e.key === "Enter" && save()}
            className="rounded border px-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        ) : (
          <span
            onDoubleClick={() => setEditing(true)}
            className="cursor-pointer text-sm text-gray-800"
          >
            {node.name}
          </span>
        )}

        {/* actions */}
        <button
          onClick={() => onAdd(node.id)}
          className="ml-2 text-xs text-blue-600 hover:underline"
        >
          Add
        </button>

        <button
          onClick={() => onDelete(node.id)}
          className="text-xs text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>

      {node.isExpanded &&
        node.children?.map(child => (
          <TreeItem
            key={child.id}
            node={child}
            onToggle={onToggle}
            onAdd={onAdd}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
    </div>
  )
}

export default TreeItem
