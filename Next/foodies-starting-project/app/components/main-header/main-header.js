import logoImg from "../../../public/images/logo.png";
import Link from "next/link";
import Image from "next/image";
import classes from "./main-header.module.css";
import MainHeaderBackground from "./main-header-background";
import Navbar from "../nav-bar/nav-bar";

export default function MainHeader() {
  return (
    <>
      <MainHeaderBackground />
      <header className={classes.header}>
        <Link className={classes.logo} href="/">
          <Image src={logoImg} alt="A plate with food" priority></Image>
          Home
        </Link>

        <nav className={classes.nav}>
          <ul>
            <li>
             <Navbar href="/community">Join the Community</Navbar>
            </li>
            <li>
                <Navbar href="/meals">Explore Meals</Navbar>
               </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
