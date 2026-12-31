"use client";
import { MdArrowOutward } from "react-icons/md";
import { FaReact, FaNodeJs, FaDocker, FaGolang } from "react-icons/fa6";
import { RiNextjsFill } from "react-icons/ri";
import { SiTypescript } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import HandWrittenArrow from "./subcomponents/handwrittenarrow";
import Image from "next/image";
import rabbitHole from "./images/rabbit-hole.svg";
import Button from "./subcomponents/button";
import MainNav from "./components/main_nav";

const skillIcons = [
  { icon: <FaReact />, title: 'React', id: 0 },
  { icon: <RiNextjsFill />, title: 'Next.js', id: 1 },
  { icon: <SiTypescript />, title: 'Typescript', id: 2 },
  { icon: <FaNodeJs />, title: 'Node.js', id: 3 },
  { icon: <BiLogoPostgresql />, title: 'Postgresql', id: 4 },
  { icon: <FaDocker />, title: 'Docker', id: 5 },
  { icon: <FaGolang />, title: 'Go', id: 6 },
];

export default function Home() {
  return (
    <>
      <MainNav />
      <main className="min-h-screen">
        <section
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            min-h-screen
          "
        >
          {/* Left section */}
          <div
            className="
              flex
              flex-col
              gap-24
              p-5.5
              ml-25
            "
          >
            <h2
              className="
                uppercase
                text-md
                font-semibold
                tracking-widest
            ">
              &#47;&#47; Software Engineer
            </h2>

            <div className="flex flex-col gap-10">
              <h3
                className="
                  font-semibold
                  leading-24
                  text-4xl
                  sm:text-5xl
                  md:text-6xl
                  lg:text-7xl
                  xl:text-8xl
                "
              >
                Always Building. Always Learning.
              </h3>

              <p className="text-lg text-neutral-500">
                A curious software engineer who builds
                applications, explores new technologies,
                and solves real world problems.
              </p>

              <div className="flex gap-10">
                <button
                className="
                  rounded-sm
                  pt-1
                  pb-1
                  pl-1
                  pr-1
                  flex
                  gap-2
                  items-center
                  justify-center
                  cursor-pointer
                  text-lg
                "
              >
                Explore my projects
                <MdArrowOutward
                  className="
                    text-lg
                  "
                />
              </button>
              <button
                className="
                  rounded-sm
                  pt-1
                  pb-1
                  pl-1
                  pr-2
                  flex
                  gap-2
                  items-center
                  justify-center
                  cursor-pointer
                  text-lg
                "
              >
                About me
                <MdArrowOutward
                  className="
                    text-lg
                  "
                />
              </button>
              </div>
            </div>
          </div>

          {/* Right section */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="min-h-screen w-5/12 flex items-center justify-center">
              <div
                    className="
                      flex
                      flex-col
                      gap-14
                      w-44
                    "
                  >
                    <p
                      className="
                        font-(family-name:--font-fuzzy-bubbles)
                        text-lg
                        font-extralight
                        flex
                        rotate-z-6
                        leading-6
                        font-stretch-semi-condensed
                      "
                    >
                      A curios guy
                      exploring ideas,
                      solving problems,
                      and going down
                      the rabbit hole.
                    </p>

                    <div className="flex flex-row-reverse">
                      <HandWrittenArrow />
                    </div>

                    <div>
                      <Image
                        src={rabbitHole}
                        alt=""
                        width="200"
                        height="150"
                      />
                    </div>
                </div>
            </div>
            <div className="h-9/10 w-4/6 flex flex-col gap-12 items-center justify-center mb-20">
                <div className="rounded-lg h-60 w-90 z-10 mt-20 rotate-4 background-image"></div>
                <div className="border z-8 rounded-lg">
                  <div className="border border-t-0 rounded-tr-sm rounded-tl-sm bg-[#1b1b1b] flex justify-between w-90 pl-1.5 pr-1.5">
                    <div className="flex gap-1 items-center">
                      <div className="h-2.5 w-2.5 rounded-full bg-[#FF5F57] cursor-pointer"></div>
                      <div className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E] cursor-pointer"></div>
                      <div className="h-2.5 w-2.5 rounded-full bg-[#28C840] cursor-pointer"></div>
                    </div>
                    <div>
                      <p className="text-sm text-white">
                        billy&copy;lab: ~
                      </p>
                    </div>
                  </div>
                  <div className="min-h-56 pl-1 pt-1">
                    <p className="font-normal">&#36; &nbsp;what&apos;s next?</p>
                    <label
                      htmlFor="build_projects"
                      className="flex items-center gap-2"
                    >
                      <input type="checkbox" defaultChecked disabled /> build new projects
                    </label>
                    <label
                      htmlFor="improve-my-infrastructure-skills"
                      className="flex items-center gap-2"
                    >
                      <input type="checkbox" defaultChecked disabled /> improve my infrastructure skills
                    </label>
                    <label
                      htmlFor="explore-go-and-systems"
                    >
                      <input type="checkbox" disabled /> explore go and systems
                    </label>
                    <label
                      htmlFor="ship-something-useful"
                      className="flex items-center gap-2"
                    >
                      <input type="checkbox" disabled /> ship something useful
                    </label>
                    <div>
                      <div className="h-4 w-3 bg-black"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="
                lg:flex
                absolute
                items-center
                justify-between
                bottom-0
                h-20
                min-w-screen
            ">
            <div className="ml-30">
              <p className="uppercase font-medium">Technologies I work with</p>
            </div>

            <div className="flex gap-8 cursor-pointer mr-10">
              {skillIcons.map((icons) => (
                <div
                  key={icons.id}
                  className="
                    flex
                    flex-col
                    items-center
                    gap-1
                  "
                >
                  <span
                    className="
                      text-2xl
                    "
                  >
                    {icons.icon}
                  </span>

                  <p
                    className="
                      text-md
                    "
                  >
                    {icons.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}