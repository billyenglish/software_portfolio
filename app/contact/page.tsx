import Nav from "../components/nav";
import Footer from "../components/footer";
import { FiGithub } from "react-icons/fi";
import { FaRegEnvelope } from "react-icons/fa";
import { LuLinkedin } from "react-icons/lu";
import Link from "next/link";

const contactDetails = [
    { icon: <FaRegEnvelope />, title: 'Email', id: 0 },
    { icon: <FiGithub />, title: 'GitHub', id: 1 },
    { icon: <LuLinkedin />, title: 'LinkedIn', id: 2 },
];

export default function Contact() {

    return (
        <>
            <Nav />
            <section
                className="
                    min-h-screen
                    flex
                    flex-col
                "
            >
                <div className="min-h-screen flex flex-col gap-14">
                    <div className="flex flex-col gap-6">
                        <h2 className="text-start mt-30 ml-10 text-4xl tracking-tighter">Let&apos;s start a conversation.</h2>
                        <h3 className="text-start ml-10 text-2xl font-light">Have a project, opportunity, or question? I&apos;d love to hear from you.</h3>
                    </div>

                    <div className="flex">
                        <div className="w-1/2 ml-10">
                            <div className="flex flex-col gap-6">
                                <h4 className="text-2xl">
                                    Get in touch.
                                </h4>

                                <p className="text-xl font-light">
                                    I&apos;m open to software engineering opportunities, collaborations, and conversations about technology.
                                </p>

                                <hr />
                            </div>

                            <div className="mt-20">
                                <ul
                                    className="
                                        flex
                                        flex-col
                                        gap-4
                                    "
                                >
                                    {contactDetails.map((items) => (
                                        <li
                                            key={items.id}
                                            className="
                                                text-2xl
                                            "
                                        >
                                            <Link
                                                href="/"
                                                className="
                                                    flex
                                                    flex-row
                                                    gap-2
                                                    items-center
                                                "
                                            >
                                                <span>{items.icon}</span>
                                                <span className="text-lg">{items.title}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="w-1/2 flex flex-col gap-4 ml-10">
                            <h3
                                className="
                                    text-2xl
                                    font-normal
                                "
                            >
                                Send a message
                            </h3>

                            <form
                                className="
                                    flex
                                    flex-col
                                    gap-2
                                "
                            >
                                <div>
                                    <label
                                        htmlFor=""
                                        className="
                                            flex
                                            flex-col
                                            gap-1
                                            text-lg
                                            font-normal
                                        "
                                    >
                                        Full name
                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                            className="border h-12 w-120 rounded-3xl"
                                        />
                                    </label>
                                </div>
                                <div>
                                    <label
                                        htmlFor=""
                                        className="
                                            flex
                                            flex-col
                                            gap-1
                                            text-lg
                                            font-normal
                                        "
                                    >
                                        Email address
                                        <input
                                            type="text"
                                            placeholder="you@example.com"
                                            className="border h-12 w-120 rounded-3xl"
                                        />
                                    </label>
                                </div>
                                <div>
                                    <label
                                        htmlFor=""
                                        className="
                                            flex
                                            flex-col
                                            gap-1
                                            text-lg
                                            font-normal
                                        "
                                    >
                                        What&apos;s this about?
                                        <select
                                            name=""
                                            id=""
                                            className="
                                                border h-12 w-120 rounded-3xl
                                            "
                                        >
                                            <option>Select a catergory</option>
                                        </select>
                                    </label>
                                </div>
                                <div>
                                    <label
                                        htmlFor=""
                                        className="
                                            flex
                                            flex-col
                                            gap-1
                                            text-lg
                                            font-normal
                                        "
                                    >
                                        Message
                                        <textarea
                                            className="
                                                border
                                                h-40
                                                w-120
                                                rounded-3xl
                                                resize-none
                                                overflow-y-hidden
                                            "
                                        >
                                        </textarea>
                                    </label>
                                </div>
                                <div></div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}