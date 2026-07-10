import React from "react";
import Developer from "./components/Developer";
import { User2 } from "lucide-react";
const App = () => {
  return (
    <div className="flex justify-center h-screen items-center flex-wrap gap-8">
      <Developer
        image={
          <User2 className="profile-image w-32 h-32 rounded-full object-cover ring-4 ring-indigo-50 shadow-sm mb-4" />
        }
        name="Hamad"
        profession="Web Developer"
        experience="2"
        bio="Passionate about crafting pixel-perfect interfaces and responsive web applications using React."
        skills={["HTML", "CSS", "JavaScript", "React"]}
      />
      <Developer
        image={
          <User2 className="profile-image w-32 h-32 rounded-full object-cover ring-4 ring-indigo-50 shadow-sm mb-4" />
        }
        name="Khan"
        profession="Back End Developer"
        experience="3"
        bio="Bridging the gap between beautiful visual design and clean, interactive frontend architectures."
        skills={["Node.js", "Express.js", "MongoDB", "PostgreSQL"]}
      />
      <Developer
        image={
          <User2 className="profile-image w-32 h-32 rounded-full object-cover ring-4 ring-indigo-50 shadow-sm mb-4" />
        }
        name="Ali"
        profession="App Developer"
        experience="1"
        bio="Specializing in building scalable web architectures, API integrations, and modern UI components."
        skills={["Flutter", "React Native", "Dart"]}
      />
    </div>
  );
};

export default App;
