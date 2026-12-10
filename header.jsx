import { useState, useEffect } from 'react';
import { FaUser , FaBell} from 'react-icons/fa'
import { MdWifiOff, MdWifi } from 'react-icons/md';
const Header = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);
    return (
        <div className="bg-white p-3 flex flex-row gap-[720px] rounded-lg absolute mt-2 ml-[360px] w-[1150px]">
            <div className="text-black ml-5 flex flex-row gap-3">
                <div>
                    <img className="rounded-full w-12 h-12" src="./profil.png" alt="profil" />
                </div>
                <div>Mr SYLLA <p className="text-xs text-gray-400 font-medium">Andrianasolo Gael</p></div>
            </div>
            <div className="flex flex-row gap-1">
                <div>
                    {isOnline ? (<>
                        <div className="bg-green-100 text-green-500 text-[14px] flex gap-2 justify-center items-center text-center rounded-lg w-40 h-8 ml-[-100px] mt-2">
                            <div><MdWifi /></div>
                            <div>Connecté</div>
                        </div>
                    </>) : (<>
                        <div className="bg-red-100 text-red-500 text-[14px]  flex gap-2 justify-center items-center text-center rounded-lg w-40 h-8 ml-[-100px] mt-2">
                            <MdWifiOff />
                            <div>Pas Connexion</div>
                        </div> </>)}
                </div>
                <div className="w-8 h-8 p-2 rounded-full bg-gray-300 flex justify-center items-center mt-2 ml-5">
                    <FaUser className='w-[20px] h-[20px] text-gray-50' />
                </div>
                <div className="w-8 h-8 p-2 rounded-full bg-gray-300 flex justify-center items-center mt-2 ml-5">
                    <FaBell className='w-[20px] h-[20px] text-gray-50' />
                </div>
            </div>
        </div>
    );
}

export default Header;