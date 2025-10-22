import ProfileAvatar from "@/shared/components/avatar/ProfileAvatar";
import styles from "./ChatInput.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { useState, useRef, useEffect } from "react";
import { ChatInputProps } from "./types";

const ChatInput = ({
  avatar
}: ChatInputProps) => {
  const [message, setMessage] = useState("");
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  // Autoexpand do textarea
  useEffect(() => {
    if (textAreaRef.current) {
    textAreaRef.current.style.height = "auto";
    const newHeight = Math.min(textAreaRef.current.scrollHeight, 120);
    textAreaRef.current.style.height = newHeight + "px";

    textAreaRef.current.style.overflowY = newHeight >= 120 ? "auto" : "hidden";
  }
  }, [message]);

  const handleSendMessage = () => {
    if (!message.trim()) return;
    console.log("Send:", message);
    setMessage("");
  };

  return (
    <div className={styles.chatInputContainer}>
      <ProfileAvatar avatarImage={avatar} boxShadow="0 4px 10px rgba(0,0,0,0.2)" size={44} backgroundColor={"white"} iconColor={"black"} />
      <div className={styles.inputWrapper}>
        <div className={styles.textAreaWrapper}>
          <textarea
            ref={textAreaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Escreva uma mensagem..."
            className={styles.chatTextArea}
            rows={1}
          />
        </div>
      </div>
      <button className={styles.submitButton} onClick={handleSendMessage}>
          <BaseIcon name="FaPaperPlane" size={18} color="#fff" />
        </button>
    </div>
  );
};

export default ChatInput;