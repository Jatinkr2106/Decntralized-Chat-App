

// SPDX-License-Identifier: MIT
pragma solidity >=0.7.0 <0.9.0;

contract ChatApp{
    //USER STRUCT 
    struct user{
        string name;
        friend[] friendList;
    }

    struct friend {
        address pubKey;
        string name;
    }

    struct message {
        address sender;
        uint256 timestamp;
        string msg;
    }

    struct AlluserStruck{
        string name;
        address accountAddress;
    }

    AlluserStruck[] getallUsers;

    mapping(address => user) userList;
    mapping(bytes32 => message[]) allMessages;

    //CHECK USER EXISTENCE
    function checkUserExists(address pubKey) public view returns(bool){
        return bytes(userList[pubKey].name).length > 0;
    }

    //CREATE ACCOUNT
    function createAccount(string calldata name) external {
        require(checkUserExists(msg.sender) == false, "User already exists");
        require(bytes(name).length > 0, "Name cannot be empty");

        userList[msg.sender].name = name;
        getallUsers.push(AlluserStruck(name, msg.sender));
    }

    //GET USERNAME
    function getUsername(address pubKey) external view returns(string memory){
        require(checkUserExists(pubKey), "User does not exist");
        return userList[pubKey].name;
    }

    //ADD FRIEND
    function addFriend(address friend_Key, string calldata name) external {
        require(checkUserExists(msg.sender), "Create an account first");
        require(checkUserExists(friend_Key), "Friend is not registered");
        require(msg.sender != friend_Key, "You cannot add yourself as a friend");
        require(checkAlreadyFriends(msg.sender, friend_Key) == false, "Already friends");

        _addFriend(msg.sender, friend_Key, name);
        _addFriend(friend_Key, msg.sender, userList[msg.sender].name);
    }

    //CHECK ALREADY FRIENDS
    function checkAlreadyFriends(address pubkey1, address pubkey2) internal view returns(bool){
        if(userList[pubkey1].friendList.length > userList[pubkey2].friendList.length){
            address temp = pubkey1;
            pubkey1 = pubkey2;
            pubkey2 = temp;
        }

        for(uint256 i=0; i<userList[pubkey1].friendList.length; i++){
            if(userList[pubkey1].friendList[i].pubKey == pubkey2)return true;
            }
            return false;
        }

    //INTERNAL ADD FRIEND
    function _addFriend(address me, address friend_Key, string memory name) internal {
        friend memory newFriend = friend(friend_Key, name);
        userList[me].friendList.push(newFriend);
    }

    //GET MY FRIENDS
    function getMyFriendlist() external view returns(friend[] memory){
        return userList[msg.sender].friendList;
    }
    
    //GET CHAT CODE
    function _getChatCode(address pubkey1, address pubkey2) internal pure returns(bytes32){
        if(pubkey1 < pubkey2){
            return keccak256(abi.encodePacked(pubkey1, pubkey2));
        } else {
            return keccak256(abi.encodePacked(pubkey2, pubkey1));
        }
    }

    //SEND MESSAGE
    function sendMessage(address friend_Key, string calldata _msg) external {
        require(checkUserExists(msg.sender), "Create an account first");
        require(checkUserExists(friend_Key), "Friend is not registered");
        require(checkAlreadyFriends(msg.sender, friend_Key), "You are not friends yet");

        bytes32 chatCode = _getChatCode(msg.sender, friend_Key);
        message memory newMsg = message(msg.sender, block.timestamp, _msg);
        allMessages[chatCode].push(newMsg);
    }

    //READ MESSAGES
    function readMessages(address friend_Key) external view returns(message[] memory){
        bytes32 chatCode = _getChatCode(msg.sender, friend_Key);
        return allMessages[chatCode];
    }

    //GET ALL USERS
    function getAllAppUsers() public view returns(AlluserStruck[] memory){
        return getallUsers;
    }


}