import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@mantine/hooks"
import { X } from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = ({ isMenuToggled, setIsMenuToggled }) => {
    const isMedium = useMediaQuery("(max-width: 1024px)");
    const [lang, setLang] = useState("UZ");
    const menuRef = useRef(null);

    useEffect(() => {
        if (!isMedium) return;

        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuToggled(false);
            }
        };

        if (isMenuToggled) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMenuToggled, isMedium]);

    const links = [
        { name: "Dashboard", link: "/" },
        { name: "Documents", link: "/documents" },
        { name: "Forecast", link: "/forecast" },
        { name: "Complaints", link: "/complaints" },
        { name: "RAG", link: "/rag" },
        { name: "Verification", link: "/verification" },
        { name: "Settings", link: "/settings" },
    ]

    return (
        <>
            {!isMedium && (
                <aside className="lg:col-span-2 border bg-panel border-cyan/10 rounded p-4 w-[20%] h-full">
                    <nav className="flex flex-col gap-3">
                        {links.map((i) => (
                            <NavLink
                                key={i.name}
                                to={i.link}
                                className="text-left px-3 py-2 rounded hover:translate-x-1 transition text-cyan"
                            >
                                {i.name}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="mt-6">
                        <div className="text-xs mb-2 text-cyan">Multi-language</div>
                        <div className="flex gap-2">
                            {["UZ", "RU", "EN"].map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLang(l)}
                                    className={`flex-1 py-2 rounded ${lang === l
                                        ? "ring-2 ring-offset-1 ring-cyan shadow-[0_0_10px_rgba(0,240,255,0.7)]"
                                        : "text-cyan"
                                        }`}
                                >
                                    {l}
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>
            )}
            {isMedium && (
                <aside
                    ref={menuRef}
                    className={`
            fixed left-0 top-0 z-40 w-[260px] h-full bg-background
            border border-cyan/10 rounded p-4
            transform transition-transform duration-300
            ${isMenuToggled ? "translate-x-0" : "-translate-x-full"}
        `}
                >
                    <div className="flex justify-end">
                        <button onClick={() => setIsMenuToggled(false)}>
                            <X />
                        </button>
                    </div>

                    <nav className="flex flex-col gap-3">
                        {links.map((i) => (
                            <NavLink
                                key={i.name}
                                to={i.link}
                                onClick={() => setIsMenuToggled(false)}
                                className="text-left px-3 py-2 rounded hover:translate-x-1 transition text-cyan"
                            >
                                {i.name}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="mt-6">
                        <div className="text-xs mb-2 text-cyan">Multi-language</div>
                        <div className="flex gap-2">
                            {["UZ", "RU", "EN"].map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLang(l)}
                                    className={`flex-1 py-2 rounded ${lang === l
                                        ? "ring-2 ring-offset-1 ring-cyan shadow-[0_0_10px_rgba(0,240,255,0.7)]"
                                        : "text-cyan"
                                        }`}
                                >
                                    {l}
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>
            )}
        </>
    );
};

export default Sidebar;
