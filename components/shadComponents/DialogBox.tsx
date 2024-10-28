'use client'
import React from 'react'

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog"
import { FaCirclePlus } from 'react-icons/fa6'
import { DialogClose } from '@radix-ui/react-dialog'

const DialogBox = ({element,text}:{element?:React.ReactNode,text:string}) => {
  return (
    <Dialog>
        <DialogTrigger className='bg-tone6 cursor-pointer hover:scale-105 transition duration-200 text-white text-sm flex gap-2 items-center p-2 rounded-md'><FaCirclePlus size={20} /> <span>{text}</span> </DialogTrigger>
        <DialogContent className='bg-transparent text-white mx-auto  w-full border-none text-xl'>
            <DialogClose className='text-xl'/>
            <DialogHeader className='text-white'>
                <DialogDescription>
                    {element}
                </DialogDescription>
            </DialogHeader>
        </DialogContent>
    </Dialog>
  )
}

export default DialogBox