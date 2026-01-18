"use client";

import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Id } from "@/convex/_generated/dataModel";


interface Note {
  _id: Id<"notes">;
  text: string;
}
export default function Home() {
  const { isAuthenticated, isLoading } = useConvexAuth();

  const notes = useQuery(api.myFunctions.getNotes);
  const addNote = useMutation(api.myFunctions.addNotes);
  const deleteNode = useMutation(api.myFunctions.deleteNotes);


  const [text, setText ] = useState("");

  if (isLoading){
    return <p>Loading..</p>
  }

  if (!isAuthenticated){
    return <p>please login first</p>
  }

  function SignOutButton() {
    const { isAuthenticated } = useConvexAuth();
    const { signOut } = useAuthActions();
    const router = useRouter();
    return (
      <>
        {isAuthenticated && (
          <button
            className="bg-slate-600 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
            onClick={() =>
              void signOut().then(() => {
                router.push("/signin");
              })
            }
          >
            Sign out
          </button>
        )}
      </>
    );
  }


  return (
    <>
      <div className="bg-red-600 max-w-md mx-auto mt-10">
        <h1 className="text-2xl">My notes</h1>
        <div className="flex gap-2">
          <input className="border p-2 w-full" value={text} onChange={(e)=> setText(e.target.value)}/>
          <button onClick={()=>{
            addNote({text});
            setText("");
          }}>
            Add
          </button>
        </div>
        <ul>
          {notes?.map((note:Note)=>(
            <li key={note._id} className="flex justify-between border p-2">

            {note.text}
            <button onClick={()=> deleteNode({id: note._id})}>delete</button>
            </li>
          ))}
        </ul>
        <button onClick={SignOutButton}>signout</button>
      </div>
    </>
  );
}



