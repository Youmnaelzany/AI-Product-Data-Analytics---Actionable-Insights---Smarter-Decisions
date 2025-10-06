import Image from "next/image";
import Link from "next/link";

import { FaInstagram, FaSquareFacebook, FaXTwitter } from "react-icons/fa6";

import { Button } from "@/components/ui/button";

const pros = [
  {
    id: 1,
    title: "  Actionable insights",
    paragraph:
      "Optimize your products, improve customer satisfaction and stay ahead of the competition with our product data analytics.",
  },
  {
    id: 2,
    title: "Data-driven decisions",
    paragraph:
      "Make data-driven decisions with our product data analytics. Our AI-generated reports help you unlock insights hidden in your product data.",
  },
  {
    id: 3,
    title: "Always affordable",
    paragraph:
      "Always affordable pricing that scales with your business. Get top-quality product data analytics services without hidden costs or unexpected fees.",
  },
];

export default function Home() {
  return (
    <>
      <header className="flex w-full items-center justify-between bg-[#24053E] px-5 pt-8 md:px-11 lg:px-20 lg:pt-14">
        <Image src="/logo-light.svg" alt="Logo" width={97} height={26} />
        <Link
          href="/"
          className="cursor-pointer font-[manrope] text-lg leading-[180%] font-bold tracking-normal text-white underline decoration-[#44FFA1] decoration-3 transition-colors duration-300 ease-in-out hover:text-[#44FFA1]"
        >
          Apply for access
        </Link>
      </header>
      <main className="text-white">
        <section className="relative flex flex-col items-center bg-[#24053E] px-5 pt-14 text-white md:px-11 lg:px-20">
          <div className="flex flex-col items-center justify-center gap-10 text-center">
            <h1 className="max-w-xl font-[fraunces] text-5xl leading-[100%] tracking-normal text-white md:text-6xl lg:max-w-2xl lg:text-[5rem]">
              Data{" "}
              <span className="underline decoration-[#44FFA1]">tailored</span>{" "}
              to your needs.
            </h1>
            <Button
              type="button"
              asChild
              size={"lg"}
              className="cursor-pointer rounded-none"
            >
              <Link href="/">Learn more</Link>
            </Button>
          </div>
          <Image
            src="/image-hero.webp"
            alt="Logo"
            width={320.02}
            height={184}
            className="relative -bottom-24 z-50 md:-bottom-32 md:h-[296px] md:w-[514.81px] lg:h-[441px] lg:w-[767px]"
          />
          <Image
            src="/bg-pattern-1.svg"
            alt="pattern"
            width={341}
            height={317}
            className="absolute top-40 -left-16 hidden md:block"
          />
          <Image
            src="/bg-pattern-2.svg"
            alt="pattern"
            width={174}
            height={181}
            className="absolute top-72 -right-11 hidden md:block"
          />
          {/* ✅ Upside-down Wave */}
          <div className="absolute -bottom-24 left-0 w-full rotate-180 overflow-hidden leading-[0]">
            <svg
              className="relative block h-[100px] w-full"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
            >
              <path
                fill="#24053E"
                d="M0,224L60,202.7C120,181,240,139,360,117.3C480,96,600,96,720,117.3C840,139,960,181,1080,170.7C1200,160,1320,96,1380,64L1440,32V320H0Z"
              ></path>
            </svg>
          </div>
        </section>

        <section className="flex flex-col items-center justify-center md:items-start lg:flex-row lg:items-start lg:justify-between">
          {pros.map((link) => (
            <div
              className="flex flex-col items-center justify-center text-center md:flex-row md:justify-between md:text-left lg:flex-col lg:items-center lg:justify-center lg:text-center"
              key={link.id}
            >
              <h2 className="">{link.id}</h2>
              <div className="">
                <h3 className="">{link.title}</h3>
                <p className="">{link.paragraph}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="">
          <Image
            src="/image-founder.webp"
            alt="Logo"
            width={280}
            height={280}
            className="lg:h-[477px] lg:w-[477px]"
          />
          <div className="bg-[#24053E] text-white">
            <h2>Be the first to test</h2>
            <p>
              Hi, I'm Louis Graham, the founder of the company. Book a demo call
              with me to become a beta tester for our app and kickstart your
              company. Apply for access below and I&apos;ll be in touch to
              schedule a call.
            </p>
            <Button
              type="button"
              asChild
              size={"lg"}
              className="cursor-pointer rounded-none"
            >
              <Link href="/">Apply for access</Link>
            </Button>
          </div>
        </section>
      </main>
      <footer className="flex flex-col items-center justify-center gap-14">
        <Image src="/logo-dark.svg" alt="Logo" width={97} height={26} />
        <div className="flex items-center gap-2">
          <FaSquareFacebook />
          <FaXTwitter />
          <FaInstagram />
        </div>
      </footer>
    </>
  );
}
