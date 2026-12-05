import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, LockKeyhole } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"

const ResetPassword = () => {
  const [newPassword, setNewPassword]= useState<string>('')
  const loading= false
  return (
      <div className="flex items-center justify-center min-h-screen w-full">
      <form className="flex flex-col gap-5 md:border md:p-8 w-full max-w-md rounded-lg">
        <div className="text-center">
          <h1 className="font-extrabold text-2xl mb-2">reset password</h1>
          <p className="text-sm text-gray-600">enter your new password to reset your old password</p>
        </div>
        <div className="relative w-full">
          <Input type="password" onChange={(e) => setNewPassword(e.target.value)} value={newPassword}
            placeholder="***" className="pl-10"></Input>
          <LockKeyhole className="absolute inset-y-2 left-2 text-gray-600 pointer-events-none"></LockKeyhole>
        </div>
        {
          loading ? <Button className="bg-orange hover:bg-hoverOrange" disabled><Loader2 className="mr-2 h-4 w-4 animate-spin"></Loader2>please wait</Button> :
            <Button className="bg-orange hover:bg-hoverOrange">reset</Button>
        }
        <span className="text-center">back to {' '}
          <Link to='/login' className="text-blue-500">login</Link>
        </span>
          </form>
    </div>
  )
}

export default ResetPassword