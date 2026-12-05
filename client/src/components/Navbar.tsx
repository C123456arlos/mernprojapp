import { Link } from "react-router-dom"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "./ui/menubar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { Button } from "./ui/button"
import { HandPlatter, Loader2, Menu, Moon, PackageCheck, ShoppingCart, SquareMenu, Sun, User, UtensilsCrossed } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet"
import { Separator } from "./ui/separator"
import { useUserStore } from "@/store/useUserStore"
import { useCartStore } from "@/store/useCartStore"
import { useThemeStore } from "@/store/useThemeStore"
const Navbar = () => {
    const { user, logout, loading } = useUserStore()
    const { cart } = useCartStore()
    const {setTheme} = useThemeStore()
  return (
      <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between h-14">
              <Link to='/'>
                  <h1 className="font-bold md:font-extrabold text-2xl">person app</h1>
              </Link>
              <div className="hidden md:flex items-center gap-10">
                  <div className="hidden md:flex items-center gap-6">
                      <Link to='/'>home</Link>
                      <Link to='/profile'>profile</Link>
                      <Link to='/order/status'>order</Link>
                  
                  {
                      user?.admin && (
                          <Menubar>
                              <MenubarMenu>
                              <MenubarTrigger>dashboard</MenubarTrigger>
                              <MenubarContent>
                                      <Link to='/admin/restaurant'>
                                          <MenubarItem>restaurant</MenubarItem>
                                      </Link>
                                      <Link to='/admin/menu'>
                                      <MenubarItem>menu</MenubarItem></Link>
                                      <Link to='/admin/orders'>
                                      <MenubarItem>orders</MenubarItem></Link>
                              </MenubarContent>
                              </MenubarMenu>
                          </Menubar>
                      )
                        }
              </div>
              <div className="flex items-center gap-4">
                  <div>
                      <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                              <Button variant={'outline'} size='icon'>
                                  <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition"></Sun>
                                  <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0"></Moon>
                                  <span className="sr-only">toggle theme</span>
                              </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={()=>setTheme('light')}>
                              light
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={()=>setTheme('dark')}>
                              dark
                          </DropdownMenuItem>
                          </DropdownMenuContent>
                      </DropdownMenu>
                  </div>
                  <Link to='/cart' className="relative cursor-pointer">
                          <ShoppingCart></ShoppingCart>
                          {
                              cart.length > 0 &&(
                          <Button className="absolute -inset-y-3 left-2 text-xs rounded-full h-4 w-4 bg-red-500 hover:bg-red-400" size={'icon'}>{cart.length}</Button>                                  
                              )
                          }
                  </Link>
                  <div>
                      <Avatar>
                              <AvatarImage src={user?.profilePicture} alt='profilephot'
                              ></AvatarImage>
                          <AvatarFallback>app</AvatarFallback>
                      </Avatar>
                  </div>
                  <div>
                      {
                          loading ? 
                          <Button className="bg-orange hover:bg-hoverOrange"><Loader2 className="mr-2 h-4 w-4 animate-spin"></Loader2>please wait</Button>:
                          <Button onClick={logout} className="bg-orange hover:bg-hoverOrange">logout</Button>
                      }
                  </div>
              </div>
            </div>
                  <div className='md:hidden lg:hidden'>
 <MobileNavbar></MobileNavbar>           
              </div>
      </div>
      </div>
  )
}

export default Navbar

const MobileNavbar = () => {
    const { user, logout, loading } = useUserStore()
    const {setTheme}= useThemeStore()
    return (
        <Sheet>
            <SheetTrigger>
                <Button size='icon' className="rounded-full bg-gray-200 text-black hover:bg-gray-200" variant={'outline'}>
                    <Menu size={'18'}></Menu>
                </Button>
            </SheetTrigger>
            <SheetContent className="flex flex-col">
                <SheetHeader className="flex flex-row items-center justify-between mt-2">
                    <SheetTitle>app</SheetTitle>
                       <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                              <Button variant={'outline'} size='icon'>
                                  <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition"></Sun>
                                  <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0"></Moon>
                                  <span className="sr-only">toggle theme</span>
                              </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={()=>setTheme('light')}>
                              light
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={()=>setTheme('dark')}>
                              dark
                          </DropdownMenuItem>
                          </DropdownMenuContent>
                      </DropdownMenu>
                </SheetHeader>
                <Separator className="my-2"></Separator>
                <SheetDescription className="flex-1">
                    <Link to='/profile' className="flex items-center gap-4 hover:bg-gray-200 px-3 py-2 rounded-lg cursor-pointer hover:text-gray-900 font-medium">
                        <User></User>
                        <span>profile</span>
                    </Link>
                    <Link to='/order/status' className="flex items-center gap-4 hover:bg-gray-200 px-3 py-2 rounded-lg cursor-pointer hover:text-gray-900 font-medium">
                        <HandPlatter></HandPlatter>
                        <span>order</span>
                    </Link>
                    <Link to='/cart' className="flex items-center gap-4 hover:bg-gray-200 px-3 py-2 rounded-lg cursor-pointer hover:text-gray-900 font-medium">
                        <ShoppingCart></ShoppingCart>
                        <span>cart (0)</span>
                    </Link>
                    {
                        user?.admin && (
                            <>
                            <Link to='/admin/menu' className="flex items-center gap-4 hover:bg-gray-200 px-3 py-2 rounded-lg cursor-pointer hover:text-gray-900 font-medium">
                        <SquareMenu></SquareMenu>
                        <span>menu</span>
                    </Link>
                    <Link to='/admin/restaurant' className="flex items-center gap-4 hover:bg-gray-200 px-3 py-2 rounded-lg cursor-pointer hover:text-gray-900 font-medium">
                        <UtensilsCrossed></UtensilsCrossed>
                        <span>restaurant</span>
                    </Link>
                    <Link to='/admin/orders' className="flex items-center gap-4 hover:bg-gray-200 px-3 py-2 rounded-lg cursor-pointer hover:text-gray-900 font-medium">
                    <PackageCheck></PackageCheck>
                        <span>restaurant orders</span>
                    </Link>
                            </>
                        )
                    }
                </SheetDescription>
                <SheetFooter className="flex flex-col gap-2">
                   <>
                            <div className="flex flex-row items-center gap-2">
                            <Avatar>
                                <AvatarImage src={user?.profilePicture}></AvatarImage>
                                <AvatarFallback>app</AvatarFallback>
                                </Avatar>
                                <h1 className="font-bold">app person</h1>
                        </div></>
                    <SheetClose asChild>
                        {       loading ?
                                <Button disabled={true} type="submit" className="w-full bg-orange hover:bg-hoverOrange">
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin"></Loader2>please wait
                            </Button>:
                        <Button onClick={logout} type="submit" className="w-full bg-orange hover:bg-hoverOrange">logout</Button>
                    }</SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}