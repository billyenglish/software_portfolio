"use client";
import Nav from "../components/nav";
import Footer from "../components/footer";

export default function About() {

    return (
        <>
            <Nav />
            <section
                className="
                    flex
                    flex-col
                    min-h-screen
                "
            >
                <div
                    className="
                        flex
                        grow
                        flex-col
                        min-h-screen
                    "
                >
                    <header
                        className="
                            h-[30vh]
                            shrink-0
                            flex
                            items-center
                            ml-10
                        "
                    >
                        <div
                            className="
                                flex
                                flex-col
                                gap-3
                            "
                        >
                            <h2
                                className="
                                    text-lg
                                    font-semibold
                                    uppercase
                                    tracking-tight
                                    mt-10
                                "
                            >
                                01 / about me
                            </h2>

                            <h3
                                className="
                                    text-5xl
                                    font-stretch-110%
                                    font-bold
                                "
                            >
                                A little about me.
                            </h3>

                            <p
                                className="
                                    text-lg
                                    font-light
                                    font-stretch-110%
                                "
                            >
                                Curiosity, problem-solving, and the path into software engineering.
                            </p>
                        </div>
                    </header>
                    <article
                        className="
                            flex
                            grow
                        "
                    >
                        <div
                            className="
                                grow
                                w-1/2
                                ml-10
                            "
                        >
                            <div
                                className="
                                    profile-image
                                    h-130
                                    w-150
                                    grayscale-75
                                "
                            >
                            </div>
                        </div>
                        <div
                            className="
                                w-1/2
                            "
                        >
                        </div>
                    </article>
                </div>
                <div
                    className="
                        min-h-screen
                    "
                >
                    <header>
                        Header
                    </header>
                    <article>
                        Artcile
                    </article>
                </div>
            </section>
            <Footer />
        </>
    )
}