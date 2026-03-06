import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";

//Internal imports

import {
  CheckIfWalletIsConnected,
  connectWallet,
  connectingWithContract,
} from "../Utils/apiFeature";

export const ChatAppContext = React.createContext(); // use contect xt

export const ChatAppProvider = ({ children }) => {
  //use states
  const [account, setAccount] = useState("");
  const [userName, setUserName] = useState("");
  const [friendLists, setFriendLists] = useState([]);
  const [friendMsg, setFriendMsg] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userlist, setUserlist] = useState([]);
  const [error, setError] = useState("");

  //Chat user data
  const [currentUserName, setCurrentUserName] = useState("");
  const [currentUserAddress, setCurrentUserAddress] = useState("");

  const router = useRouter();

  //Fetch data on load
  const fetchData = async () => {
    try {
      //Get contract
      const contract = await connectingWithContract();
      //Get account
      const connectAccount = await connectWallet();
      setAccount(connectAccount);
      //Get user name
      //const userName = await contract.getUserName(connectAccount);
      //setUserName(userName);
      //Get friend list
      const friendlist = await contract.getMyFriendlist();
      setFriendLists(friendlist);
      //Get all users
      const userList = await contract.getAllAppUsers();
      setUserlist(userList);
    } catch (error) {
      setError("Please Install And Connect Your Wallet");
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  //Read messages
  const readMessage = async (friendAddress) => {
    try {
      const contract = await connectingWithContract();
      const read = await contract.readMessage(friendAddress);
      setFriendMsg(read);
    } catch (error) {
      setError("Current user has no message history");
    }
  };

  //Create Account
  const createAccount = async ({ name, accountAddress }) => {
    try {
      //  if (name || accountAddress) {
      //  return setError("Name or Accountaddress, cannot be empty");
      //  }
        const contract = await connectingWithContract();
        const getCreateduser = await contract.createAccount(name);
        setLoading(true);
        await getCreateduser.wait();
        setLoading(false);
        window.location.reload();
    } catch (error) {
      setError("Error creating account, Please reload the browser");
    }
  };

  //Add your friend
  const addFriends = async ({ name, accountAddress }) => {
    try {
      if (name || accountAddress) {
        return setError("Name or account address, cannot be empty");
      }
      const contract = await connectingWithContract();
      const addMyFriend = await contract.addFriend(accountAddress, name);
      setLoading(true);
      await addMyFriend.wait();
      setLoading(false);
      window.location.reload();
    } catch (error) {
      setError("Error adding friend, Please reload the browser");
    }
  };

  //Send message
  const sendMessage = async ({ msg, address }) => {
    try {
      if (msg || address) {
        return setError("Please type your message ");
      }
      const contract = await connectingWithContract();
      const addMessage = await contract.sendMessage(address, msg);
      setLoading(true);
      await addMessage.wait();
      setLoading(false);
      window.location.reload();
    } catch (error) {
      setError("Error sending message, Please reload the browser");
    }
  };

  //Read Info
  const readUser = async (userAddress) => {
    const contract = await connectingWithContract();
    const userName = await contract.getUserName(userAddress);
    setCurrentUserName(userName);
    setCurrentUserAddress(userAddress);
  };

  return (
    <ChatAppContext.Provider 
      value={{
        readMessage,
        createAccount,
        addFriends,
        sendMessage,
        readUser,
        connectWallet,
        CheckIfWalletIsConnected,
        account,
        userName,
        friendLists,
        friendMsg,
        userlist,
        loading,
        error,
        currentUserName,
        currentUserAddress,
      }}
    >
      {children}
    </ChatAppContext.Provider>  //xt
  );
};
