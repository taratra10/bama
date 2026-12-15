import { Import, LogIn } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const Login = () => {
    const [isDropdwn, SetIsDropdown] = useState(false);
    return (
        <div className="flex flex-row gap-2 mt-[800px] ml-[-20px] overflow-hidden rounded-lg shadow w-[900px] h-[500px]">
            <div className="">
                <img src="logob.webp" alt="" className="w-[70px] h-[70px] mt-[100px] ml-[210px] absolute z-50 rounded-lg" />
                <span className="text-3xl text-white absolute z-50 mt-[200px] ml-[170px]">
                    Bienvenue !
                    <p className="text-yellow-300 text-[17px] ml-[-15px]">Gèrez.Partagez.Gagnez</p>
                </span>
                <div className="bg-black/50 z-40 w-[450px] h-[460px] rounded-lg absolute mt-[20px] ml-[20px]"></div>
                <img src="vola.png" alt="vola" className="absolute w-[450px] h-[460px] mt-[20px] ml-[20px] rounded-lg brightness-50" />
            </div>
            <div className="mt-[50px] ml-[480px]">
                <div className="absolute text-[25px] ml-[70px] text-center font-semibold">
                    Connexion à Bama
                    <p className="text-[13px] font-normal">Connectez-vous pour accèder à votre compte</p>
                </div>
                <div className="ml-[20px]">
                    <div className="mt-[80px] mb-3">
                        Choisir votre profil
                    </div>
                    <div className="bg-gray-50 flex flex-row gap-4 hover:bg-gray-100 cursor-pointer border border-gray-300 rounded-lg z-50 w-[250px] h-[70px] mb-[20px]">
                        <div>
                            <img src="profil.png" alt="tsamety" className="rounded-full w-[50px] h-[50px] mt-2 ml-2" />
                        </div>
                        <div className="mt-2 text-[20px]">
                            Gael
                            <p className="text-[15px] mt-[-5px] text-gray-500 font-normal">
                                Louga
                            </p>
                        </div>
                        <button onClick={() => SetIsDropdown(!isDropdwn)}>
                            <ChevronDown className="ml-[80px]" />
                        </button>
                        {isDropdwn && (
                        <div className="absolute bg-white text-center w-[250px] h-[50px] border ml-[-1px] border-gray-400 rounded-b-md mt-[62px]">
                            <span>Aucun utilisateur</span>
                        </div> )}
                    </div>
                    <div className="mb-[10px] mt-[30px]">
                        Votre mot de passe
                    </div>
                    <div>
                        <input type="password" className="bg-gray-50 border border-gray-300 rounded p-4 w-[250px] h-3" placeholder=".................." />
                        <p className="absolute text-[13px] ml-[130px] cursor-pointer hover:text-yellow-400 mt-2">Mot de passe oublier ?</p>
                    </div>
                </div>
                <div className="bg-yellow-400 flex justify-center items-center rounded-lg p-4 w-[300px] h-[40px] mt-[60px] ml-[40px] hover:bg-yellow-500 cursor-pointer">
                    <LogIn /> <span className="ml-[20px]">Se connecter</span>
                </div>
                <p className="ml-[40px] text-[14px] mt-[20px]">Vous n'avez pas de compte ? <span className="text-yellow-400 cursor-pointer hover:underline">Créer un compte</span></p>
            </div>
        </div>
    )
}

export default Login;