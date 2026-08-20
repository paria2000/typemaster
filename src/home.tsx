import Footer from "./footer";
import { useState, useEffect } from "react";
import Header from "./header";

interface IFeature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

function CompatibilityIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 9h.01M10 9h.01M13 9h.01M16 9h.01M7 13h10" />
    </svg>
  );
}

function BluetoothIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="m7 7 10 10-5 4V3l5 4L7 17" />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="6" width="17" height="12" rx="2" />
      <path d="M21 10v4M7 10v4" />
    </svg>
  );
}

function LightIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

const features: IFeature[] = [
  {
    title: "Highly compatible",
    description:
      "Easy to use and works well with all major computer brands, gaming consoles and mobile devices. Plug & play, no installation or driver needed.",
    icon: <CompatibilityIcon />,
  },
  {
    title: "Wireless with bluetooth",
    description:
      "Powerful 2.4G RF technology allows you to connect the cordless keyboard from up to 30ft away. Simply plug the unifying receiver into your computer.",
    icon: <BluetoothIcon />,
  },
  {
    title: "High capacity battery",
    description:
      "Equipped with a long-lasting built-in battery, you'll never have to spend a dime on replaceable ones. Enjoy 40 hours of usage time between charges.",
    icon: <BatteryIcon />,
  },
  {
    title: "RGB backlit modes",
    description:
      "Choose from 4 backlight brightness levels and adjustable breathing speed. Each key glows intensely in the dark and helps you type in low light conditions.",
    icon: <LightIcon />,
  },
];

export default function Home() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <div className="min-h-screen overflow-hidden bg-[#F5EEE4] text-navy dark:bg-[#0D1136]">
      <Header isDark={isDark} onToggle={() => setIsDark((prev) => !prev)} />
      <main>
        <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center text-center md:text-left gap-10 px-6 pb-20 pt-8 md:px-10 md:pt-14 lg:grid-cols-2 lg:gap-20 lg:px-0">
          <div className="order-2 lg:order-1">
            <h1 className="max-w-md text-5xl font-black uppercase  md:text-6xl dark:text-white">
              Typemaster keyboard
            </h1>

            <p className="mt-7 max-w-md text-base  text-gray-blue ">
              Improve your productivity and gaming without breaking the bank.
              Upgrade to a high quality mechanical typing experience.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button className="rounded-lg bg-orange px-7 py-5 text-sm font-bold uppercase tracking-wide text-white transition hover:opacity-70">
                Pre-order now
              </button>

              <span className="text-sm font-bold uppercase text-gray-blue">
                Release on 5/27
              </span>
            </div>
          </div>

          <div className="order-1 overflow-hidden rounded-2xl shadow-lg shadow-slate-900/20 dark:shadow-[#0D1136]">
            <img
              src="src/assets/image-keyboard.jpg"
              className="h-72 w-full object-cover md:h-[420px] lg:h-[480px]"
            />
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-7 pb-24  md:px-10 lg:grid-cols-[0.8fr_1.2fr_0.9fr] lg:px-0">
          <div className="overflow-hidden shadow-lg shadow-slate-900/20  min-h-[180px] md:min-h-[420px] lg:min-h-[480px] rounded-2xl relative">
            <img
              src="src/assets/image-phone-and-keyboard.jpg"
              className="absolute inset-0  h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-orange/70 h-full w-full object-cover"></div>
          </div>

          <div className="overflow-hidden shadow-lg shadow-slate-900/20 rounded-2xl min-h-[180px]  md:min-h-[420px] lg:min-h-[480px]">
            <img
              src="src/assets/image-glass-and-keyboard.jpg"
              className=" w-full object-cover h-full "
            />
          </div>

          <div className="col-span-2 mx-auto flex w-full max-w-[320px] flex-col items-center justify-center py-4 px-2 text-center md:col-span-2 md:max-w-[420px] lg:col-span-1 lg:mx-0 lg:max-w-none lg:items-start lg:px-0  lg:pl-10 lg:text-left">
            <h2 className="max-w-xs text-3xl font-black uppercase leading-tight dark:text-white">
              Mechanical wireless keyboard
            </h2>

            <p className="mt-6 max-w-sm text-base leading-7 text-gray-blue">
              The Typemaster keyboard boasts top-notch build and practical
              design. It offers a wide variety of switches and keycaps, along
              with reliable wireless connectivity.
            </p>
          </div>
        </section>
        {/* <section className="mx-auto grid w-full max-w-6xl  grid-cols-1 gap-12 px-6 pb-10 md:grid-cols-2 md:px-10 lg:grid-cols-4 lg:gap-8 lg:px-0 ">
          {features.map((feature) => (
            <article key={feature.title}>
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-orange text-white">
                {feature.icon}
              </div>

              <h3 className="mt-10 max-w-52 text-[18px] font-black uppercase leading-tight">
                {feature.title}
              </h3>

              <p className="mt-5 text-base w-62 text-gray-blue">
                {feature.description}
              </p>
            </article>
          ))}
        </section> */}

        <section className="mx-auto grid w-full max-w-6xl grid-cols-1 justify-items-center gap-12 px-6 pb-10 md:grid-cols-2 md:px-10 lg:grid-cols-4 lg:gap-8 lg:px-0">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="w-full max-w-60 text-center md:text-left"
            >
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-orange text-white md:mx-0">
                {feature.icon}
              </div>

              <h3 className="mt-10 text-2xl font-black uppercase dark:text-white">
                {feature.title}
              </h3>

              <p className="mt-5 text-base leading-7 text-gray-blue ">
                {feature.description}
              </p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
