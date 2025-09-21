import React from 'react'
import Header from './components/Header'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from './Pages/Homepage';
import AllRecipes from './Pages/AllRecipes';
import CreateRecipe from './Pages/CreateRecipe';
const App = () => {
  return (
    <div>
      <Header/>
        
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/all-recipes" element={<AllRecipes />} />
            <Route path="/create-recipe" element={<CreateRecipe />} />
          </Routes>
       

    </div>
  )
}

export default App