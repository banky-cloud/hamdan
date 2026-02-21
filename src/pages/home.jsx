import styled from "styled-components";
import heroImage from "../assets/ham.jpg";
import { IoSunnyOutline, IoMoon } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi";
import { useEffect, useState } from "react";
import About from "../components/about";
import Achievements from "../components/achievements";
import  {IoMailOutline} from "react-icons/io5"
import  Contact from "../components/contact"
import Projects from "../components/projects"

/* ================= STYLED COMPONENTS ================= */

const Hero = styled.section`
  width: 100%;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
`;

const Background = styled.img`
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  inset: 0;
`;

const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  color: white;
  z-index: 2;
  display: flex;
  flex-direction: column;
`;

const HeaderCon = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
  padding: 0 100px;
  position: relative;

  @media (max-width: 992px) {
    padding: 0 50px;
  }

  @media (max-width: 600px) {
    padding: 0 20px;
  }
`;

const Logo = styled.h2`
  font-weight: 600;
  letter-spacing: 1px;
`;

const Links = styled.nav`
  display: flex;
  gap: 25px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileMenu = styled.div`
  position: absolute;
  top: 70px;
  right: 0;
  width: 100%;
  background: rgba(15, 15, 30, 0.95);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 30px 0;
  transform: ${({ open }) =>
    open ? "translateY(0)" : "translateY(-120%)"};
  transition: transform 0.4s ease;
  z-index: 5;

  @media (min-width: 769px) {
    display: none;
  }
`;

const LinkItem = styled.a`
  text-decoration: none;
  font-weight: 500;
  cursor:pointer;
  color: ${({ dark }) =>
    dark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.7)"};
  transition: 0.3s;

  &:hover {
    color: white;
  }
`;

const Hamburger = styled.div`
  display: none;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const HeroContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0 20px;
  text-align: center;
`;

const Greeting = styled.h1`
  font-size: 75px;
  font-weight: 600;
  letter-spacing: 1.5px;

  @media (max-width: 992px) {
    font-size: 55px;
  }

  @media (max-width: 768px) {
    font-size: 40px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;
const Right=styled.div`
@media (max-width: 480px){
  display:none
}
`
const Name = styled.div`
  font-size: 22px;
  color: #d4af37;
  margin-top: 20px;

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 16px;
  }

  @keyframes blink {
    50% {
      opacity: 0;
    }
  }

  &:after {
    content: "|";
    margin-left: 6px;
    animation: blink 0.8s infinite;
  }
`;
const Scroll = styled.a`
  height: 50px;
  width: 30px;
  border: 1px solid white;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  border-radius: 20px;
  bottom: 25px;
  opacity: 0.6;
  cursor: pointer;
  left:50%;
  right:50%;

  @media (max-width: 480px) {
    height: 40px;
    width: 25px;
  }
`;

const Ball = styled.div`
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 50%;

  @keyframes bounce {
    from {
      transform: translateY(-10px);
    }
    to {
      transform: translateY(10px);
    }
  }

  animation: bounce 1s infinite alternate;
`;

/* ================= COMPONENT ================= */

const links = [
  { path: "#home", text: "Home" },
  { path: "#about", text: "About Me" },
  { path: "#achievements", text: "Achievements" },
  { path: "#contact", text: "Contact" },
];

const myName = "Sheikh Hamdan bin Mohammed Al Maktoum";
export const apiEntry="https://hamdan-backend.onrender.com"
export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [end, setEnd] = useState(0);

  useEffect(() => {

    
    fetch(apiEntry).then(res=>res.json()).then(data=>{console.log(data)}).catch(err=>{
      console.log(err.message)
      window.location.reload()
    })
    const interval = setInterval(() => {
      setEnd((prev) =>
        prev < myName.length ? prev + 1 : 0
      );
    }, 100);
    return () => clearInterval(interval);
  }, []);

  

  return (
    <>
    <Hero id="home">
      <Background src={heroImage} alt="Hero Background" />
      <Shade>
        <HeaderCon>
          <Right/>

          <Links>
            {links.map((link) => (
              <LinkItem
                key={link.path}
                href={link.path}
                dark={darkMode}
              >
                {link.text}
              </LinkItem>
            ))}
          </Links>

          <Hamburger onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <HiX size={26} /> : <HiMenu size={26} />}
          </Hamburger>
          <LinkItem href="#contact">
            
          <IoMailOutline
          size={20}
          color="rgb(255,255,255,0.8)"
          href="#contact"
          />
          </LinkItem>
        </HeaderCon>

        <MobileMenu open={menuOpen}>
          {links.map((link) => (
            <LinkItem
              key={link.path}
              href={link.path}
              onClick={() => setMenuOpen(false)}
              dark={darkMode}
            >
              {link.text}
            </LinkItem>
          ))}
        </MobileMenu>

        <HeroContent>
          <Greeting>Hello, I'm</Greeting>
          <Name>{myName.slice(0, end)}</Name>
        </HeroContent>

        <Scroll href="#about">
          <Ball />
        </Scroll>
      </Shade>
    </Hero>
    <About/>
    <Projects/>
    <Achievements/>
    <Contact/>
    </>
  );
}
