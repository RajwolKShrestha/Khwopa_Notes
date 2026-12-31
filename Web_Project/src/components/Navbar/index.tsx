import { Link } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import khwopaLogo from "../../assets/KhwopaCollegeOfEngineeringLogo.webp";

function Navbar(){
    return(
        <header className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-xs">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 flex items-center justify-between">
                <div className="flex items-left gap-3">
                    <img 
                        src={khwopaLogo} 
                        alt="Khwopa College Logo" 
                        className="h-12 w-12 object-contain"
                    />
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Khwopa Notes</h1>
                        <p className="text-xs text-gray-500">Khwopa College of Engineering</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Link 
                        to="/" 
                        className="flex items-center gap-2 text-gray-600 hover:text-red-600 px-3 py-2.5 rounded-xl transition"
                        title="Sign Out"
                    >
                        <FaSignOutAlt className="text-lg" />
                        <span className="hidden sm:inline">Sign Out</span>
                    </Link>
                    
                </div>
            </div>
        </header>
    );
};

export default Navbar;