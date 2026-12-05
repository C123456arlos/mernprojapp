import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, Plus } from "lucide-react"
import { FormEvent, useState } from "react"
import EditMenu from "./EditMenu"
import { MenuFormSchema, menuSchema } from "@/schema/menuSchema"
import { useMenuStore } from "@/store/useMenuStore"
import { useRestaurantStore } from "@/store/useRestaurantStore"
const AddMenu = () => {
    const [input, setInput] = useState<MenuFormSchema>({
        name: '',
        description: '',
        price: 0,
        image: undefined,
    })
    const [open, setOpen] = useState<boolean>(false)
    const [editOpen, setEditOpen]= useState<boolean>(false)
    const [selectedMenu, setSelectedMenu] = useState<any>()
    const [error, setError] = useState<Partial<MenuFormSchema>>({})
    const { loading, createMenu } = useMenuStore() 
    const { restaurant } = useRestaurantStore()
    const changeEventHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value, type}= e.target
        setInput({...input, [name]:type==='number'?Number(value):value})
    }
    const submitHandler =async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const result = menuSchema.safeParse(input)
        if (!result.success) {
            const fieldErrors = result.error.formErrors.fieldErrors
            setError(fieldErrors as Partial<MenuFormSchema>)
            return
        }
        try {
            const formData = new FormData()
            formData.append('name', input.name)
            formData.append('description', input.description)
            formData.append('price', input.price.toString())
            if (input.image) {
                formData.append('image', input.image)
            }
            await createMenu(formData)
        } catch (error) {
            console.log(error)
        }
    }
  return (
      <div className="max-w-6xl mx-auto my-10">
          <div className="flex justify-between">
              <h1 className="font-bold md:font-extrabold text-lg md:text-2xl">available menu</h1>
          <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger>
                  <Button className="bg-orange hover:bg-hoverOrange">
                      <Plus className="mr-2"></Plus>add menu</Button>
              </DialogTrigger>
              <DialogContent>
                  <DialogHeader>
                      <DialogTitle>add a new menu</DialogTitle>
                      <DialogDescription>create a menu for your restaurant</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={submitHandler} className="space-y-4">
                      <div>
                          <Label>name</Label>
                              <Input type="text" placeholder="pizza salad lasagna" onChange={changeEventHandler} value={input.name} name="name" ></Input>
                              {error && <span className="text-xs font-medium text-red-600">{error.name}</span>}
                          </div>
                      <div>
                          <Label>description</Label>
                              <Input type="text" name="description" value={input.description} onChange={changeEventHandler} placeholder="prepared with lots of vegetables" ></Input>
                              {error && <span className="text-xs font-medium text-red-600">{error.description}</span>}
                      </div>
                      <div>
                          <Label>price</Label>
                              <Input type="number" placeholder="$8" name="price" value={input.price} onChange={changeEventHandler} ></Input>
                              {error && <span className="text-xs font-medium text-red-600">{error.price}</span>}
                      </div>
                      <div>
                          <Label>upload menu image</Label>
                              <Input type="file"
                                  onChange={(e)=>setInput({...input, image:e.target.files?.[0]||undefined})}
                                  placeholder="food.jpeg" name="image" ></Input>
                              {error && <span className="text-xs font-medium text-red-600">{error.image?.name
                                //   || 'image is required'
                              }</span>}
                      </div>
                      <DialogFooter className="mt-5">
                          {
                              loading ? 
                              <Button disabled className="bg-orange hover:bg-hoverOrange"><Loader2 className="mr-2 w-4 h-4 animate-spin"></Loader2>please wait</Button>
                              :
                              <Button className="bg-orange hover:bg-hoverOrange">submit</Button>
                                  
                          }
                      </DialogFooter>
                  </form>
              </DialogContent>
          </Dialog>
          </div>
          {
              restaurant?.menu?.map((menu:any, idx:number) => (
          <div key={idx} className="mt-6 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center md:space-x-4 md:p-4 p-2 shadow-md rounded-lg border">
                  <img src={menu.image} alt="" className="md:h-24 md:w-24 h-16 w-full object-cover rounded-lg"></img>
                  <div className="flex-1">
                              <h1 className="text-lg font-semibold text-gray-800">{menu.name}</h1>
                              <p className="text-sm text-gray-600 mt-1">{menu.description}</p>
                      <h2 className="text-md font-semibold mt-2">price: <span className="text-[#d19254]">8</span></h2>
                  </div>
                          <Button onClick={() => {
                              setSelectedMenu(menu)
                              setEditOpen(true)
                           } 
                          } className="bg-orange hover:bg-hoverOrange" size='sm' >edit</Button>
              </div>
          </div>
              ))
          }
          <EditMenu selectedMenu={selectedMenu} editOpen={editOpen} setEditOpen={setEditOpen}></EditMenu>
           </div>
  )
}

export default AddMenu