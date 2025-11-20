import { Asterisk } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="text-center">
     <div className="flex justify-center  items-center border-4 border-[#161616] rounded-full px-4 py-2 w-fit mx-auto mb-6">
      <Asterisk size={34} className="text-[#af4f2d]"/>
      <h1 className="text-[#6d6d6d] text-lg">Start free an get $100 i core tire credits </h1>
     </div>
     <h1 className="text-[#f3f3f3] text-3xl p-2 sm:text-7xl">Unlock 
      <span className="text-[#e55d2b]"> Peak </span> 
       Productivity <br/> Collaborate With AI</h1>
       <p className="text-[#989898] sm:mt-3  sm:text-xl">
        Automate workflows, enhance decision making & focus with AI by your side.
      </p>

      <div className="flex gap-2 justify-center mt-4 sm:mt-6">
        <button className="bg-[#f25c28] text-[#330e05] sm:text-xl p-2 sm:p-4 rounded-full ">Get Started - For Free</button>
        <button className="bg-[#2c2c2c] text-[#b2b2b2]  sm:text-xl p-2 sm:p-4 rounded-full ">Book a Demo</button>
      </div>
      <Image src="/Hero-img.png" alt="hero-image" width={1700} height={600} className="mx-auto mt-6"/>
      
      {/* brands section */}

      <div className="bg-[#111111] pt-10 sm:pt-18">
        <h1 className="text-[#cfcfcf] sm:text-xl mb-5 sm:mb-10">Trusted by the 
          <span className="text-[#f45a27] "> teams </span>  across the globe</h1>
        <Image src="/img.png" alt="brand-image" width={1200} height={600} className="mx-auto sm:pb-10 px-4"/>
              {/* tool section */}

          <div className=" pt-12 sm:pt-20 pb-6">
        <h1 className="text-[#3e3e3e] text-sm ">OUR API TOOLS</h1>
        <h1 className="text-[#d9d9d9] pt-3 text-3xl sm:text-6xl">Scaleable APIs for <br/> Autonomous Intelligence</h1>
        
        {/* tools boxes */}

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-8 px-6 sm:px-20">
          <div className="text-start w-full sm:w-64 md:w-72 lg:w-100">
            <Image src="/img1.png" alt="tool-image" width={500} height={400} className="w-full h-auto object-contain mt-6"/>
            <h1 className="text-[#b5b5b5] text-lg sm:text-xl pt-2">Personalization</h1>
            <p className="text-[#696969] text-base sm:text-lg">
              Our purpose-built AI specialist take care of all your repetitive marketing tasks
           </p>
          </div>
          <div className="text-start w-full sm:w-64 md:w-72 lg:w-100">
            <Image src="/img2.png" alt="tool-image" width={500} height={400} className="w-full h-auto object-contain mt-6"/>
            <h1 className="text-[#b5b5b5] text-lg sm:text-xl pt-2">Proactivity</h1>
             <p className="text-[#696969] text-base sm:text-lg">
              Our purpose-built AI specialist take care of all your repetitive marketing tasks
           </p>
          </div>
          <div className="text-start w-full sm:w-64 md:w-72 lg:w-100">
            <Image src="/img3.png" alt="tool-image" width={500} height={400} className="w-full h-auto object-contain mt-6"/>
            <h1 className="text-[#b5b5b5] text-lg sm:text-xl pt-2">Small Models</h1>
             <p className="text-[#696969] text-base sm:text-lg">
              Our purpose-built AI specialist take care of all your repetitive marketing tasks
           </p>
          </div>
        </div>
      </div>
      </div>
{/* teams section */}

<div className="mt-10 sm:mt-20 mb-10">
  <h1 className="text-[#e35e2d] text-sm pb-3 ">JOIN OUR TEAM</h1>
  <h1 className="text-[#e4dfcf] text-4xl sm:text-7xl sm:pt-4 ">Open Positions</h1>

  {/* open positions boxes */}

  <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 px-6 sm:px-20 mt-10 sm:mt-20">
    
            {/* first box */}
    <div className="bg-[#161616] rounded-xl w-full sm:w-72 md:w-80 text-start flex flex-col p-6 min-h-72">
      <h1 className="text-[#8e8e84] border-b-3 border-[#1f1d1d] pb-3 py-2 px-2 text-lg">
        Research
      </h1>
      <p className=" text-[#bcbbaf] text-2xl sm:text-3xl px-2 py-4 ">
        AI Research <br /> Scientist
      </p>
      <span className="flex justify-between items-center px-2 mt-auto mb-2">
        <p className="text-sm text-[#8e8e84] ">NEW YORK, NY</p>
        <Image src="/icon1.png" alt="arrow-icon" width={40} height={20} className=""/>
      </span>
    </div>

            {/* second box */}
<div className="bg-[#0e0e0e] border border-[#161616] rounded-xl w-full sm:w-72 md:w-80 text-start flex flex-col p-6 min-h-72">
      <h1 className="text-[#8e8e84] border-b-3 border-[#161616] pb-3 py-2 px-2 text-lg">
        Development
      </h1>
      <p className=" text-[#bcbbaf] text-2xl sm:text-3xl px-2 py-4 ">
        Frontend Engineer
      </p>
      <span className="flex justify-between items-center px-2 mt-auto mb-2">
        <p className="text-sm text-[#8e8e84] ">NEW YORK, NY</p>
        <Image src="/icon2.png" alt="arrow-icon" width={40} height={20} className=""/>
      </span>
  </div>

            {/* third box */}
<div className="bg-[#0e0e0e] border border-[#161616] rounded-xl w-full sm:w-72 md:w-80 text-start flex flex-col p-6 min-h-72">
      <h1 className="text-[#8e8e84] border-b-3 border-[#161616] pb-3 py-2 px-2 text-lg">
        Development
      </h1>
      <p className=" text-[#bcbbaf] text-2xl sm:text-3xl px-2 py-4 ">
        Machine Learning Engineer
      </p>
      <span className="flex justify-between items-center px-2 mt-auto mb-2">
        <p className="text-sm text-[#8e8e84] ">NEW YORK, NY</p>
        <Image src="/icon2.png" alt="arrow-icon" width={40} height={20} className=""/>
      </span>
  </div>


{/* fourth box */}

<div className="bg-[#0e0e0e] border border-[#161616] rounded-xl w-full sm:w-72 md:w-80 text-start flex flex-col p-6 min-h-72">
      <h1 className="text-[#8e8e84] border-b-3 border-[#161616] pb-3 py-2 px-2 text-lg">
        Marketing
      </h1>
      <p className=" text-[#bcbbaf] text-2xl sm:text-3xl px-2 py-4 ">
        Content & Communications Strategist
      </p>
      <span className="flex justify-between items-center px-2 mt-auto mb-2">
        <p className="text-sm text-[#8e8e84] ">NEW YORK, NY</p>
        <Image src="/icon2.png" alt="arrow-icon" width={40} height={20} className=""/>
      </span>
  </div>
  </div>

   {/* cta button */}
        <button className="bg-[#2c2c2c] text-[#b7b7b7] rounded-full px-3 py-2 mt-5 sm:mt-8 ">View All Openings</button>

</div>


          {/* Blogs Session */}
<div className=" bg-[#161616] pt-12 sm:pt-20 pb-6">
        <h1 className="text-[#525151] text-sm ">OUR BLOGS</h1>
        <h1 className="text-[#f8f8f8] pt-3 text-3xl sm:text-6xl">
            <span className="text-[#db5d31]"> Explore </span> 
          Tools, Insights,  <br/> and Knowledge
        </h1>
        <Image src="/img4.png" alt="blog-image" width={1500} height={600} className="mx-auto mt-10 sm:mt-20"/ >
        
        {/* cta button */}
        <button className="bg-[#2c2c2c] text-[#b7b7b7] rounded-full px-3 py-2 mt-5 sm:mt-12 ">View All Resources</button>

        </div>

        <Image src="/img6.png" alt="register-image" width={1000} height={600} className="mx-auto mt-10 sm:mt-20"/ >
      
    </section>
  )
}