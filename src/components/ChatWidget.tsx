import chatIcon from "../assets/chatIcon.png";
import "./ChatWidget.css";

function ChatWidget() {
  return (
    <button type="button" className="chat-widget" aria-label="Začniva klepet">
      <img src={chatIcon} alt="Začniva klepet" />
    </button>
  );
}

export default ChatWidget;
