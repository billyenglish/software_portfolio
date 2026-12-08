"use client";
import { FaLinkedin, FaGithub, FaMedium,  } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import Link from "next/link";

const footerNavMenu = [
    { icon: <FaLinkedin />, id: 0 },
    { icon: <FaGithub />, id: 1 },
    { icon: <FaMedium />, id: 2 },
    { icon: <IoMdMail />, id: 3 },
];

export default function Footer() {

    return (
        <footer
            className="
                flex
                justify-between
                fixed
                bottom-0
                left-0
                w-screen
                pt-3
                pb-3
                pl-10
                pr-10
                z-30
            "
        >
            <div>
                <p
                    className="
                        tracking-tight
                        font-normal
                    "
                >
                    &copy; {new Date().getFullYear()} Billy English. All rights reserved.
                </p>
            </div>

            <div>
                <ul
                    className="
                        flex
                        gap-6
                    "
                >
                    {footerNavMenu.map((items) => (
                        <li
                            key={items.id}
                            className="
                                text-2xl
                            "
                        >
                            <Link
                                href="/"
                                className="
                                    cursor-pointer
                                "
                            >
                                {items.icon}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
};