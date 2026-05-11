import { Userstore } from '@/reducer/reducer'
import React from 'react'
import { EllipsisVertical, PencilIcon, ShareIcon, TrashIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Addmodal } from '../Addmodal'


export default function Home() {
    let { user,deletet,setsearch } = Userstore()
  return (
 <>

<h1 className='text-[28px] font-bold text-[#111111]'>Transactions</h1>
<div className='flex items-center  mt-10 justify-between'>
    <div className='flex items-center gap-5'>
    <input className='w-47.5 p-3 h-10.5 rounded-[8px] border-2 border-[#E1E1E1] bg-[#FFFFFF] ' type="text" placeholder='Search for.... ' />
    <select className='w-39.25 h-10.5 p-2 bg-[#FFFFFF] border-2 border-[#E1E1E1] rounded-[8px] '>
        <option value="">All</option>
        <option value="true">Active</option>
        <option value="false">Inactive</option>
    </select>
    </div>

    <Addmodal/>
</div>


<table className='w-full bg-[#FFFFFF] mt-20 rounded-tl-[30px] rounded-tr-[30px] '>
    <thead className='h-22.5 '>
        <tr className='flex items-center justify-between px-12 py-5 mt-8'>
<td className='text-[18px] font-medium text-[#6B6F7B]'>Name</td>
<td className='text-[18px] font-medium text-[#6B6F7B]'>Card</td>
<td className='text-[18px] font-medium text-[#6B6F7B]'>Compony</td>
<td className='text-[18px] font-medium text-[#6B6F7B]'>Last Transcation</td>
<td className='text-[18px] font-medium text-[#6B6F7B]'>Status</td>
<td className='text-[18px] font-medium text-[#6B6F7B]'>Total Used</td>
<td ></td>
        </tr>
    </thead>
    <tbody>
        {user.map((user)=>(
            <tr className='flex items-center justify-between px-12 py-5' key={user.id}>
                <td>
                    <div className='flex items-center gap-5'>
                      <img className='w-12.5 h-12.5 rounded-[50%]' src={user.img} alt="error" />
                      <div>
                        <h1 className='text-[16px] font-semibold text-[#313A4E] '>{user.name}</h1>
                        <h1 className='text-[14px] font-semibold text-[#6B6F7B] '>{user.email}</h1>
                      </div>
                    </div>
                </td>
                <td>
                    <div>
                        <h1 className='text-[16px] font-semibold text-[#313A4E] '>{user.card}</h1>
                        <h1 className='text-[14px] font-semibold text-[#6B6F7B] ' >{user.kodkard}</h1>
                    </div>
                </td>
                <td className='text-[16px] font-semibold text-[#313A4E]'>{user.company}</td>
                <td className='text-[16px] font-semibold text-[#313A4E]'>{user.last}</td>
                <td>{user.status ? "Done" :"Pending"}</td>
                <td className='text-[16px] font-semibold text-[#313A4E]'>{user.total}</td>
                <td>
                     <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className={"cursor-pointer"} variant="outline"><EllipsisVertical/></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <PencilIcon />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem>
            <ShareIcon />
            Share
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={()=>deletet(user.id)} variant="destructive">
            <TrashIcon  />
            Delete
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
                </td>
            </tr>
        ))}
    </tbody>
</table>

 </>
  )
}
