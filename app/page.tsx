"use client";
import Nav from "./components/nav";
import Footer from "./components/footer";
import Button from "./subcomponents/button";

export default function Home() {

  return (
    <>
      <Nav />
      <section
        className="
          min-h-screen
          flex
        "
      >
        <div className="w-1/2">
          <div className="h-screen flex flex-col gap-6 items-center justify-center">
            <div>
              <h1
                className="
                  text-4xl
                  tracking-tighter
                  capitalize
                  font-stretch-110%
                  font-extralight
                "
              >
                Hi, I&apos;m Billy English
              </h1>
            </div>
            <div>
              <h2
                className="
                  text-5xl
                  font-light
                  tracking-tighter
                  font-stretch-110%
                "
              >
                Software Engineer
              </h2>
            </div>
            <div className="w-150">
              <p
                className="
                  text-lg
                  text-center
                  leading-8
                "
              >
                I&apos;m a curious guy who goes down rabbit holes to understand how things work.
                Most of what I build starts with one question: &quot;What if I tried this?&quot;
              </p>
            </div>
            <div className="flex gap-6">
              <Button title="View My Projects" />
              <Button title="View My Resume" />
            </div>
            <div className="flex gap-4">
              <div aria-hidden="true" className="h-4 w-4 bg-black rounded-full"></div>
              <div aria-hidden="true" className="h-4 w-4 bg-black rounded-full"></div>
              <div aria-hidden="true" className="h-4 w-4 bg-black rounded-full"></div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center w-1/2">
          <div className="border h-100 w-150 rounded-xs">
            <div className="flex justify-between bg-[#292B30] p-1">
              <div className="flex p-1 gap-2">
                <div className="h-3 w-3 rounded-full bg-[#FF5F57] cursor-pointer"></div>
                <div className="h-3 w-3 rounded-full bg-[#FEBC2E] cursor-pointer"></div>
                <div className="h-3 w-3 rounded-full bg-[#28C840] cursor-pointer"></div>
              </div>
              <div>
              </div>
            </div>
            <div>
              <p className="pl-1 flex items-center gap-1">desktop@username%
                <span className="h-4 w-3 bg-black animate-pulse delay-900"></span>
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
