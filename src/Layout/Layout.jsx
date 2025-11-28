import { Outlet } from "react-router-dom";
import Header from "../components/header/Header"
import Sidebar from "../components/sidebar/Sidebar"
import { Container } from "../container/container"
import { useState } from "react";

const Layout = () => {
    const [isMenuToggled, setIsMenuToggled] = useState(false);
    return (
        <>
            <div className="text-texts">
                <Container>
                    <Header
                        isMenuToggled={isMenuToggled}
                        setIsMenuToggled={setIsMenuToggled}
                    />
                    <div className="flex">
                        <Sidebar
                            isMenuToggled={isMenuToggled}
                            setIsMenuToggled={setIsMenuToggled}
                        />
                        <Outlet />
                    </div>
                </Container>
            </div>
        </>
    )
}

export default Layout