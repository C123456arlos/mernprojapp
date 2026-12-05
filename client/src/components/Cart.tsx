import { Minus, Plus } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Button } from "./ui/button"
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "./ui/table"
import { useState } from "react"
import CheckoutConfirmationPage from "./CheckoutConfirmationPage"
import { useCartStore } from "@/store/useCartStore"
import { CartItem } from "@/types/cartType" 

const Cart = () => {
    const [open, setOpen] = useState<boolean>(false)
    const { cart, decrementQuantity, incrementQuantity } = useCartStore()
    let totalAmount = cart.reduce((acc, ele) => {
        return acc +ele.price*ele.quantity
    }, 0)
  return (
      <div className="flex flex-col max-w-7xl mx-auto my-10">
          <div className="flex justify-end">
              <Button  variant={'link'}>clear all</Button>
          </div>
          <Table>
              <TableHeader>
                  <TableRow>
                      <TableHead>items</TableHead>
                      <TableHead>title</TableHead>
                      <TableHead>price</TableHead>
                      <TableHead>quantity</TableHead>
                      <TableHead>total</TableHead>
                      <TableHead className="text-right">remove</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {
                      cart.map((item:CartItem) => (
                  <TableRow>
                      <TableCell>
                          <Avatar>
                              <AvatarImage src={item.image} ></AvatarImage>
                              <AvatarFallback>app</AvatarFallback>
                          </Avatar>
                      </TableCell>
                              <TableCell>{item.name}</TableCell>
                              <TableCell>${item.price}</TableCell>
                      <TableCell>
                          <div className="w-fit flex items-center rounded-full border border-gray-100 dark:border-gray-800 shadow-md">
                              <Button onClick={()=>decrementQuantity(item._id)} className="rounded-full bg-gray-200" size='icon' variant={'outline'}><Minus></Minus></Button>
                                      <Button variant={'outline'} size='icon' className="rounded-full bg-orange hover:bg-hoverOrange">{item.quantity}</Button>
                              <Button onClick={()=>incrementQuantity(item._id)}  variant={'outline'} size='icon' className="font-bold border-none"><Plus></Plus></Button>
                          </div>
                      </TableCell>
                              <TableCell>${item.price*item.quantity}</TableCell>
                      <TableCell className="text-right"><Button className="bg-orange hover:bg-hoverOrange" size='sm'>remove</Button></TableCell>
                  </TableRow>        
                      ))
                  }
                  
              </TableBody>
              <TableFooter>
                  <TableRow className="text-2xl font-bold">
                      <TableCell colSpan={5} >total</TableCell>
                      <TableCell className="text-right">${totalAmount}</TableCell>
                  </TableRow>
              </TableFooter>
          </Table>
          <div className="flex justify-end my-5">
              <Button onClick={()=>setOpen(true)} className="bg-orange hover:bg-hoverOrange">proceed to checkout</Button>
          </div>
          <CheckoutConfirmationPage open={open} setOpen={setOpen}></CheckoutConfirmationPage>
    </div>
  )
}

export default Cart