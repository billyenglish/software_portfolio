"use client";
import MainNav from "./components/main_nav";
import MobileNav from "./components/mobile_nav";
import Button from './subcomponents/button';

export default function Home() {

  return (
    <>
      <main
        className="
          border
          min-h-screen
          flex
          items-center
          justify-center
        ">
        <div className="flex flex-col gap-10">
          <div>
            <h2
              className="
                uppercase
                sm:text-sm
              "
            >
              &#47;&#47; software engineer
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            <div className="border">
              <h3
                className="
                  text-center
                  m-auto
                  sm:text-2xl
              ">
                Always building. Always learning
              </h3>
            </div>
            <div
              className="
                border
                flex
                items-center
                justify-center
            ">
              <p className="text-center m-auto">
                A curious software engineer who builds
                applications, explores new technologies,
                and solves real world problems.
              </p>
            </div>
          </div>
          <div
            className="
              border
              flex
              items-center
              justify-center
          ">
            <Button
            />
            <Button
            />
          </div>
        </div>
      </main>
    </>
  )
}
