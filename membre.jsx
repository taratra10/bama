import { FiMenu } from "react-icons/fi";
import { FaPlus, FaEye, FaPen, FaTrash } from "react-icons/fa";
import { LucideEllipsisVertical } from "lucide-react";
import { useState } from "react";

const liste = [
  { id: 1, profil: "./profil.png", nom: "Gael", pseudo: "Louga", compte: '70000 Ar', motivation: '75%', compteur: '0', color: 'bg-green-100', textcolor: 'text-green-500' },
  { id: 2, profil: "./dadtoa.jpg", nom: "Mahahenina", pseudo: "Dadtoa", compte: '50000 Ar', motivation: '50%', compteur: '1', color: 'bg-blue-100', textcolor: 'text-blue-500' },
  { id: 3, profil: "./bema.jpg", nom: "Alpha", pseudo: "Bema", compte: '30000 Ar', motivation: '30%', compteur: '2', color: 'bg-red-100', textcolor: 'text-red-500' },
  { id: 4, profil: "./sabe.jpg", nom: "Tafita", pseudo: "Ratsimoka", compte: '20000 Ar', motivation: '5%', compteur: '3', color: 'bg-red-100', textcolor: 'text-red-500' }
]

const Membres = () => {
  const [isDropdown, setIsDropdown] = useState(null);
  return (
    <div>
      <div className="flex">
        <div className="mt-8 ml-8 text-[20px] text-gray-900 font-semibold w-[1100px] p-4">
          Liste des membres
          <p className="text-[12px] ml-1 font-light">
            Voici tous les membres de l'application Bama
          </p>
        </div>
        <div className=" absolute ml-[550px] flex flex-row gap-2 mt-16 ">
          <div>
            <input type="search" placeholder="Rechercher..." className="shadow rounded-lg h-[35px] p-4" />
          </div>
          <div className="flex flex-row gap-2 w-[100px] h-[35px] rounded-lg justify-center items-center text-center p-4 border border-gray-200 hover:transform hover:scale-105 transition duration-300 ease-in-out cursor-pointer">
            Triage<FiMenu className="w-[20px] h-[20px] cursor-pointer" />
          </div>
          <div className=" flex flex-row gap-2 bg-gray-900 text-white w-[200px] h-[35px] rounded-lg justify-center items-center text-center p-4 hover:transform hover:scale-105 transition duration-300 ease-in-out cursor-pointer">
            <div><FaPlus className="w-[15px] h-[15px]" /></div>
            <div>Nouvelle membres</div>
          </div>
        </div>
      </div>
      <div className="ml-[40px] mt-5 rounded-lg shadow w-[1050px] h-[450px] bg-white">
        <table>
          <caption className="w-[1050px] ">
            <tr className=" h-[50px] flex bg-gray-50 justify-center items-center border-b-[1px] rounded-t-lg border-gray-200 ">
              <th className="w-[700px] font-normal text-center">
                Nom et pseudo
              </th>
              <th className="w-[700px] font-normal text-center">
                motivation
              </th>
              <th className="w-[700px] font-normal text-center">
                compteur
              </th>
              <th className="w-[700px] font-normal text-center">
                argent
              </th>
              <th className="w-[700px] font-normal text-center">
                action
              </th>
            </tr>
            {liste.map((item) => (
              <tr key={item.id} className="border-b-[1px] hover:bg-gray-100 border-gray-200 h-[70px] flex justify-center items-center">
                <th className="w-[700px] font-normal">
                  <div className="flex flex-row gap-2 ml-9">
                    <div>
                      <img src={item.profil} alt="" className="w-[40px] h-[40px] rounded-full" />
                    </div>
                    <div className="flex flex-col justify-start items-start">
                      {item.nom}
                      <p className="text-[14px] text-gray-500">{item.pseudo}</p>
                    </div>
                  </div>
                </th>
                <th className="w-[700px] font-normal flex justify-center items-center">
                  <div className={`w-[100px] font-normal ${item.color} ${item.textcolor} rounded-lg text-center`}>
                    {item.motivation}
                  </div>
                </th>
                <th className={`w-[700px] font-normal ${item.textcolor} rounded-lg`}>
                  {item.compteur}
                </th>
                <th className="w-[700px] font-normal">
                  {item.compte}
                </th>
                <th className="relative w-[700px] font-normal cursor-pointer">
                  <button 
                  title="Action"
                  onClick={() => setIsDropdown(isDropdown === item.id ? null : item.id)}
                  >
                    <LucideEllipsisVertical size={15} />
                  </button>
                  {isDropdown === item.id && (
                  <div className="absolute ml-[120px] mt-[-30px] bg-white shadow-lg rounded-lg w-[150px] h-[150px] p-4 z-40">
                    <div className="text-sm text-gray-700 mb-1 flex flex-row gap-2 rounded-lg hover:bg-gray-100 p-2 cursor-pointer">
                      <div className="mt-[-1px]">
                        <FaEye className="w-[15px] h-[15px] inline-block mr-2" />
                      </div>
                      <div>
                        Voir plus
                      </div> 
                    </div>
                    <div className="text-sm text-gray-700 mb-1 flex flex-row gap-2 rounded-lg hover:bg-gray-100 p-2 cursor-pointer">
                      <div className="mt-[-1px]">
                        <FaPen className="w-[15px] h-[15px] inline-block mr-2" />
                      </div>
                      <div>
                        Modifier
                      </div> 
                    </div>
                    <div className="text-sm text-red-500 mb-1 flex flex-row gap-2 rounded-lg hover:bg-red-100 p-2 cursor-pointer">
                      <div className="mt-[-1px]">
                        <FaTrash className="w-[15px] h-[15px] inline-block mr-2" />
                      </div>
                      <div>
                        Supprimer
                      </div> 
                    </div>
                  </div>)}
                </th>
              </tr>))}
          </caption>
        </table>
        <div className="bg-gray-50 w-[1000px] h-[60px] p-4 gap-[680px] flex items-center rounded-lg mt-7 ml-8">
          <div>
            PAGE 1
          </div>
          <div className="flex flex-row gap-2 ml-5">
            <div className="bg-gray-200 text-white p-2 rounded-lg w-[100px] text-center cursor-pointer">Preuve</div>
            <div className="bg-gray-500 text-white p-2 rounded-lg w-[100px] text-center hover:transform hover:scale-105 transition duration-200 ease-in-out cursor-pointer">Next</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Membres;