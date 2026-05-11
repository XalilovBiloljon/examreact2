import { Button } from "@/components/ui/button"

import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Userstore } from "@/reducer/reducer"
import { useFormik } from "formik"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"

export function Addmodal() {
    
    let {Adduser} = Userstore()

    let formik = useFormik({
        initialValues:{
            name:"",
            email:"",
            card:"",
            kodcard:"",
            compony:"",
            last:"",
            total:"",
            img:"",
        },
        onSubmit:(valus)=>
        {
         Adduser({id:Date.now(),...valus})
        }
        
    })


  return (
    <Dialog> 
        <DialogTrigger asChild>
          <button className='w-39.25 h-10.5 p-2 bg-[#FFFFFF] rounded-[8px] text-[17px] font-bold cursor-pointer border-2 border-[#E1E1E1] '>Add new</button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-250">
            <form onSubmit={formik.handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add profile</DialogTitle>
            <DialogDescription>
              Metavoned dar in jo add kuned
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-between mt-5">
            
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input valus={formik.values.name} onChange={formik.handleChange}  id="name-1" name="name" defaultValue="Pedro Duarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Email</Label>
              <Input  value={formik.values.email} onChange={formik.handleChange} id="username-1" name="email" defaultValue="@peduarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Card</Label>
              <Input value={formik.values.card} onChange={formik.handleChange} id="username-1" name="card" defaultValue="@peduarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">kodkard</Label>
              <Input value={formik.values.kodcard} onChange={formik.handleChange} id="username-1" name="kodkard" defaultValue="@peduarte" />
            </Field>
         

          </FieldGroup>
          <FieldGroup>
               <Field>
              <Label htmlFor="username-1">Company</Label>
              <Input value={formik.values.compony} onChange={formik.handleChange} id="username-1" name="compony" defaultValue="@peduarte" />
            </Field>
            <Field>
              <Label htmlFor="name-1">Last Transcation</Label>
              <Input value={formik.values.last} onChange={formik.handleChange} id="name-1" name="last" defaultValue="Pedro Duarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Total Used</Label>
              <Input id="username-1" name="total" defaultValue="@peduarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Image</Label>
              <Input value={formik.values.img} onChange={formik.handleChange} id="username-1" name="img" defaultValue="@peduarte" />
            </Field>
          </FieldGroup>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>          
          </DialogFooter>
          </form>
        </DialogContent>
      
    </Dialog>
  )
}
