import { TypeAnimation } from "react-type-animation";

const TypingAnim = () => {
  return (
    <TypeAnimation
      sequence={[
        // Same substring at the start will only be typed once, initially
        "Chat With Your OWN AI",
        1000,
        "Built With Google Gemini",
        2000,
        "Your Own Customized MERN Gemini",
        1500,
      ]}
      speed={50}
      style={{
        fontSize: "clamp(22px, 6vw, 32px)",
        fontWeight: "700",
        background: "linear-gradient(135deg, #1ba1e3 0%, #9b51e0 50%, #e25492 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        display: "inline-block",
        maxWidth: "100%",
        textShadow: "0px 0px 30px rgba(155, 81, 224, 0.3)",
      }}
      repeat={Infinity}
    />
  );
};

export default TypingAnim;
