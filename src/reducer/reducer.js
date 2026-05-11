import { create } from "zustand";


export let Userstore = create((set)=>({
    user:[{
        id:1,
        name:"Figma",
        img:"../assets/s.jpg",
        email:"https://www.figma.com/",
        card:"Visa",
        kodkard:"***** 2468",
        company:"Itai Bracha",
        last:"Jan 2,2022",
        status:true,
        total:"783.22"
    }],
    serch:"",

    setsearch:(harf)=>set(()=>({setsearch:harf})),    
    deletet:(id)=> set((state)=>({ user:state.user.filter((userid)=> userid.id !== id)})),
    Adduser:(user)=> set((state)=>({user:[...state.user,user]}))

}))