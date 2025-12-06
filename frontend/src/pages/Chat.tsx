import { Avatar, Box, Button, IconButton, Typography } from "@mui/material";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { red } from "@mui/material/colors";
import { ChatItem } from "../components/chat/ChatItem";
import { IoMdSend } from "react-icons/io";
import { deleteUserChats, getUserChats, sendChatRequest } from "../helpers/api-communicator";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
type Message = {
    role : "user" | "assistant";
    content : string;
};
const Chat = () => {
    const navigate = useNavigate();
    const auth = useAuth();
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [chatMessages, setChatMessages] = useState<Message[]>([]);
    const handleSubmit = async() =>{
        const content = inputRef.current?.value as string;
        if( inputRef && inputRef.current){
            inputRef.current.value = ""
        } 
        const newMessage: Message = { role: "user", content};
        setChatMessages((prev) => [...prev ,newMessage]);
        const chatData = await sendChatRequest(content);
        setChatMessages([...chatData.chats]);
    }; 

    const handleDelete = async() =>{
        try {
            toast.loading("deleting chats" , {id : "deleteChats"});
            await deleteUserChats();
            setChatMessages([]);
            toast.success("deleted chats successfully" , {id : "deleteChats"});
        } catch (error) {
            console.log(error);
            toast.error("deleting chats failed" , {id : "deleteChats"});
        }
    }

    useLayoutEffect(() => {
        if( auth?.isLoggedIn && auth.user){
            toast.loading("Loading Chats", {id : "loadChats"});
            getUserChats()
            .then((data)=>{
                setChatMessages([...data.chats]);
                toast.success("Successfully loaded chats", {id : "loadChats"});
            })
            .catch((err) => {
                console.log(err);
                toast.error("Loading chats failed", {id : "loadChats"});
            });
        }
    },[auth]);

    useEffect(() =>{
        if(!auth?.user){
            navigate("/login");
        }
    }, [auth]); 

    return (
        <Box sx = {{
            display : "flex",
            flex : 1,
            width : "100%",
            height : "100%",
            mt : 3,
            gap : 3, 
        }}
        >
            <Box sx = {{display : { md : "flex", xs : "none", sm : "none"},flex: 0.2, flexDirection : "column",}}>
                <Box sx = {{
                    display : "flex",
                    height : "60vh",
                    width : "100%",
                    bgcolor : "rgb(17,29,39)",
                    borderRadius : 5, 
                    flexDirection : 'column',
                    mx : 3
                }}
                >
                    <Avatar sx = {{
                        mx : "auto",
                        my : 2,
                        bgcolor : "white",
                        color : "black",
                        fontWeight : 700,
                    }}> 
                    {auth?.user?.name[0]},
                    {auth?.user?.name.split(" ")[1][0]}
                    </Avatar>
                    <Typography sx = {{ mx : "auto", fontFamily : "work sans"}}>
                        You are talking to a ChatBot
                    </Typography>
                    <Typography sx = {{ mx : "auto", fontFamily : "Work Sans", my: 3, p: 3}}>
                        You can ask me anything realted to Knowledge, Science, Programming. My name is GPT and I am a virtual AI assistant. I can help you.
                    </Typography>
                    <Button onClick={handleDelete} sx = {{
                        width:"200px",
                        my: "auto",
                        mx : "auto",
                        color: "white",
                        fontWeight : 700,
                        borderRadius: 3,
                        bgcolor : red[300],
                        ":hover" : {
                            bgcolor : red.A400
                        }}}>
                            CLEAR CONVERSATION
                    </Button>
                </Box>
            </Box>
            <Box sx = {{display : "flex",overflowX : "hidden", maxWidth : "100%", flex : {md : 0.8, sm : 1, xs : 1}, flexDirection : "column", px : 3, }}>
                <Typography sx = {{
                    textAlign : "center", 
                    fontSize : "40px", 
                    color : "white", 
                    mb : 2, 
                    mx: "auto",
                    fontWeight : 600,
                }}>
                    Model - GPT 3.5 Turbo
                </Typography>
                <Box sx = {{
                    width : "100%",
                    height : "60vh",
                    borderRadius : 3, 
                    mx : "auto",
                    display : "flex",
                    flexDirection : "column",
                    overflow : "scroll",
                    overflowX : "auto ",
                    overflowY : "auto",
                    scrollBehavior : "smooth",
                 }}
                >{chatMessages.map((chat) => (
                    //@ts-ignore
                    <ChatItem content = {chat.content} role={chat.role}/>
                ))}
                </Box>
                <div style={{ 
                    width: "100%", 
                    padding:"20px", 
                    borderRadius: 8, 
                    backgroundColor:"rgb(17,27,39)",
                    display: "flex",
                    margin : "auto", 
                    }}
                >
                    {" "}
                    <input 
                    ref={inputRef}
                    type="text"
                    style={{
                        width: "100%",
                        backgroundColor: "transparent",
                        padding: "10px",
                        border : "none",
                        outline: "none",
                        color: "white", 
                        fontSize: "20px",
                    }}
                />
                <IconButton onClick={handleSubmit} sx={{ml:"auto", color : "white"}}>
                    <IoMdSend/>
                </IconButton>
                </div>
                
            </Box>
        </Box>
    );
};

export default Chat;