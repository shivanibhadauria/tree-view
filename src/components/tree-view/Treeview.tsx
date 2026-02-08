import { useState } from "react"
import type { TreeNode } from "./types"
import TreeItem from "./Treeitem"

const initialTree: TreeNode[] = [
  { id: "1", name: "Root A", isExpanded: false },
  { id: "2", name: "Root B", isExpanded: false },
]

const TreeView = () => {
  const [tree, setTree] = useState<TreeNode[]>(initialTree)

  const toggleNode = (id: string) => {
    const update = (nodes: TreeNode[]): TreeNode[] =>
      nodes.map(n =>
        n.id === id
          ? { ...n, isExpanded: !n.isExpanded }
          : n.children
          ? { ...n, children: update(n.children) }
          : n
      )
    setTree(update)
  }

  const addNode = (parentId: string) => {
    const newNode: TreeNode = {
      id: `${parentId}-${Date.now()}`,
      name: "New Node",
      isExpanded: false,
    }

    const update = (nodes: TreeNode[]): TreeNode[] =>
      nodes.map(n =>
        n.id === parentId
          ? {
              ...n,
              isExpanded: true,
              children: [...(n.children ?? []), newNode],
            }
          : n.children
          ? { ...n, children: update(n.children) }
          : n
      )

    setTree(update)
  }

  const editNode = (id: string, name: string) => {
    const update = (nodes: TreeNode[]): TreeNode[] =>
      nodes.map(n =>
        n.id === id
          ? { ...n, name }
          : n.children
          ? { ...n, children: update(n.children) }
          : n
      )
    setTree(update)
  }

  const deleteNode = (id: string) => {
    if (!confirm("Delete this node and its children?")) return
    const remove = (nodes: TreeNode[]): TreeNode[] =>
      nodes
        .filter(n => n.id !== id)
        .map(n => ({
          ...n,
          children: n.children ? remove(n.children) : undefined,
        }))
    setTree(remove)
  }

  return (
    <div className="mx-auto mt-10 max-w-xl rounded-lg border bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">
        Tree View
      </h2>

      <div className="space-y-1">
        {tree.map(node => (
          <TreeItem
            key={node.id}
            node={node}
            onToggle={toggleNode}
            onAdd={addNode}
            onEdit={editNode}
            onDelete={deleteNode}
          />
        ))}
      </div>
    </div>
  )
}

export default TreeView
