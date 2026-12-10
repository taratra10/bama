import { FaCalendarDays } from "react-icons/fa6";
import { FaMoneyBillWave, FaCheckCircle, FaTimesCircle, FaExclamationTriangle, FaEye, FaRocket } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";

const cadre = [
    { id: 1, titre: "Argent Total", valeur: '70000 Ar', icone: <FaMoneyBillWave /> },
    { id: 2, titre: "Effecif payé", valeur: '2', icone: <FaCheckCircle /> },
    { id: 3, titre: "Effectif non payé", valeur: '3', icone: <FaTimesCircle /> },
    { id: 4, titre: "Effecif en danger", valeur: '4', icone: <FaExclamationTriangle /> }
]

const liste = [
    { id: 1, profil: "./profil.png", nom: "Gael", pseudo: "Louga", compte: '70000 Ar', motivation: '75%', compteur: '0', color: 'bg-green-100', textcolor: 'text-green-500' },
    { id: 2, profil: "./dadtoa.jpg", nom: "Mahahenina", pseudo: "Dadtoa", compte: '50000 Ar', motivation: '50%', compteur: '1', color: 'bg-blue-100', textcolor: 'text-blue -500' },
    { id: 3, profil: "./bema.jpg", nom: "Alpha", pseudo: "Bema", compte: '30000 Ar', motivation: '30%', compteur: '2', color: 'bg-red-100', textcolor: 'text-red-500' }
]

const Dashboard = () => {
    return (
        <div>
            <div className="flex flex-row">
                <div className="mt-8 ml-8 text-[20px] text-gray-900 font-semibold w-[1100px] p-4">
                    Tableau de Bord
                    <p className="text-[12px] ml-1 font-light">
                        Voici le tableau de bord de l'application Bama
                    </p>
                </div>
                <div className="ml-[-130px] flex flex-row gap-2 mt-16 bg-gray-900 text-white w-[100px] h-[35px] rounded-lg justify-center items-center text-center p-4">
                    <div><FaCalendarDays className="w-[15px] h-[15px]" /></div>
                    <div>J-15</div>
                </div>
            </div>
            <div className="flex flex-row gap-2">
                {cadre.map((item) => (
                    <div key={item.id} className='bg-gray-50 w-[238px] h-[150px] rounded-lg p-4 mt-5 ml-8'>
                        <div className="flex flex-row gap-3">
                            <div className="w-[40px] h-[40px] rounded-lg bg-yellow-400 shadow-md text-white flex justify-center items-center">
                                {item.icone}
                            </div>
                            <h3 className="text-[16px]">{item.titre}</h3>
                        </div>
                        <p className="text-[20px] mt-[10px] text-center font-semibold text-gray-900">{item.valeur}</p>
                        <div className="bg-gray-100 w-[150px] h-[20px] p-4 flex justify-center items-center rounded-lg mt-3 ml-8 hover:transform hover:scale-105 transition duration-300 ease-in-out cursor-pointer">
                            <FaEye /> <span className="ml-2">voir plus</span>
                        </div>
                    </div>
                ))}</div>
            <div className='flex flex-row gap-9 mt-8 ml-8'>
                <div className="bg-white w-[800px] h-[300px] shadow rounded-md">
                    <div className="flex flex-col gap-2">
                            <div className="mt-4 ml-5">
                                Classement des membres par argent
                            </div>
                            <div className="group">
                                <FiMenu className="absolute mt-[-20px] ml-[750px] w-[20px] h-[20px] cursor-pointer"/>
                                <div className ="absolute bg-white shadow hidden group-hover:block w-[100px] h-[50px] mt-[-20px] ml-[650px] rounded-lg p-4">
                                    Trier par
                                </div>
                            </div>
                        </div>
                    <div>
                        {liste.map((item) =>
                            <table key={item.id} className="mt-5 ml-10">
                                <caption className="w-[700px]">
                                    <tr className=" h-[50px] flex justify-center items-center border-b-[1px] border-gray-200">
                                        <th className="w-[300px] font-normal">
                                            {item.id}
                                        </th>
                                        <th className="w-[500px] font-normal">
                                            <div className="flex flex-row gap-2">
                                                <div>
                                                    <img src={item.profil} alt="" className="w-[40px] h-[40px] rounded-lg" />
                                                </div>
                                                <div className="flex flex-col gap-0 justify-start items-start">
                                                    {item.nom}
                                                    <p className="text-[14px] text-gray-500">{item.pseudo}</p>
                                                </div>
                                            </div>
                                        </th>
                                        <th className="w-[400px] font-normal">
                                            {item.compte}
                                        </th>
                                        <th className={`w-[350px] font-normal ${item.color} ${item.textcolor} rounded-lg`}>
                                            {item.motivation}
                                        </th>
                                        <th className="w-[350px] font-normal">
                                            {item.compteur}
                                        </th>
                                    </tr>
                                </caption>
                            </table>
                        )}
                    </div>
                </div>
                <div className="bg-white w-[230px] h-[300px] shadow rounded-md">
                    <div className="flex flex-row gap-2 mt-2 ml-2">
                        <div className="rounded-lg bg-yellow-50 mt-4 ml-4 w-[40px] h-[40px] flex justify-center items-center">
                            <FaRocket className="text-yellow-400 w-[20px] h-[20px]" />
                        </div>
                        <div className="ml-2 mt-3">
                            Motivation
                            <p className="text-[14px] ">Globale</p>
                        </div>
                    </div>
                    <div className="mt-8 ml-10 flex flex-row">
                        <div className="bg-[conic-gradient(#FACC15_0%_40%,#fef9c3_40%_60%,#FACC15_60%_100%)] rounded-full w-[150px] h-[150px]">
                        </div>
                        <div className="absolute rounded-full w-[130px] h-[130px] bg-white mt-[10px] ml-[10px] flex items-center justify-center">
                            <div className="flex flex-col items-center justify-center text-[20px]">
                                85%
                                <p className="text-[14px] bg-yellow-50 text-yellow-400 rounded-lg p-2">Succès</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Dashboard;