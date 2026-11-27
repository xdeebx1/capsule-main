import { FaGithub, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

import MarqueeText from '../Marquee/MarqueeText';

const Footer = () => {
    return (
        <section className='w-screen h-dvh px-6 mt-10'>
            <p className='text-[.7rem] text-[#eae5dd] choose-subtitle mt-10'>Interested in an amazing adventure?<br />Reserve one of our Capsules<span>®</span></p>
            <div>
                <MarqueeText />
            </div>

            <div className='flex justify-between items-center text-2xl mt-14'>
                <h3 className='text-[#b1a696]'>
                    مطور ويب متكامل ومهندس ذكاء اصطناعي.<br />
                    أصمم منصات تعليمية وتطبيقات ويب وموبايل وأنظمة ذكاء اصطناعي.<br /><br />
                    <a href="tel:+201283865399" className='text-[#f4efe7] hover:text-[#c4c1b9] underline'>واتساب / تليجرام: 01283865399</a>
                </h3>

                <div className='flex flex-col justify-center items-end'>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Welcome</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Introduction</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Houses</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Why Capsules®</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Activites</a>
                    <a href="#welcome" className='text-[#f2ede5] text-2xl'>Feedback</a>
                </div>
            </div>

            <div className="w-full flex justify-between items-center mt-20">
                <div className="flex justify-center items-center gap-1">
                    <a href="https://github.com/xdeebx1" target="_blank" rel="noreferrer" aria-label="GitHub" className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5]'><FaGithub className="text-xl" /></a>
                    <a href="tel:+201283865399" aria-label="واتساب" className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5]'><FaWhatsapp className="text-xl" /></a>
                    <span aria-label="تليجرام: 01283865399" className='border-[1px] border-[#c4c1b9] rounded-full p-3 text-[#f2ede5]'><FaTelegramPlane className="text-xl" /></span>
                </div>

                <div>
                    <p className="text-[0.8rem] text-[#b1a696] text-right">
                        Meet Capsules®—modern and cozy<br />
                        houses, in the California desert.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Footer;