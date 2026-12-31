"use client";
import Link from "next/link";
import { LuBox, LuHouse } from "react-icons/lu";
import { BsPerson } from "react-icons/bs";
import { HiOutlineMail } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaEnvelope, FaMedium } from "react-icons/fa6";

const navMenu = [
    { title: 'Home', link: '/', icon: <LuHouse />, id: 0 },
    { title: 'Projects', link: '/projects', icon: <LuBox />, id: 1 },
    { title: 'About', link: '/about', icon: <BsPerson />, id: 2 },
    { title: 'Contact', link: '/contact', icon: <HiOutlineMail />, id: 3 },
];

const navFooter = [
    { icon: <FaLinkedin />, link: '/', id: 0 },
    { icon: <FaGithub />, link: '/', id: 1 },
    { icon: <FaMedium />, link: '/', id: 2 },
    { icon: <FaEnvelope />, link: '/', id: 3 },
];

export default function MainNav() {

    return (
        <aside className="absolute flex flex-col items-center justify-between min-h-screen w-22 pt-6">
            <div className="flex flex-col gap-12">
                <div className="flex justify-center">
                    <Link href="/">
                        <svg
                            viewBox="0 0 64 40"
                            className="h-6 w-auto"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path
                                fillRule="evenodd"
                                d="M2 3h17c9 0 14 4 14 10 0 4-2 7-6 8 5 1 8 4 8 8 0 6-5 8-14 8H2V3Zm8 7v7h9c4 0 6-1 6-4 0-2-2-3-6-3h-9Zm0 14v6h11c4 0 6-1 6-3s-2-3-6-3H10Z"
                                                />
                            <path d="M37 3h25v7H45v6h14v7H45v7h17v7H28v-7h9V3Z" />
                        </svg>
                    </Link>
                </div>

                <div>
                    <nav className="flex flex-col min-h-full">
                        <ul className="flex flex-col gap-6">
                            {navMenu.map((items) =>
                                <li
                                    key={items.id}
                                    className="
                                        flex
                                        flex-col
                                        items-center
                                    "
                                >
                                    <span className="text-2xl">
                                        {items.icon}
                                    </span>

                                    <span>
                                        {items.title}
                                    </span>
                                </li>
                            )}
                        </ul>
                    </nav>
                </div>
            </div>

            <div className="mb-6">
                <ul className="flex flex-col gap-4">
                    {navFooter.map((items) => (
                        <li
                            key={items.id}
                        >
                            <Link
                                href="/"
                            >
                                <span
                                    className="
                                        text-2xl
                                    "
                                >
                                    {items.icon}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    )
}