


import { useEffect, useRef, useState } from "react";

function Skills() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = ["HTML", "CSS", "JavaScript", "React.js", "Java"];

  return (
    <section id="skills" ref={sectionRef}>
      <h1 className="title">
        My <span>Skills</span>
      </h1>

      <div className="container">
        {skills.map((skill, index) => (
          <div
            className={`card ${visible ? "show" : ""}`}
            key={skill}
            style={{ "--i": index }}
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;


