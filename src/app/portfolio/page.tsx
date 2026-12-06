import Image from "next/image";
import Link from "next/link";
import { TbExternalLink } from "react-icons/tb";




export default function Portfolio() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">

      
      <div className="flex min-h-screen flex-col items-center justify-center "> 
        <h1 className="text-4xl text-center text-white md:text-7xl font-Arimo font-bold z-20 pointer-events-none select-none">
            PORTFOLIO
        </h1>
        <video playsInline src="/videos/computer science.mp4" autoPlay loop muted preload='auto' width='1280' height='720' className="object-cover absolute w-screen h-screen justify-center z-0 pointer-events-none"></video>
        <div className="bg-black absolute w-full h-screen justify-center z-10 opacity-30"></div>
      </div>
      
      {/* White Space */}
      <div className="flex pt-[50px] w-full flex-col justify-center bg-white">

        {/* Title */}
        <h1 className="text-center text-4xl md:text-7xl font-Arimo text-black font-bold py-[50px]">
          PROJECTS
        </h1>

        {/* Content Group: Projects */}
        <div className="flex flex-col py-[30px]">

          {/* Item Group */}
          <div className="flex flex-wrap w-full pb-[40px] md:pb-[50px] justify-start md:justify-center items-center px-[50px] md:px-0">
            {/* Item Content */}
            <div className="flex flex-col w-[900px]">
              <h2 className="text-2xl md:text-3xl font-Arimo text-black font-bold whitespace-pre-line pb-[10px]">PERSONAL WEBSITE</h2>
              <p className="font-Anonymous_Pro text-xl text-black flex-wrap">
                This is my personal website and creative home base. It features a responsive web design, a video landing page, a portfolio of technical projects, a photography gallery, and a personal blog. The blog is backed by a Supabase-hosted PostgreSQL database, with a browser-based admin page secured by email authentication and Row Level Security. The site is built with Next.js, TypeScript, and Tailwind CSS and deployed on Vercel.
              </p>
            </div>
            {/* Item Media */}
            <div className=" font-Anonymous_Pro text-xl font-extrabold text-blue-800 flex-wrap pt-[20px] md:pt-0 w-[200px] flex flex-col">
              <div className="flex flex-row"><Link target="_blank" href="https://www.chrisrtse.com/">Website </Link><TbExternalLink/></div>
              <div className="flex flex-row"><Link target="_blank" href="https://github.com/isaiahrashadfan/chrisrtse">Github </Link><TbExternalLink/></div>
            </div>
          </div>

          {/* Item Group */}
          <div className="flex flex-wrap w-full pb-[40px] md:pb-[50px] justify-start md:justify-center items-center px-[50px] md:px-0">
            {/* Item Content */}
            <div className="flex flex-col w-[900px]">
              <h2 className="text-2xl md:text-3xl font-Arimo text-black font-bold whitespace-pre-line pb-[10px]">SMS SPAM TEXT IDENTIFIER</h2>
              <p className="font-Anonymous_Pro text-xl text-black flex-wrap">
                This is an AI-powered security tool designed to help users quickly verify suspicious text messages. It features a responsive interface where users can paste an SMS message to receive real-time threat assessments and actionable insights on whether the text is safe or a potential scam. The analysis is powered by the OpenAI API, which evaluates message context for phishing indicators, urgency cues, and social engineering tactics. The application is built with Next.js, React, TypeScript, and Tailwind CSS and deployed on Vercel.
              </p>
            </div>
            {/* Item Media */}
            <div className=" font-Anonymous_Pro text-xl font-extrabold text-blue-800 flex-wrap pt-[20px] md:pt-0 w-[200px] flex flex-col">
              <div className="flex flex-row"><Link target="_blank" href="https://github.com/isaiahrashadfan/sms-scam-identifier">Github </Link><TbExternalLink/></div>
            </div>
          </div>



        </div>

        
      </div>

      
    </main>
  );
}
