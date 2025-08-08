import React from "react";

const Nav = ({ age, skill, hobby }) => {
  return (
    <div>
      <h1>
        Hello i am Ali. I am {age} years old. I am a {skill}.My hobby is{" "}
        {hobby}
      </h1>
      <p className="color">
        I'm happy to write some words about you! However, I have to admit that I
        don't know much about you yet. Could you please tell me a bit more about
        yourself? What would you like me to focus on? Your interests,
        personality, or something else?
      </p>
    </div>
  );
};

export default Nav;
