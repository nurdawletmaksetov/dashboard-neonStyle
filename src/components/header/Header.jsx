import { useMediaQuery } from "@mantine/hooks"
import { MenuIcon } from "lucide-react";

const Header = ({ isMenuToggled, setIsMenuToggled }) => {
    const isMedium = useMediaQuery("(max-width: 1024px)");
    return (
        <>
            <div className="py-6 font-sans">
                <header className="flex items-center justify-between mb-6">
                    {isMedium && (
                        <button onClick={() => setIsMenuToggled(!isMenuToggled)}>
                            <MenuIcon className="drop-shadow-[0_0_8px_#00f0ff] text-text" size={18} />
                        </button>
                    )}
                    <div className="flex items-center gap-4">
                        <div className="text-xl md:text-2xl font-bold text-cyan drop-shadow-[0_0_8px_#00f0ff]">ASQOT AI</div>
                        <div className="rounded hidden md:flex px-3 py-1 text-sm bg-panel drop-shadow-[0_0_10px_#00000099]">Dashboard</div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="px-3 py-2 rounded text-cyan drop-shadow-[0_0_8px_#00f0ff]">Profile</button>
                        <button className="px-3 py-2 rounded text-pink drop-shadow-[0_0_8px_#ff4ecb]">🔔</button>
                    </div>
                </header>
            </div>
        </>
    )
}

export default Header