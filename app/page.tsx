import { Mail, Phone, MessageSquare, Globe } from 'lucide-react';
import ProjectCard from './projectCard';
import { arr, Name, headerLinksArray, role, Featured_Projects, travel_agancy, Skills, skillsArray, Languages, LanguagesArray, Profile, Profile_desc } from './data';
import { Fragment } from 'react/jsx-runtime';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

export default function Resume() {
  return (
    <div className="bg-green-500  print:p-0 print:m-0 print:bg-white text-gray-800">
      {/* Target dimensions: standard A4 single page */}
      <div className="mx-auto bg-white p-8  w-[210mm] min-h-[297mm] 
         
        text-[13px] leading-relaxed">


        {/* Header Section */}
        <header className="border-b-2 border-gray-200 pb-4  flex justify-between ">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{Name}</h1>
            <p className="text-base font-semibold text-blue-600 mt-1">{role}</p>
            <span>Beni Suef, Egypt</span>
          </div>

          {/* Contact Info Section */}
          <div className="text-gray-600 gap-1 flex flex-col items-end">

            {headerLinksArray.map(({ Icona, got_to, icon_coloe, text, text_color }) => {
              return (
                <Fragment key={text}>
                  {got_to.length > 0 ?
                    <div className="flex items-center gap-2">
                      <a href={got_to} target="_blank" className={`hover:underline  ${text_color}`}>{text}</a>
                      <Icona className={`w-4 h-4  ${icon_coloe}`} />
                    </div>

                    :

                    <div className="flex items-center gap-2">
                      <span>{text}</span>
                      <Icona className={`w-4 h-4 ${icon_coloe}`} />

                    </div>

                  }

                </Fragment>
              )
            })}
          </div>
        </header>

        {/* Two Column Grid */}
        <div className="grid pt-5 grid-cols-3 gap-6">

          {/* Left Column: Skills & Education (1/3 width) */}
          <div className="col-span-1 flex flex-col gap-5 border-r border-gray-200 pr-4">

            {/* div 1 skills */}
            <div className={`flex flex-col gap-2`}>
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider  pb-1 border-b border-gray-300">{Skills}</h2>
              {skillsArray.map(({ desc, text }) => {
                return (
                  <div key={text}>
                    <h3 className="font-bold text-gray-700">{text}</h3>
                    <p className="text-gray-600">{desc}</p>

                  </div>
                )
              })}

            </div>

            {/* div 2 Languages */}
            <div className={`flex flex-col gap-2`}>
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider  pb-1 border-b border-gray-300">{Languages}</h2>
              {LanguagesArray.map(({ commaa, lang, level }) => {
                return (
                  <div className={`flex gap-1 items-center`} key={lang}>
                    <span className={`font-bold `}>{lang}</span>
                    <span>{commaa}</span>
                    <span>{level}</span>

                  </div>
                )
              })}
            </div>

            {/*div 3 Profile Summary */}
            <div className={`flex flex-col gap-2`}>
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider  pb-1 border-b border-gray-300">{Profile}</h2>
              <p className="text-gray-600 text-">
                {Profile_desc}
              </p>
            </div>
            {/* div 4  */}
            <div className={`flex flex-col gap-4`}>

              <h3 className="text-xl font-bold border-b  pb-1">{travel_agancy.title}</h3>
              <div className="flex gap-3 text-xl">
                <a href={travel_agancy.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
                <a href={travel_agancy.live} target="_blank" rel="noreferrer" aria-label="Live Site"><FaExternalLinkAlt /></a>
              </div>
              <p>
                {travel_agancy.desc}
              </p>
              <div className={`flex gap-1 whitespace-nowrap flex-wrap`}>
                {travel_agancy.tech.map((d, idx) => {
                  return (
                    <div className={`flex gap-1`} key={idx}>
                      <span>{d}</span>
                      {idx != travel_agancy.tech.length - 1 && <span>**</span>}
                    </div>

                  )
                })}
              </div>
            </div>


          </div>



          {/* Right Column: Featured Projects (2/3 width) */}
          <div className="col-span-2 flex flex-col gap-5">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider  pb-1 border-b border-gray-300">{Featured_Projects}</h2>


            {arr.map((project) => {
              return (
                <ProjectCard key={project.desc} project={project}></ProjectCard>

              )
            })}

          </div>

        </div>





      </div>
    </div>
  );
}
