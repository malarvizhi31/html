
import { useEffect, useState } from "react";

function Chat() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    console.log("Chat Mounted");

    function receiveMessage(event) {
      console.log("New message:", event.detail);
    }

    window.addEventListener("newMessage", receiveMessage);

    return () => {
      console.log("Chat Unmounted");

      window.removeEventListener(
        "newMessage",
        receiveMessage
      );
    };
  }, []);

  return (
    <div>
      <h1>Chat Page</h1>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message"
      />

      <button
        onClick={() =>
          window.dispatchEvent(
            new CustomEvent("newMessage", {
              detail: message
            })
          )
        }
      >
        Send
      </button>
    </div>
  );
}

export default Chat;
