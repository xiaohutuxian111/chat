import "./newPrompt.css";
import { useRef, useEffect } from "react";

const NewPrompt = () => {
  const endRef = useRef(null);
  useEffect(() => {
    endRef.current.scrollIntoView({ behavior: "smooth" });
  }, []);
  return (
    <>
    
      <div className="endChat" ref={endRef}></div>
      <form className="newForm">
        <lebal htmlFor="file">
          <img src="/attachment.png" alt="" />
        </lebal>
        <input id="file" type="file" multiple={false} hidden />
        <input type="text" placeholder="Ask anting ..." />
        <button>
          <img src="/arrow.png" alt="" />
        </button>
      </form>
    </>
  );
};

export default NewPrompt;
