'use client'

import { useState } from 'react'

interface SortDropdownProps {
  onSortChange: (sortBy: string) => void
  defaultValue?: string
}

export default function SortDropdown({
  onSortChange,
  defaultValue = 'relevance'
}: SortDropdownProps) {
  const [sortBy, setSortBy] = useState(defaultValue)

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    setSortBy(value)
    onSortChange(value)
  }

  return (
    <select
      value={sortBy}
      onChange={handleChange}
      className="rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
    >
      <option value="relevance">Relevance</option>
      <option value="engagement">Engagement</option>
      <option value="price">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="newest">Newest</option>
    </select>
  )
}'use client'

import { useState } from 'react'

interface SortDropdownProps {
  onSortChange: (sortBy: string) => void
  defaultValue?: string
}

export default function SortDropdown({
  onSortChange,
  defaultValue = 'relevance'
}: SortDropdownProps) {
  const [sortBy, setSortBy] = useState(defaultValue)

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    setSortBy(value)
    onSortChange(value)
  }

  return (
    <select
      value={sortBy}
      onChange={handleChange}
      className="rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
    >
      <option value="relevance">Relevance</option>
      <option value="engagement">Engagement</option>
      <option value="price">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="newest">Newest</option>
    </select>
  )
}