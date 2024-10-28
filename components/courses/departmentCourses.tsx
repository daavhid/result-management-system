'use client'
import React, { useEffect, useState } from 'react'
import { departmentCourseSchema } from '../../schemas'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { cn } from '@/lib/utils'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import Link from 'next/link'
import axios from 'axios'
import { toast } from 'react-toastify'

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    
  } from "@/components/ui/select"
  import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
  } from "@/components/ui/command"
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@/components/ui/popover"
import { Check, ChevronsUpDown } from 'lucide-react'
import { departmentProp } from '@/lib/props'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import DropDown from '../shadComponents/DropDown'
import { levels } from '@/constants'
import { getCourses, getDepartmentStaffs, getSemester, getStaff } from '@/actions/general'
import { getCourse } from '@/actions/student'

interface Ilabel{
    value:string
}

interface Istaff{
    id:number
    name:string
}
  

const DepartmentCourses = ({staffId}:{staffId:number}) => {
  
     const [department,setDepartment] = useState('csc')
     const [departments,setDepartments] = useState<departmentProp[]>([])
     const [semesters,setSemester] = useState<any[]>([])
     const [courses,setCourses] = useState<any[]>([])
     const [staffs,setStaffs] = useState<any[]>([])
    useEffect(()=>{
        const fetch = async()=>{
            // if(user){
            //     const data = await getStaff(user?.email)
            //     setDepartment(data?.departments?.departmentCode!!)
            // }
            const semesters = await getSemester()
            if(semesters){
                setSemester(semesters)
            }
            
            // const semester = await axios.get(`/api/semester?search=${new Date()}`)
            const coursesdata = await getCourses(department)
            setCourses(prev=>coursesdata?.map((course:any)=>({value:course?.courseCode})))
            // const coursesdata = await axios.get(`/api/courses?search=${department}`)
            const staffData = await getDepartmentStaffs(department)
            // const staffData = await axios.get(`/api/departments?search=${department}`)
            // const departmentsdata = await axios.get('/api/departments')
    
            // setDepartments(departmentsdata?.data?.departments)
            // setSemester(prev=>[{value:semester.data?.semester?.semesterCode}])
            // setStaffs(prev=>staffData?.map((staff:any)=>({name:`${staff?.title} ${staff?.firstName.charAt(0)} ${staff?.lastName}`,id:staff?.id})))
            
        }
        fetch()
        
    },[staffId])
    
    const form = useForm<z.infer<typeof departmentCourseSchema>>({
        defaultValues: {
           departmentCode:'csc'

        },
        resolver:zodResolver(departmentCourseSchema)
    })
    
    const onSubmit =async (values:z.infer<typeof departmentCourseSchema>)=>{
        const departmentCourse = {
            
            departmentCode:values.departmentCode.toLowerCase(),
            courseCode:values.courseCode.toLowerCase(),
            semesterCode:values.semesterCode.toLowerCase(),
            staffId,
            credit:Number(values.credit)
            

        }
        console.log(departmentCourse,'this is department Course')
       try {
            const result = await axios.post('/api/departmentCourses',departmentCourse)
            console.log(result)
            if(result.status === 201){
                
                toast.success(`${result.data?.message}`)
            }
        
       } catch (error:any) {
        console.log(error)
        toast.error(`${error?.response?.data?.error}`)
        
       }finally{
        form.reset()
       }
    }

  return (
    <div className=' border bg-white rounded-xl '>
         {/* <p className='px-8 py-4 border-b text-xl text-gray-600 font-semibold'>Assign Course To Staff </p> */}
        <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} 
    
                className=' p-8 flex flex-col gap-2 rounded-lg' >
                    <FormField
                    control={form.control}
                    name='courseCode'
                    defaultValue=''
                    render={({field})=>(
                        <FormItem>
                            <FormLabel>Course</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}   defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className='ring-1 ring-tone6'>
                                        <SelectValue onClick={(e)=>{console.log(e)}} placeholder="select course" />
                                    </SelectTrigger>
                                </FormControl>
                                <DropDown  properties={courses}  />
                            </Select>
                            <FormMessage/>
                        </FormItem>
                    )}/>
                    
                    
                    <FormField
                    control={form.control}
                    name='credit'
                    defaultValue=''
                    render={({field})=>(
                        <FormItem>
                            <FormLabel>credit</FormLabel>
                            <FormControl >
                                <Input  className='w-full border-none ring-1 ring-tone6 outline-none focus-visible:ring-offset-3 focus-visible:ring-1 ' placeholder='Enter credit' type='number'  {...field}  />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}/>
                    
                    <FormField
                    control={form.control}
                    name='semesterCode'
                    defaultValue=''
                    render={({field})=>(
                        <FormItem>
                            <FormLabel>Semester</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}  defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className='ring-1 ring-tone6'>
                                        <SelectValue onClick={(e)=>{console.log(e)}} placeholder="select semester" />
                                    </SelectTrigger>
                                </FormControl>
                                <DropDown properties={semesters}  />
                            </Select>
                            <FormMessage/>
                        </FormItem>
                    )}/>
                    <Button type='submit' variant={'auth'} className=' w-fit rounded-md mt-6 py-5  bg-tone6 z-40 text-white text-xl' >Add</Button>
                </form>
           </Form>
    </div>
  )
}

export default DepartmentCourses