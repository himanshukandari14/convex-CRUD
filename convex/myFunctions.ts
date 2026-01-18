
import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import {v} from 'convex/values';

// Read only logged in user's notes
export const getNotes = query({
    args:{},
    handler: async(ctx) => {
        const userId = await getAuthUserId(ctx);
        if(!userId) throw new Error("Not authenticated");

        return await ctx.db
        .query("notes")
        .filter((q)=>q.eq(q.field("userId"), userId))
        .order("desc")
        .collect()
    },
})

//add notes

export const addNotes = mutation({args:{text:v.string()},
    handler: async(ctx,args) => {
        const userId = await getAuthUserId(ctx);
        if(!userId) throw new Error("Not auth")

        await ctx.db.insert("notes", {
            text: args.text,
            userId,
            createdAt:Date.now(),
        })
    }
})

//DELETE

export const deleteNotes = mutation({
    args:{id: v.id("notes")},
    handler: async(ctx,args)=>{
        const userId = await getAuthUserId(ctx);
        if (!userId) throw new Error("not autenticated");

        const note = await ctx.db.get(args.id);
        if (!note || note.userId !== userId) {
            throw new Error("Unauthorized");
        }
        await ctx.db.delete(args.id);
    }
})