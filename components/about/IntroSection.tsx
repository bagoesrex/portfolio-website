import { SOCIAL_LINKS } from "@/config/socials";
import MaxWidthWrapper from "../layout/MaxWidthWrapper";
import ToleToleMusicBox from "./ToleToleMusicBox";
import { LAYOUT } from "@/config/layout";
import { cn } from "@/lib/utils";

export default function IntroSection() {
  return (
    <section id="intro">
      <MaxWidthWrapper className="space-y-5.5 pt-28 pb-10 md:space-y-6.5">
        <div className="space-y-4">
          <h1 className="text-[28px] font-[490] tracking-[-2px]">About Me</h1>
          <p className="font-architects-daughter text-[16.8px] font-semibold tracking-[1.5px] md:text-[18.2px]">
            Hey there! I’m Bagus Rahmawan, a developer based in Semarang, where
            ideas slowly turn into lines of code.
          </p>
        </div>
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="contents min-w-0 flex-1 md:flex md:flex-col md:space-y-6.5">
            <div className="space-y-3">
              <p className="text-sm md:text-base">
                Driven by a curiosity for technology and a love for building
                things on the web, I enjoy turning ideas into simple and
                thoughtful digital experiences.
              </p>
              <p className="block text-sm md:text-base">
                I also love exploring tech beyond the web, especially{" "}
                <span className="font-architects-daughter text-[15.9px] font-bold tracking-[0.9px] md:text-[17.2px]">
                  Android
                </span>
                . I’m active in modding groups on Telegram, where I swap tips
                with others who love tinkering with their phones.
              </p>
            </div>
            <div className="order-3 flex gap-2.5 self-center md:order-none md:self-start">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group focus-visible:ring-ring rounded-md p-1.5 text-gray-500 focus-visible:ring-2 focus-visible:outline-none"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-5 transition-[transform,color] duration-300 group-hover:scale-110 group-hover:text-black motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </a>
              ))}
            </div>
          </div>
          <ToleToleMusicBox />
        </div>
      </MaxWidthWrapper>
      <hr
        className={cn(
          "mx-auto w-[93%] border-t-2 border-dotted border-gray-200",
          LAYOUT.container,
        )}
      />
    </section>
  );
}
