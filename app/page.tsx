import Image from "next/image";
import { AiFillAudio, AiFillBulb, AiFillFileText } from "react-icons/ai";
import { BiCrown } from "react-icons/bi";
import { BsStarFill, BsStarHalf } from "react-icons/bs";
import { RiLeafLine } from "react-icons/ri";
import LoginButton from "./LoginButton";

// Content for the three feature cards below the hero.
const features = [
  { icon: AiFillFileText, title: "Read or listen", description: "Save time by getting the core ideas from the best books." },
  { icon: AiFillBulb, title: "Find your next read", description: "Explore book lists and personalized recommendations." },
  { icon: AiFillAudio, title: "Briefcasts", description: "Gain valuable insights from briefcasts" },
];

// Each statistics panel pairs cycling benefit headings with member survey results.
const firstHeadings = ["Enhance your knowledge", "Achieve greater success", "Improve your health", "Develop better parenting skills", "Increase happiness", "Be the best version of yourself!"];
const secondHeadings = ["Expand your learning", "Accomplish your goals", "Strengthen your vitality", "Become a better caregiver", "Improve your mood", "Maximize your abilities"];

const firstStats = [
  { number: "93%", text: <>of Summarist members <b>significantly increase</b> reading frequency.</> },
  { number: "96%", text: <>of Summarist members <b>establish better</b> habits.</> },
  { number: "90%", text: <>have made <b>significant positive</b> change to their lives.</> },
];
const secondStats = [
  { number: "91%", text: <>of Summarist members <b>report feeling more productive</b> after incorporating the service into their daily routine.</> },
  { number: "94%", text: <>of Summarist members have <b>noticed an improvement</b> in their overall comprehension and retention of information.</> },
  { number: "88%", text: <>of Summarist members <b>feel more informed</b> about current events and industry trends since using the platform.</> },
];

// Testimonials displayed in the member reviews section.
const reviews = [
  { name: "Hanna M.", text: <>This app has been a <b>game-changer</b> for me! It&apos;s saved me so much time and effort in reading and comprehending books. Highly recommend it to all book lovers.</> },
  { name: "David B.", text: <>I love this app! It provides <b>concise and accurate summaries</b> of books in a way that is easy to understand. It&apos;s also very user-friendly and intuitive.</> },
  { name: "Nathan S.", text: <>This app is a great way to get the main takeaways from a book without having to read the entire thing. <b>The summaries are well-written and informative.</b> Definitely worth downloading.</> },
  { name: "Ryan R.", text: <>If you&apos;re a busy person who <b>loves reading but doesn&apos;t have the time</b> to read every book in full, this app is for you! The summaries are thorough and provide a great overview of the book&apos;s content.</> },
];

// Footer labels are placeholders until their destinations are implemented.
const footerGroups = [
  { title: "Actions", items: ["Summarist Magazine", "Cancel Subscription", "Help", "Contact us"] },
  { title: "Useful Links", items: ["Pricing", "Summarist Business", "Gift Cards", "Authors & Publishers"] },
  { title: "Company", items: ["About", "Careers", "Partners", "Code of Conduct"] },
  { title: "Other", items: ["Sitemap", "Legal Notice", "Terms of Service", "Privacy Policies"] },
];

// Shared Tailwind styles keep section widths and headings consistent.
const row = "mx-auto w-full max-w-[1070px] px-6";
const sectionTitle = "mb-8 text-center text-2xl leading-[normal] font-bold text-[#032b41] min-[769px]:text-[32px]";

// Reverse the desktop column order for the second panel; mobile stays stacked.
function Statistics({ headings, stats, reversed = false }: { headings: string[]; stats: typeof firstStats; reversed?: boolean }) {
  return (
    <div className="mb-8 flex flex-col gap-8 last:mb-0 min-[769px]:mb-24 min-[769px]:flex-row min-[769px]:gap-20">
      <div className={`flex w-full flex-col justify-center ${reversed ? "min-[769px]:order-2 min-[769px]:items-end" : ""}`}>
        {/* Stagger highlights across six headings and respect reduced-motion preferences. */}
        {headings.map((heading, index) => <div key={heading} style={{ animationDelay: `${index * 2}s` }} className="mb-4 text-2xl leading-[normal] font-medium text-[#6b757b] last:mb-0 motion-safe:animate-[statistics-highlight_12s_step-end_infinite] motion-reduce:first:text-[#2bd97c] min-[769px]:text-[32px]">{heading}</div>)}
      </div>
      <div className="flex w-full flex-col justify-center gap-6 bg-[#f1f6f4] px-6 py-10">
        {stats.map((stat) => (
          <div key={stat.number} className="flex gap-4">
            <div className="mt-1 text-xl leading-[normal] font-semibold text-[#0365f2]">{stat.number}</div>
            <div className="text-base leading-[normal] font-light text-[#394547] min-[769px]:text-xl">{stat.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Header navigation; links and login will be wired up later. */}
      <header className="h-20">
        <nav aria-label="Main navigation" className={`${row} flex h-full items-center justify-between`}>
          <Image src="/summarist/logo.png" alt="Summarist" width={495} height={114} className="h-auto w-50 max-w-[60%]" priority />
          <ul className="flex items-center gap-6 text-[#032b41]">
            <li><LoginButton className="cursor-pointer hover:text-[#2bd97c]" /></li>
            {["About", "Contact", "Help"].map((item) => <li key={item} className="hidden cursor-not-allowed min-[577px]:block">{item}</li>)}
          </ul>
        </nav>
      </header>

      <main>
        {/* Hero message and illustration (hidden on smaller screens). */}
        <section id="landing" className="w-full py-10">
          <div className={`${row} flex`}>
            <div className="mx-auto flex w-full max-w-135 flex-col items-center text-center min-[769px]:mx-0 min-[769px]:block min-[769px]:max-w-none min-[769px]:text-left">
              <h1 className="mb-6 text-2xl leading-[normal] font-bold text-[#032b41] min-[769px]:text-[40px]">Gain more knowledge <br className="hidden min-[769px]:block" />in less time</h1>
              <p className="mb-6 text-xl leading-normal font-light text-[#394547]">Great summaries for busy people, <br className="hidden min-[769px]:block" />individuals who barely have time to read, <br className="hidden min-[769px]:block" />and even people who don’t like to read.</p>
              <LoginButton className="flex h-10 w-full max-w-75 min-w-45 cursor-pointer items-center justify-center rounded bg-[#2bd97c] text-base leading-[normal] text-[#032b41] hover:bg-[#20ba68]" />
            </div>
            <div className="hidden w-full justify-end min-[769px]:flex">
              <Image src="/summarist/landing.png" alt="Person reading a summary" width={779} height={740} className="h-auto w-full max-w-100 object-contain" priority />
            </div>
          </div>
        </section>

        {/* Feature cards followed by two member-statistics panels. */}
        <section id="features" className="w-full py-10">
          <div className={row}>
            <h2 className={sectionTitle}>Understand books in few minutes</h2>
            <div className="mb-24 grid grid-cols-1 gap-10 min-[769px]:grid-cols-3">
              {features.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex flex-col items-center text-center">
                  <Icon aria-hidden="true" className="mb-2 h-12 w-12 text-[#032b41] min-[769px]:h-15 min-[769px]:w-15" />
                  <h3 className="mb-4 text-xl leading-[normal] font-medium text-[#032b41] min-[769px]:text-2xl">{title}</h3>
                  <p className="text-sm leading-[normal] font-light text-[#394547] min-[769px]:text-lg">{description}</p>
                </div>
              ))}
            </div>
            <Statistics headings={firstHeadings} stats={firstStats} />
            <Statistics headings={secondHeadings} stats={secondStats} reversed />
          </div>
        </section>

        {/* Member testimonials and a second login call to action. */}
        <section id="reviews" className="w-full py-10">
          <div className={row}>
            <h2 className={sectionTitle}>What our members say</h2>
            <div className="mx-auto max-w-150">
              {reviews.map((review) => (
                <article key={review.name} className="mb-8 rounded bg-[#fff3d7] p-4 font-light">
                  <div className="mb-2 flex items-center gap-2 text-[#032b41]"><span>{review.name}</span><span aria-label="5 out of 5 stars" className="flex text-[#0564f1]">{Array.from({ length: 5 }, (_, index) => <BsStarFill key={index} aria-hidden="true" className="h-4 w-4" />)}</span></div>
                  <p className="text-sm leading-[1.4] tracking-[0.3px] text-[#394547] min-[769px]:text-base">{review.text}</p>
                </article>
              ))}
            </div>
            <div className="flex justify-center"><LoginButton className="flex h-10 w-full max-w-75 min-w-45 cursor-pointer items-center justify-center rounded bg-[#2bd97c] text-base leading-[normal] text-[#032b41] hover:bg-[#20ba68]" /></div>
          </div>
        </section>

        {/* Download, rating, and reading-habit highlights. */}
        <section id="numbers" className="w-full py-10">
          <div className={row}>
            <h2 className={sectionTitle}>Start growing with Summarist now</h2>
            <div className="grid grid-cols-1 gap-6 min-[769px]:grid-cols-3 min-[769px]:gap-10">
              {[
                { icon: <BiCrown className="h-12 w-12" />, title: "3 Million", description: "Downloads on all platforms" },
                { icon: <><BsStarFill className="h-5 w-5" /><BsStarFill className="h-5 w-5" /><BsStarFill className="h-5 w-5" /><BsStarFill className="h-5 w-5" /><BsStarHalf className="h-5 w-5" /></>, title: "4.5 Stars", description: "Average ratings on iOS and Google Play" },
                { icon: <RiLeafLine className="h-12 w-12" />, title: "97%", description: "Of Summarist members create a better reading habit" },
              ].map((item) => (
                <div key={item.title} className="flex flex-col items-center rounded-xl bg-[#d7e9ff] px-6 pt-6 pb-10 text-center">
                  <div aria-hidden="true" className="flex h-15 items-center gap-1 text-[#0365f2]">{item.icon}</div>
                  <h3 className="mb-4 text-[32px] leading-[normal] font-semibold text-[#032b41] min-[769px]:text-[40px]">{item.title}</h3>
                  <p className="text-sm leading-[normal] font-light text-[#394547] min-[769px]:text-base">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Grouped footer navigation placeholders and copyright. */}
      <footer className="bg-[#f1f6f4] py-10">
        <div className={row}>
          <div className="mt-8 mb-16 flex flex-col gap-8 text-sm min-[769px]:flex-row min-[769px]:justify-between">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="mb-4 text-lg leading-[normal] font-semibold text-[#032b41]">{group.title}</h2>
                <ul className="space-y-3 text-[#394547]">{group.items.map((item) => <li key={item} className="cursor-not-allowed leading-none">{item}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="text-center font-medium text-[#032b41]">Copyright &copy; 2023 Summarist.</p>
        </div>
      </footer>
    </>
  );
}