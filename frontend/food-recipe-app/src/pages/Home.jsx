import React, { useState, useEffect } from 'react'
import home from '../assets/home.png'
import { toast } from 'react-hot-toast'
import homebg from '../assets/homebg.jpg'
import Navbar from '../components/Navbar'
import Footer from '../components/footer'
import api from '../lib/axios'
import RecipeCard from '../components/RecipeCard'

const Home = () => {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await api.get('/recipes')
        console.log(res.data)
        setRecipes(res.data)
      } catch (error) {
        console.error('error fetching recipes', error)
      }
    }
    fetchRecipe()
  }, [])

  const handleClick = () => {
    toast.success('Let’s share your recipe!')
  }

  return (
    <>
      <Navbar />
      {/* Hero Section */}
      <div
        className="min-h-screen bg-cover bg-no-repeat flex items-center justify-center px-6 md:px-20"
        style={{ backgroundImage: `url(${homebg})` }}
      >
        <div className="flex flex-col md:flex-row items-center gap-10 w-full max-w-6xl py-16">
          {/* Left Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl font-bold text-white mb-4">Food Recipe</h1>
            <p className="text-lg text-white mb-6">
              Discover, cook, and share mouth-watering recipes from around the world. Whether you're a beginner or a seasoned chef, we’ve got something delicious for everyone!
            </p>
            <button
              onClick={handleClick}
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl shadow-md transition"
            >
              Share Your Recipe
            </button>
          </div>

          {/* Right Image */}
          <div className="flex-1">
            <img
              src={home}
              alt="Dish"
              className="w-full max-w-sm md:max-w-md object-cover"
            />
          </div>
        </div>
      </div>

      {/* Recipes Grid Section */}
      {recipes.length > 0 && (
        <div className="px-6 md:px-20 py-12 bg-white">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">Popular Recipes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}

          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Home
