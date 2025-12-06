import React from "react";
import { TypeAnimation } from "react-type-animation";

const TypingAnim = () => {
   return <TypeAnimation
  sequence={[
    
    'Chat with your own AI',
    2000,
    'Built with OpenAI ',
    1500,
    'Your own customized ChatGPT',
    1000,
  ]}
  speed={50}
  style={{ 
    fontSize: '60px',
    color: "white", 
    display: "inline-block", 
    textShadow: "1px 1px 20px #000" }}
  repeat={Infinity}
/>
};

export default TypingAnim;