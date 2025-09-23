import React, { useState } from 'react'
import logo from '../assets/mainLogo.png'
import { useNavigate } from 'react-router-dom'
import AuthPopup from './AuthPopup'
const Header = () => {
    const navigate = useNavigate();
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [isLogin, setIsLogin] = useState(true);
    const handleOpenPopup = (loginMode) => {
        setIsLogin(loginMode);
        setIsPopupOpen(true);
    };
    return (
        <div className='sticky top-0 z-50 bg-white shadow-md border-b border-b-gray-400'>
            <div className='container mx-auto px-4 flex items-center justify-between text-lg py-4'>
                {/* Left Logo */}
                <img
                    onClick={() => navigate("/")}
                    className="w-44 cursor-pointer"
                    src={logo}
                    alt=""
                />
                {/* Middle Navigations */}
                <div className="md:flex items-start gap-5 font-medium">
                    <div className="group text-center">
                        <button className="cursor-pointer" onClick={() => navigate("/")}>Home</button>
                        <hr className="border-none outline-none h-1 bg-orange-400 w-0 transition-all duration-300 ease-in-out group-hover:w-full " />
                    </div>

                    <div className="group text-center">
                        <button className="cursor-pointer" onClick={() => navigate("/all-recipes")}>All Recipes</button>
                        <hr className="border-none outline-none h-1 bg-orange-400 w-0 transition-all duration-300 ease-in-out group-hover:w-full " />
                    </div>

                    <div className="group text-center">
                        <button className="cursor-pointer" onClick={() => navigate("/create-recipe")}>Create Recipe</button>
                        <hr className="border-none outline-none h-1 bg-orange-400 w-0 transition-all duration-300 ease-in-out group-hover:w-full " />
                    </div>
                </div>

                {/* Authentication */}
                <div className='flex items-center gap-4'>
                    {/* Log in button */}
                    <button onClick={() => handleOpenPopup(true)} className="px-5 py-2 rounded-full border border-orange-500 text-orange-500 font-semibold cursor-pointer
                hover:bg-orange-500 hover:text-white 
                transition-all duration-300 transform
                hover:scale-110
                shadow-md shadow-orange-400/50
                active:scale-95 active:shadow-sm">
                        Log in
                    </button>

                    {/* Sign up button */}
                    <button onClick={() => handleOpenPopup(false)} className="px-5 py-2 rounded-full bg-orange-500 text-white font-semibold cursor-pointer
                shadow-lg shadow-orange-500/50 
                hover:bg-orange-600 
                transition-all duration-300 transform
                hover:scale-110
                active:scale-95 active:shadow-sm">
                        Sign up
                    </button>
                </div>
            </div>
            <AuthPopup
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
                isLogin={isLogin}
            />
        </div>
    )
}

export default Header