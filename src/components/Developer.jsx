import React from "react";

export default function Developer({
  image,
  name,
  profession,
  experience,
  bio,
  skills,
}) {
  return (
    <section className=" w-full max-w-md profile-card bg-white rounded-2xl shadow-md border border-slate-200 p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* <img
        src={image}
        alt={`${name}'s profile`}
        className="profile-image w-32 h-32 rounded-full object-cover ring-4 ring-indigo-50 shadow-sm mb-4"
      /> */}
      {image}

      <h2 className="profile-name text-2xl font-bold tracking-tight text-slate-800">
        {name}
      </h2>

      <p className="text-sm font-semibold text-indigo-600 mt-1 mb-2">
        {profession} • {experience} {experience === 1 ? "year" : "years"}{" "}
        Experience
      </p>

      <p className="text-slate-600 text-sm leading-relaxed mb-6">{bio}</p>

      <div className="w-full text-left bg-slate-50 rounded-xl p-4 border border-slate-100 grow mb-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          Skills
        </h3>
        <ul className="skills-list grid grid-cols-2 gap-2 text-xs font-medium text-slate-700 list-none">
          {skills.map((skill, index) => (
            <li
              key={index}
              className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 shadow-sm"
            >
              <span className="text-indigo-500">⚡</span> {skill}
            </li>
          ))}
        </ul>
      </div>

      <button className="cursor-pointer w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-4 rounded-xl text-sm font-semibold shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
        Get In Touch
      </button>
    </section>
  );
}
