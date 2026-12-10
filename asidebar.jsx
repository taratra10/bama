import { FaChartPie, FaWallet,  FaUser } from 'react-icons/fa';
import { FaMessage} from "react-icons/fa6";
import { MdDashboard } from 'react-icons/md';
import { IoCheckbox } from "react-icons/io5";
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
const lien = [
    { id: 1, titre: "Tableau de bord", icone: <MdDashboard /> , url: "/dashboard", valeur :0},
    { id: 2, titre: "Membres", icone: <FaUser /> , url: "/membres" , valeur :1},
    { id: 3, titre: "Prediction", icone: <FaChartPie /> , url: "/prediction", valeur :2},
    { id: 4, titre: "Referendum", icone: <IoCheckbox /> , url: "/referendum", valeur :3},
    { id: 5, titre: "Message", icone: <FaMessage /> , url: "/message", valeur :4}
]
const Asidebar = () => {
  const [isClique , setIsClique] = useState(0);
  
return (
    <div className='bg-gray-900 w-[350px] h-[728px] font-thin'>
          <div className='flex mt-10 ml-10 flex-row gap-3 absolute'>
            <div className=''>
              <img src="logob.webp" className='w-[40px] h-[40px] rounded-lg' />
            </div>
            <div className='text-white text-xl mt-[-2px]'>
              <span className='text-yellow-400'>Ba</span>ma
              <p className='text-xs text-white'>
                Chaque ariary compte !
              </p>
            </div>
          </div>
          <div className='absolute mt-60 ml-14 flex flex-col gap-8 text-gray-600'>
            {lien.map((item) => (
              <NavLink
                to={item.url}
                key={item.id}
                onClick={() => setIsClique(item.valeur)}
                className={({ isActive }) =>
                  `group flex flex-row gap-4 p-2 w-48 rounded-lg cursor-pointer ${isActive ? 'bg-gray-800 text-yellow-400' : 'hover:bg-gray-800 hover:text-yellow-400'}`
                }
              >
                <div className='mt-[3px]'>
                  {item.icone}
                </div>
                <div>{item.titre}</div>
              </NavLink>
            ))}
          </div>
    </div>
);
}

export default Asidebar;