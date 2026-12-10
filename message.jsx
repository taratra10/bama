import { FaPaperPlane } from "react-icons/fa";

const liste = [
    { id: 1, profil: "./profil.png", nom: "Gael", pseudo: "Louga", date: '19:00', message: 'teste' },
    { id: 2, profil: "./dadtoa.jpg", nom: "Mahahenina", pseudo: "Dadtoa", date: '20:00', message: 'borega' },
    { id: 3, profil: "./bema.jpg", nom: "Alpha", pseudo: "Bema", date: '21:00', message: 'poulet poulet' },
    { id: 4, profil: "./sabe.jpg", nom: "Tafita", pseudo: "Ratsimoka", date: '19 dim 26', message: 'vous : ou est tu' }
]

const Message = () => {
    return (
        <div className="flex flex-row gap-3">
            <div className="w-[350px] h-[600px] border border-gray-200 mt-3 ml-3 rounded-lg font-normal">
                <div className='mt-5 ml-5 text-[20px]'>
                    Message
                </div>
                <div className='mt-5 ml-5'>
                    <input type="search" placeholder="Rechercher..." className=" rounded-lg bg-gray-100 border border-gray-300 h-[35px] w-[300px] p-4" />
                </div>
                <div className='mt-5 ml-5 flex flex-col gap-2'>
                    {liste.map((item) => (
                        <div
                            key={item.id}
                            className="w-[300px] h-[90px] border hover:bg-slate-100 cursor-pointer border-gray-200 rounded-lg flex items-center flex-row gap-5">
                            <div className="flex gap-2">
                                <div className="ml-2">
                                    <img src={item.profil} alt="" className="w-[60px] h-[60px] rounded-full" />
                                </div>
                                <div className="mt-1 text-[17px]">
                                    {item.nom}
                                    <p className="text-gray-500 text-[15px]">{item.message}</p>
                                </div>
                            </div>
                            <div className="ml-[200px] text-[10px] text-center w-[100px] font-semibold absolute">
                                {item.date}
                            </div>
                        </div>))}
                </div>
            </div>
            <div className="w-[750px] h-[600px] border border-gray-200 bg-gray-50 mt-3 ml-3 rounded-lg font-normal">
                <div className="bg-white mt-[10px] ml-[25px] w-[700px] h-[100px] rounded-lg flex flex-row gap-3 items-center shadow">
                    <img src="./dadtoa.jpg" alt="" className="rounded-full w-[60px] h-[60px] ml-[20px]" />
                    <div className="text-[20px]">
                    Mahahenina
                    <p className="text-gray-400 text-[15px]">Dadtoa</p>
                </div>
                <div className="bg-white flex flex-row gap-4 items-center absolute rounded-lg mt-[950px] w-[700px] h-[70px] shadow">
                    <div>
                        <input type="text" placeholder="Ecrire votre message..." className="bg-gray-100 p-4 w-[620px] h-[50px] rounded-lg ml-2" />
                    </div>
                    <div className="bg-yellow-300 rounded-full flex justify-center items-center hover:bg-yellow-400 cursor-pointer w-[45px] h-[45px] text-white">
                        <FaPaperPlane className="text-[20px]"/>
                    </div>
                </div>
                </div>
            </div>
        </div>
    )
}

export default Message;