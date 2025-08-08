import React from "react";
import Educationcard from "./Educationcard";

const Education = () => {
  const educations = [
    {
      title: "Bs Computer Sciene",
      Year: "2021-2025",
      Institute: "Gc University Fsd",
    },
    {
      title: "F.s.c",
      Year: "2019-2021",
      Institute: "Government Graduate College Kamalia",
    },
    {
      title: "Matric",
      Year: "2017-2019",
      Institute: "Government Labortayry School Kamalia",
    },
  ];
  return (
    <div>
      {educations.map((element) => {
        return (
          <Educationcard
            title={element.title}
            Year={element.Year}
            Institute={element.Institute}
          />
        );
      })}
    </div>
  );
};
export default Education;
