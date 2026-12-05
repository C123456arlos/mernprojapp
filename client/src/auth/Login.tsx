import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {Link, useNavigate} from 'react-router-dom'
import { Separator } from "@/components/ui/separator"
import { Loader2, LockKeyhole, Mail } from "lucide-react"
import { ChangeEvent, FormEvent, useState } from "react"
import { LoginInputState, userLoginSchema } from "@/schema/userSchema"
import { useUserStore } from "@/store/useUserStore"
const Login = () => {
    // const loading= false
//     interface LoginInputState{
//         email: string
//         password:string
//     }
//     interface LoginInputWithAge extends LoginInputState{
// age:string
//     }
    // type LoginInputState = {
    //     email: string
    //     password: string
    // }
    const [input, setInput] = useState<LoginInputState>({ email: '', password: '' })
    const [errors, setErrors] = useState<Partial<LoginInputState>>({})
    const { loading, login } = useUserStore()
    const navigate= useNavigate()
    const changeEventHandler = (e:ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setInput({...input, [name]:value})
    }
    const loginSubmitHandler = async(e:FormEvent) => {
        e.preventDefault()
        const result = userLoginSchema.safeParse(input)
               if (!result.success) {
                    const fieldErrors = result.error.formErrors.fieldErrors
                    setErrors(fieldErrors as Partial<LoginInputState>)
                    return 
                }
                try {
            await login(input)
            navigate('/')
        } catch (error) {
            console.log(error)
        }
    }
  return (
      <div className="flex items-center justify-center min-h-screen">
          <form onSubmit={loginSubmitHandler} className="md:p-8 w-full  max-w-md md:border border-gray-200 rounded-lg mx-4">
              <div className="mb-4">
                  <h1 className="font-bold text-2xl items-center justify-center flex">app</h1>
              </div>
              <div className="mb-4">
              <div className="relative">
                  <Input type="email" name="email" value={input.email} onChange={changeEventHandler} placeholder="test@test" className="pl-10 focus-visible:ring-1"></Input>
                      <Mail className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none"></Mail>
                      {errors && <span className="text-xs text-red-500">{errors.email}</span>}
              </div>
              </div>
              <div className="mb-4">
              <div className="relative">
                  <Input type="password" name="password" value={input.password} onChange={changeEventHandler} placeholder='***' className="pl-10 focus-visible:ring-1"></Input>
                      <LockKeyhole className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none"></LockKeyhole>
                      {
                          errors && <span className="text-xs text-red-500">{errors.password}</span>
                      }
              </div>
              </div>
              <div className="mb-10">
                  {
                      <Button type={"submit"} disabled={loading && true} className="w-full bg-orange hover:bg-hoverOrange">{loading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin"></Loader2>please wait </>): ('login')}</Button>
                      
                  }
                  <div className="mt-4 ">
                  <Link to='/forgot-password' className="hover:text-blue-500 hover:underline">forgot password</Link>
                  </div>
                  {/* {
                      loading ? <Button className="w-full bg-orange hover:bg-hoverOrange"><Loader2 className="mr-2 h-4 w-4 animate-spin"></Loader2>please wait</Button> :
                      <Button className="w-full bg-orange hover:bg-hoverOrange">login</Button>
                    } */}
              </div>
              <Separator></Separator>
              <p className="flex items-center justify-center mt-2">{'don\'t'} have an account{' '} 
                  <Link className="px-1 text-blue-500" to='/signup'>sign up</Link>
          </p>
          </form>
    </div>
  )
}
export default Login
