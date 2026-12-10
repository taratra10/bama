import {FaPen, FaCheckCircle,FaFileSignature} from "react-icons/fa";
import { FaHandHoldingUsd } from "react-icons/fa";
const liste_membre = [{ id: 0, nom: "Tous les membres" },
{ id: 1, nom: "Gael" },
{ id: 2, nom: "Mahaenina" },
{ id: 3, nom: "Alpha" },
{ id: 4, nom: "Tafita" },
{ id: 5, nom: "Sento" },
{ id: 6, nom: "Lafatra" },
{ id: 7, nom: "Bruce" },
{ id: 8, nom: "Wisslaire" },
{ id: 9, nom: "Faneva" }]

const Prediction = () => {
  return (
    <div>
      <div className="flex">
        <div className="mt-8 ml-8 text-[20px] text-gray-900 font-semibold w-[1100px] p-4">
          Prediction
          <p className="text-[12px] ml-1 font-light">
            La prédiction permet d’anticiper les résultats futurs.
          </p>
        </div>
        <div className=" absolute ml-[870px] flex flex-row gap-2 mt-16 ">
          <div className="text-[15px] mt-1 text-white bg-gray-900 h-[30px] rounded-lg flex p-4 items-center hover:transform hover:scale-105 transition duration-300 ease-in-out cursor-pointer">
            <FaPen className=" mr-2" />
            Modification d'engagement
          </div>
        </div>
      </div>
      <div className="ml-[40px] mt-5 rounded-lg w-[1060px] border border-gray-200 h-[150px] bg-gray-50 flex">
              <div className=" flex flex-col mt-5 ml-5">
              <div >
                Estimation financière
              </div>
              <div className="text-[30px] font-semibold mt-2 ml-2">
                700 000 Ar
              </div>
              <div className="text-[15px] mt-1 bg-yellow-400 h-[30px] rounded-lg flex p-4 items-center">
                membre selectionné : Gael 
              </div>
            </div>
            <div className=" absolute ml-[840px] flex flex-col gap-2 mt-10 ">
              <div className="text-[15px] mt-1 ml-1 flex items-center">
                Selectionner un membre
              </div>
          <select
            name="membre"
            id="membre"
            className="px-3 py-2 border border-gray-200 bg-white text-gray-900 text-sm w-[200px] h-[40px] rounded-lg cursor-pointer outline-none"
          >

            {liste_membre.map((membre) => (
              <option key={membre.id} value={membre.nom}>
                {membre.nom}
              </option>
            ))}
          </select>
        </div>  
      </div>
      <div className="ml-[40px] mt-5 flex flex-row gap-6 rounded-lg ">
            <div className="bg-white border border-gray-200  w-[300px] h-[300px] rounded-lg ">
              <div className="text-[15px] mt-4 ml-4">
                Statistiques 
              </div>
              <div className="bg-gray-50 border border-gray-200 w-[270px] h-[60px] rounded-lg ml-4 mt-4 flex items-center">
                 <div className="absolute text-[15px] ml-4 bg-yellow-400 w-[40px] h-[40px] rounded-lg flex justify-center items-center">
                  <FaHandHoldingUsd className="text-white text-[20px]" />
                  </div> 
                  <div className="absolute text-[13px] ml-[70px]">
                    Montant versé 
                    <p className="text-[18px] font-semibold">
                      700 000 Ar
                    </p>
                  </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 w-[270px] h-[60px] rounded-lg ml-4 mt-4 flex items-center">
                 <div className="absolute text-[15px] ml-4 bg-yellow-400 w-[40px] h-[40px] rounded-lg flex justify-center items-center">
                  <FaFileSignature className="text-white text-[20px]" />
                  </div> 
                  <div className="absolute text-[13px] ml-[70px]">
                    Estimation Precaire 
                    <p className="text-[18px] font-semibold">
                      700 000 Ar
                    </p>
                  </div>
              </div>
            </div>
            <div className="bg-white border border-gray-200 w-[735px] h-[300px] rounded-lg flex justify-center items-center">
              
            </div>
      </div>
    </div>
  )
}

export default Prediction;