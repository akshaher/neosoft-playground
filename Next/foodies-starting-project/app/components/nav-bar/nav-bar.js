'use client';

import Link from "next/link";
import {usePathname} from "next/navigation";
import classes from "./nav-bar.module.css";

export default function Navbar({href, children}){
    const path=usePathname();

    return (
        <>
        <Link href={href} className={path === href? `${classes.link} ${classes.active}`: classes.link}>{children}</Link>
        </>
    )
}