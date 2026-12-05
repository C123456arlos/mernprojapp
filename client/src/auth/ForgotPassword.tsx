import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, Mail } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"

const ForgotPassword = () => {
  const [email, setEmail] = useState<string>('')
  const loading= false
  return (
      <div className="flex items-center justify-center min-h-screen w-full">
      <form className="flex flex-col gap-5 md:border md:p-8 w-full max-w-md rounded-lg">
        <div className="text-center">
          <h1 className="font-extrabold text-2xl mb-2">forgot password</h1>
          <p className="text-sm text-gray-600">enter your email address to reset your password</p>
        </div>
        <div className="relative w-full">
          <Input type="text" onChange={(e) => setEmail(e.target.value)} value={email}
            placeholder="test@test.com" className="pl-10"></Input>
          <Mail className="absolute inset-y-2 left-2 text-gray-600 pointer-events-none"></Mail>
        </div>
        {
          loading ? <Button className="bg-orange hover:bg-hoverOrange" disabled><Loader2 className="mr-2 h-4 w-4 animate-spin"></Loader2>please wait</Button> :
            <Button className="bg-orange hover:bg-hoverOrange">send reset link</Button>
        }
        <span className="text-center">back to {' '}
          <Link to='/login' className="text-blue-500">login</Link>
        </span>
          </form>
    </div>
  )
}

export default ForgotPassword