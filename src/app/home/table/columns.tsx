"use client"

import { ColumnDef } from "@tanstack/react-table"
import { useState } from "react"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Company = {
  name: string
  grade: "A" | "B" | "C" | "D" | "E" | "F"
  score: number
  website_url: string
  website_linkedin_url: string
}

interface EditableCellProps {
  value: string | number
  onChange: (value: string | number) => void
  type?: "text" | "number" | "select"
  options?: string[]
}

function EditableCell({ value, onChange, type = "text", options }: EditableCellProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [tempValue, setTempValue] = useState(value)

  const handleSave = () => {
    onChange(type === "number" ? Number(tempValue) : tempValue)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setTempValue(value)
    setIsEditing(false)
  }

  if (isEditing) {
    if (type === "select" && options) {
      return (
        <select
          value={tempValue}
          onChange={(e) => setTempValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave()
            if (e.key === "Escape") handleCancel()
          }}
          autoFocus
          className="w-full border rounded px-2 py-1"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      )
    }

    return (
      <input
        type={type}
        value={tempValue}
        onChange={(e) => setTempValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSave()
          if (e.key === "Escape") handleCancel()
        }}
        autoFocus
        className="w-full border rounded px-2 py-1"
      />
    )
  }

  return (
    <div
      onClick={() => setIsEditing(true)}
      className="cursor-pointer hover:bg-gray-100 p-2 rounded"
    >
      {value}
    </div>
  )
}

export const createColumns = (onDataChange: (rowIndex: number, field: keyof Company, value: string | number) => void): ColumnDef<Company>[] => [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row, getValue }) => (
      <EditableCell
        value={getValue() as string}
        onChange={(value) => onDataChange(row.index, "name", value)}
        type="text"
      />
    ),
  },
  {
    accessorKey: "grade",
    header: "Grade",
    cell: ({ getValue }) => (
      <div className="p-2 text-center font-semibold">
        {getValue() as string}
      </div>
    ),
  },
  {
    accessorKey: "score",
    header: "Value",
    cell: ({ row, getValue }) => (
      <EditableCell
        value={getValue() as number}
        onChange={(value) => onDataChange(row.index, "score", value)}
        type="number"
      />
    ),
  },
  {
    accessorKey: "website_url",
    header: "Website",
    cell: ({ row, getValue }) => (
      <EditableCell
        value={getValue() as string}
        onChange={(value) => onDataChange(row.index, "website_url", value)}
        type="text"
      />
    ),
  },
  {
    accessorKey: "website_linkedin_url",
    header: "LinkedIn",
    cell: ({ row, getValue }) => (
      <EditableCell
        value={getValue() as string}
        onChange={(value) => onDataChange(row.index, "website_linkedin_url", value)}
        type="text"
      />
    ),
  },
]