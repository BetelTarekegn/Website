import { useState } from "react";

const initialFriends=[{
    id:118836,
    name:"Clark",
    image:"https://i.pravatar.cc/48?u=118836",
    balance:-7

},
{
    id:933372,
    name:"Sarah",
    image:"https://i.pravatar.cc/48?u=933372",
    balance:20
},
{
    id:499476,
    name:"Anthony",
    image:"https://i.pravatar.cc/48?u=499476",
    balance:0
}
]
function ContainedAllFunction(){
    const [friends,setFriends]=useState(initialFriends);
   
   const [SelectFriend,setSelectFriend]=useState(null);

   const [showNewFriend,setShowNewFriend]=useState(false);
    
   function handledChanged(){
       setShowNewFriend(True)
   }
  


    function handledNewFriend(friend){
        setFriends((friends)=>[...friends,friend]);
        setShowNewFriend(false);
       
    }
    function handledSelection(friend){
        setSelectFriend(cur=>cur.id==friend.id?null:friend);
        setShowNewFriend(false);
    }
 function handleSplitBill(value){
setFriends((friends)=>friends.map(friends.id===selctedFriend.id?
    {...friends,balance:friends.balance+value}:friends));
    setSelectFriend(null);
 }
    return<div>
        <FriendList friends={friends} 
        onSelection={handledSelection} 
        selctedfriend={SelectFriend} 
        handledNewFriend={handledNewFriend} 
        handledChanged={handledChanged}></FriendList>
        {SelectFriend && <SplitBill selctedfriend={setSelectFriend} onSplitBill={handleSplitBill}></SplitBill>}
    </div>
}
export default ContainedAllFunction;
//This button component is a reusabel component
function Button({Children}){
    <button className="button" onClick={onclick}>{Children}</button>
    }
function FriendList({friends,handledNewFriend,onSelection,selctedfriend,handledChanged}){
    
   
    
    return(  <div>
        <div>
        <ul>
            {friends.map(friend=><Friend friend={friend} key={friend.id} onselection={onSelection}selctedFriend={selctedfriend}/>)}
        </ul>
        {showNewFriend && <AddNewFriend onHandled={handledNewFriend}></AddNewFriend>}
        
        <Button onClick={handledChanged}>{showNewFriend ?"Close":"Add Friend"}</Button>
        </div>
      
    </div>)
  
}

function Friend({friend,onselection,selctedFriend}){
    const isSelected=selctedFriend.id==friend.id;
    return<div>
        <img src={friend.image}alt={friend.name}></img>
        <h2>{friend.name}</h2>
        {friend.balance} < 0 && <p className="red">You Own {friend.name}(Math.abs{friend.balance})</p>
        {friend.balance}> 0 && <p className="green"> {friend.name} own you(Math.abs{friend.balance})</p>
        {friend.balance}== 0 && <p>You and {friend.name} are even</p>
        <Button onClick={()=>onselection(friend)} >{isSelected?"Close":"Select"}</Button>
    </div>
}

function AddNewFriend({onHandled}){
    const [name,setName]=useState("");
    const[image,setImage]=useState("https://i.pravater.cc/48");
    const id=crypto.randomUUID();

    function handeledOnSubmit(e){
        if(!name||!image) return ;
        e.preventDefault();
        const newFriend={
            name,
            image:`${image}?${id}`,
            id,
            balance:0
        }
        onHandled(newFriend);
        setName("");
        setImage("https://i.pravater.cc/48")
    }
    return <div>
        <form onSubmit={handeledOnSubmit}>
        <label>Friend Name</label>
        <input type="text" value={name} onChange={e=>setName(e.target.value)}></input>
        <label>Image URL</label>
        <input type="text" value={image} onChange={e=>setImage(e.target.value)}></input>
        <Button>Add</Button> 
        </form>
       
    </div>
}
function SplitBill({selctedfriend,onSplitBill}){
    const [bill,setBill]=useState("");
    const [paidByUser,setPaidByUser]=useState("");
    const paidByFriend=bill?bill-paidByUser:"";
    const [whoIsPaid,setWhoIsPaid]=useState("user");

    function handleSubmit(e){
        e.preventDefault();
        if(!bill||!paidByUser) return;
        onSplitBill(whoIsPaid=="user"?paidByFriend:-paidByUser);

    }
    return <form className="split_bill" onSubmit={handleSubmit}>
        <h2>Split a Bill with {selctedfriend.name}</h2>
        <label>Bill value</label>
        <input type="text" value={bill} onChange={e=>setBill(Number(e.target.value))}></input>
        <label>Your expense</label>
        <input type="text"value={paidByUser} 
        onChange={e=>setPaidByUser(Number(e.target.value))>{bill}?paidByUser:(Number(e.target.value))}></input>
        <label> Your expense</label>
        <input type="text" value={paidByFriend}></input>
        <label>Who is paying the bill</label>
        <select value={whoIsPaid} onChange={e=>setWhoIsPaid((e.target.value))}>
            <option value="user">You</option>
            <option value="friend">{selctedfriend.name}</option>
        </select>
        <Button>split bill</Button>
    </form>
}