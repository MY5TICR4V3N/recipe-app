import React from 'react'
import { Link } from 'react-router-dom'  // ✅ correct import
import { FaStopwatch } from 'react-icons/fa6'
import { FaHeart } from 'react-icons/fa'

const RecipeCard = ({ recipe }) => {
  return (
    <Link
      to={`/recipes/${recipe._id}`}
      className="bg-blue-50 border-t-4 border-purple-200 hover:shadow-lg transition-all duration-200 rounded-xl p-5 flex flex-col gap-2"
    >
      <h3 className="text-blue-500 font-bold text-xl">{recipe.title}</h3>

      <div className="flex items-center text-purple-500/80 text-sm gap-2">
        <FaStopwatch />
        <span>{recipe.time}</span>
      </div>

      <div className="text-red-500 self-end">
        <FaHeart />
      </div>
    </Link>
  )
}

export default RecipeCard
