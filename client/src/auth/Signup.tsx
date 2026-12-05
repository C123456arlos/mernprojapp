import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {Link, useNavigate} from 'react-router-dom'
import { Separator } from "@/components/ui/separator"
import { Loader2, LockKeyhole, Mail, PhoneOutgoing, User } from "lucide-react"
import { ChangeEvent, FormEvent, useState } from "react"
import { SignupInputState, userSignupSchema } from "@/schema/userSchema"
import { useUserStore } from "@/store/useUserStore"
const Signup = () => {
//     interface LoginInputState{
//         email: string
//         password:string
//     }
//     interface LoginInputWithAge extends LoginInputState{
// age:string
//     }
    // type SignupInputState = {
    //     fullname:string
    //     email: string
    //     password: string
    //     contact: string

    // }
    const [input, setInput] = useState<SignupInputState>({ fullname: '', email: '', password: '', contact: '' })
    const [errors, setErrors] = useState<Partial<SignupInputState>>({})
    const { signup, loading } = useUserStore()
    const navigate= useNavigate()
    const changeEventHandler = (e:ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setInput({...input, [name]:value})
    }
    const loginSubmitHandler =async (e:FormEvent) => {
        e.preventDefault()
                const result = userSignupSchema.safeParse(input)
        if (!result.success) {
            const fieldErrors = result.error.formErrors.fieldErrors
            setErrors(fieldErrors as Partial<SignupInputState>)
            return 
        }
        try {
            await signup(input)
            navigate('/verify-email')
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
                      <Input type="text" placeholder="person name" name='fullname' value={input.fullname}
                          onChange={changeEventHandler} className="pl-10 focus-visible:ring-1"></Input>
                      <User className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none"></User>
                      {
                          errors && <span className="text-xs text-red-500">{errors.fullname}</span>
                      }
                  </div>
              </div>
              <div className="mb-4">
              <div className="relative">
                  <Input type="email" name="email" value={input.email} onChange={changeEventHandler} placeholder="test@test" className="pl-10 focus-visible:ring-1"></Input>
                      <Mail className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none"></Mail>
                      {
                          errors && <span className="text-xs text-red-500">{errors.email}</span>
                      }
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
                      <div className="mb-4">
                  <div className="relative">
                      <Input type='text' placeholder="(123)456-7890" name="contact" value={input.contact} onChange={changeEventHandler} className="pl-10 focus-visible:ring-1"></Input>
                      <PhoneOutgoing className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none"></PhoneOutgoing>
                      {
                          errors && <span className="text-xs text-red-500">{errors.contact}</span>
                      }
                  </div>
              </div>
              <div className="mb-10">
                  {
                      <Button type={"submit"} disabled={loading && true} className="w-full bg-orange hover:bg-hoverOrange">{loading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin"></Loader2>please wait </>): ('signup')}</Button>
                      
                    }
                  {/* {
                      loading ? <Button className="w-full bg-orange hover:bg-hoverOrange"><Loader2 className="mr-2 h-4 w-4 animate-spin"></Loader2>please wait</Button> :
                      <Button className="w-full bg-orange hover:bg-hoverOrange">login</Button>
                    } */}
              </div>
              <Separator></Separator>
              <p className="flex items-center justify-center mt-2">already have an account{' '} 
                  <Link className="px-1 text-blue-500" to='/login'>login</Link>
          </p>
          </form>
    </div>
  )
}
export default Signup
