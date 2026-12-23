import {ABOUT_PRINCIPLES, MISSION_VISION, SITE_IMAGES} from '../data/siteData';
import {BuzzStamp} from './BrandMarks';
import {SafeImage} from './SafeImage';
import {SectionKicker} from './SectionKicker';

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-[64px] bg-[#080808] py-16 sm:scroll-mt-[72px] sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionKicker index="01">About Us</SectionKicker>

        <h2 className="display h-section reveal max-w-4xl">
          We make brands{' '}
          <span className="block text-[#FFC400]">hard to ignore.</span>
        </h2>

        <div className="mt-12 grid items-start gap-12 sm:mt-16 sm:gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Overlapping editorial photography */}
          <div className="reveal relative lg:col-span-6">
            <SafeImage
              src={SITE_IMAGES.aboutStudio}
              alt="The ClickBee Media team planning a campaign around a storyboard wall"
              className="aspect-[3/4] w-[82%]"
              imgClassName="mono-img"
            />
            <div className="absolute -top-6 right-1 z-10 w-24 sm:-top-12 sm:right-[6%] sm:w-40 lg:w-44">
              <BuzzStamp />
            </div>
            <div className="absolute -bottom-6 right-0 w-[46%] border-4 border-[#080808] sm:-bottom-14 sm:w-[44%] sm:border-[6px]">
              <SafeImage
                src={SITE_IMAGES.aboutDetail}
                alt="Filming short-form vertical video content on a gimbal rig"
                className="aspect-square"
                imgClassName="mono-img"
              />
            </div>
          </div>

          {/* Editorial copy and principles */}
          <div className="pt-12 sm:pt-16 lg:col-span-5 lg:col-start-8 lg:pt-20">
            <p className="reveal text-xl font-medium leading-snug text-white sm:text-2xl">
              We&rsquo;re a creative digital marketing company for businesses that
              are good at what they do, and tired of being the best-kept secret
              in town.
            </p>

            <div className="reveal mt-8 space-y-5 text-base leading-relaxed text-neutral-400">
              <p>
                No confusing words, no reports full of numbers that don&rsquo;t
                matter. We sit down, understand your business, and build the
                marketing around it: the strategy, the content, the ads and the
                website that turns a visitor into a customer.
              </p>
              <p>One team. One plan. Everything pulling in the same direction.</p>
            </div>

            <ul className="mt-14 border-t border-neutral-800">
              {ABOUT_PRINCIPLES.map((item, idx) => (
                <li
                  key={item.title}
                  className="reveal group grid grid-cols-12 gap-4 border-b border-neutral-800 py-6 transition-colors duration-300 hover:border-[#FFC400]/60"
                >
                  <span className="col-span-2 font-mono text-xs tabular-nums tracking-[0.16em] text-[#FFC400]">
                    0{idx + 1}.
                  </span>
                  <h3 className="col-span-10 text-lg font-semibold text-white transition-transform duration-300 group-hover:translate-x-1.5 sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="col-span-10 col-start-3 text-sm leading-relaxed text-neutral-400 sm:col-span-6 sm:col-start-auto">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Our Story band */}
        <div className="reveal mt-20 rounded-xl border border-neutral-800 bg-[#141414] p-6 sm:mt-28 sm:p-12 lg:mt-36 lg:p-16">
          <h3 className="display text-3xl text-[#FFC400] sm:text-5xl">
            Our Story
          </h3>
          <p className="mt-5 text-xl font-semibold leading-snug text-white sm:text-2xl">
            Global Expertise. Local Business Growth.
          </p>
          <div className="mt-6 max-w-3xl space-y-5 text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
            <p>
              At ClickBee Media, we bring global technology, creative expertise,
              and innovative digital marketing solutions to local businesses. We
              believe every business, regardless of its size or location,
              deserves access to the tools, technology, and strategies needed to
              compete and succeed.
            </p>
            <p>
              Inspired by the dedication, teamwork, and hard work of bees, our
              global team combines creativity, technology, and strategic
              thinking to help businesses build stronger brands, reach more
              customers, and grow with confidence.
            </p>
            <p className="font-normal text-white">
              We bring the world of digital innovation to your business and turn
              opportunities into growth.
            </p>
          </div>

          <div className="mt-12 grid gap-10 border-t border-neutral-800 pt-10 sm:grid-cols-2 lg:mt-16 lg:gap-16 lg:pt-12">
            {MISSION_VISION.map((item) => (
              <div key={item.title}>
                <h4 className="display text-2xl text-[#FFC400]">{item.title}</h4>
                <p className="mt-4 max-w-md text-base font-light leading-relaxed text-neutral-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
