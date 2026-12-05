// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { restaurantFormSchema, RestaurantFormSchema } from "@/schema/restaurantSchema"
// import { useRestaurantStore } from "@/store/useRestaurantStore"
// import { Loader2 } from "lucide-react"
// import { FormEvent, useEffect, useState } from "react"

// const Restaurant = () => {
//     const [input, setInput] = useState<RestaurantFormSchema>({
//         restaurantName:'', city:'', country:'',deliveryTime:0, cuisines:[], imageFile:undefined
//     })
//     const [errors, setErrors] = useState<Partial<RestaurantFormSchema>>({})
//     const {loading,restaurant,updateRestaurant,createRestaurant, getRestaurant}= useRestaurantStore()
//     const changeEventHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const { name, value, type } = e.target
//         setInput({...input, [name]: type ==='number'?Number(value): value})
//     }
//     const submitHandler =async (e: FormEvent<HTMLFormElement>) => {
//         e.preventDefault()
//         console.log(input)
//         const result = restaurantFormSchema.safeParse(input)
//         if (!result.success) {
//             const fieldErrors = result.error.formErrors.fieldErrors
//             setErrors(fieldErrors as Partial<RestaurantFormSchema>)
//             return
//         }

//         // await createRestaurant(input)
        
//     try {
//         const formData = new FormData()
//         formData.append('restaurantName', input.restaurantName)
//         formData.append('city', input.city)
//         formData.append('country', input.country)
//         formData.append('deliveryTime', input.deliveryTime.toString())
//         formData.append('cuisines', JSON.stringify(input.cuisines))
//         if (input.imageFile) {
//             formData.append('imageFile', input.imageFile)
//         }
//         if (restaurant) {
//             await updateRestaurant(formData)
//         } else {
//             await createRestaurant(formData)
//         }
//     } catch (error) {
//          console.log(error)
//     }
//     }
//     useEffect(() => {
//         const fetchRestaurant = async () => {
//             await getRestaurant()
//             setInput({
//                 restaurantName: restaurant.restaurantName|| '',
//                 city: restaurant.city ||'',
//                 country: restaurant.country || '',
//                 deliveryTime: restaurant.deliveryTime|| 0,
//                 cuisines: restaurant.cuisines ? restaurant.cuisines.map((cuisine:string)=>cuisine) : [],
//                 imageFile:undefined
//         })
//         }
//         fetchRestaurant()
// },[])
//   return (
//       <div className="max-w-6xl mx-auto my-10">
//           <div>
//               <div>
//                   <h1 className="font-extrabold text-2xl mb-5">add restaurant</h1>
//                   <form onSubmit={submitHandler}>
//                       <div className="md:grid grid-cols-2 gap-6 space-y-2 md:space-y-0">
//                           <div>
//                               <Label>restaurant name</Label>
//                               <Input type="text" name='restaurantName' value={input.restaurantName} onChange={changeEventHandler} placeholder="restaurant name place"></Input>
//                               {
//                                   errors && <span className="text-xs text-red-600 font-medium">{errors.restaurantName}</span>
//                               }
//                           </div>
//                           <div>
//                               <Label>city</Label>
//                               <Input type="text" value={input.city} onChange={changeEventHandler} name='city' placeholder="city one"></Input>
//                               {
//                                   errors && <span className="text-xs text-red-600 font-medium">{errors.city}</span>
//                               }
//                           </div>
//                           <div>
//                               <Label>country</Label>
//                               <Input type="text" name='country' placeholder="country one" value={input.country}
//                                   onChange={changeEventHandler}></Input>
//                               {
//                                   errors && <span className="text-xs text-red-600 font-medium">{errors.country}</span>
//                               }
//                           </div>
//                           <div>
//                               <Label>delivery time</Label>
//                               <Input type="number" name='deliveryTime' value={input.deliveryTime} onChange={changeEventHandler} placeholder="20 minutes"></Input>
//                               {
//                                   errors && <span className="text-xs text-red-600 font-medium">{errors.deliveryTime}</span>
//                               }
//                           </div>
//                           <div>
//                               <Label>cuisines</Label>
//                               <Input type="text" name='cuisines' value={input.cuisines} onChange={(e) => setInput({ ...input, cuisines: e.target.value.split(',') })} placeholder="mexican italian american"></Input>
//                               {
//                                   errors && <span className="text-xs text-red-600 font-medium">{errors.cuisines}</span>
//                               }
//                           </div>
//                           <div>
//                               <Label>upload restaurant banner image</Label>
//                               <Input onChange={(e)=>setInput({...input, imageFile:e.target.files?.[0]|| undefined})} type="file" accept="image/*" name='image'></Input>
//                               {
//                                   errors && <span className="text-xs text-red-600 font-medium">{errors.imageFile?.name
//                                     //   || 'image file is required'
//                                   }</span>
//                               }
//                           </div>
//                       </div>
//                       <div className="my-5 w-fit">
//                           {restaurant? (
//                               <Button disabled className="bg-orange hover:bg-hoverOrange"><Loader2 className='mr-2 h-4 w-4 animate-spin'></Loader2>please wait</Button>
//                             ) : (
//                               <Button className="bg-orange hover:bg-hoverOrange">{restaurant? "updated your restaurant":'add your restaurant'}</Button>
//                           )
//                       }
//                       </div>
//                   </form>
//               </div>
//           </div>
//     </div>
//   )
// }

// export default Restaurant
// // 6:04

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { restaurantFormSchema, RestaurantFormSchema } from "@/schema/restaurantSchema"
import { useRestaurantStore } from "@/store/useRestaurantStore"
import { Loader2 } from "lucide-react"
import { FormEvent, useEffect, useState } from "react"

const Restaurant = () => {
    const [input, setInput] = useState<RestaurantFormSchema>({
        restaurantName:'', city:'', country:'',deliveryTime:0, cuisines:[], imageFile:undefined
    })
    const [errors, setErrors] = useState<Partial<RestaurantFormSchema>>({})
    const {restaurant,updateRestaurant,createRestaurant, getRestaurant}= useRestaurantStore()
    const changeEventHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target
        setInput({...input, [name]: type ==='number'?Number(value): value})
    }
    const submitHandler =async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log(input)
        const result = restaurantFormSchema.safeParse(input)
        if (!result.success) {
            const fieldErrors = result.error.formErrors.fieldErrors
            setErrors(fieldErrors as Partial<RestaurantFormSchema>)
            return
        }

        // await createRestaurant(input)
        
    try {
        const formData = new FormData()
        formData.append('restaurantName', input.restaurantName)
        formData.append('city', input.city)
        formData.append('country', input.country)
        formData.append('deliveryTime', input.deliveryTime.toString())
        formData.append('cuisines', JSON.stringify(input.cuisines))
        if (input.imageFile) {
            formData.append('imageFile', input.imageFile)
        }
        if (restaurant) {
            await updateRestaurant(formData)
        } else {
            await createRestaurant(formData)
        }        
    } catch (error) {
         console.log(error)
    }
    }
    useEffect(() => {
        const fetchRestaurant = async () => {
            await getRestaurant()
            setInput({
                restaurantName: restaurant?.restaurantName|| '',
                city: restaurant?.city ||'',
                country: restaurant?.country || '',
                deliveryTime: restaurant?.deliveryTime|| 0,
                cuisines: restaurant?.cuisines ? restaurant.cuisines.map((cuisine:string)=>cuisine) : [],
                imageFile:undefined
        })
        }
        console.log(restaurant)
        fetchRestaurant()
},[])
  return (
      <div className="max-w-6xl mx-auto my-10">
          <div>
              <div>
                  <h1 className="font-extrabold text-2xl mb-5">add restaurant</h1>
                  <form onSubmit={submitHandler}>
                      <div className="md:grid grid-cols-2 gap-6 space-y-2 md:space-y-0">
                          <div>
                              <Label>restaurant name</Label>
                              <Input type="text" name='restaurantName' value={input.restaurantName} onChange={changeEventHandler} placeholder="restaurant name place"></Input>
                              {
                                  errors && <span className="text-xs text-red-600 font-medium">{errors.restaurantName}</span>
                              }
                          </div>
                          <div>
                              <Label>city</Label>
                              <Input type="text" value={input.city} onChange={changeEventHandler} name='city' placeholder="city one"></Input>
                              {
                                  errors && <span className="text-xs text-red-600 font-medium">{errors.city}</span>
                              }
                          </div>
                          <div>
                              <Label>country</Label>
                              <Input type="text" name='country' placeholder="country one" value={input.country}
                                  onChange={changeEventHandler}></Input>
                              {
                                  errors && <span className="text-xs text-red-600 font-medium">{errors.country}</span>
                              }
                          </div>
                          <div>
                              <Label>delivery time</Label>
                              <Input type="number" name='deliveryTime' value={input.deliveryTime} onChange={changeEventHandler} placeholder="20 minutes"></Input>
                              {
                                  errors && <span className="text-xs text-red-600 font-medium">{errors.deliveryTime}</span>
                              }
                          </div>
                          <div>
                              <Label>cuisines</Label>
                              <Input type="text" name='cuisines' value={input.cuisines} onChange={(e) => setInput({ ...input, cuisines: e.target.value.split(',') })} placeholder="mexican italian american"></Input>
                              {
                                  errors && <span className="text-xs text-red-600 font-medium">{errors.cuisines}</span>
                              }
                          </div>
                          <div>
                              <Label>upload restaurant banner image</Label>
                              <Input onChange={(e)=>setInput({...input, imageFile:e.target.files?.[0]|| undefined})} type="file" accept="image/*" name='image'></Input>
                              {
                                  errors && <span className="text-xs text-red-600 font-medium">{errors.imageFile?.name
                                    //   || 'image file is required'
                                  }</span>
                              }
                          </div>
                      </div>
                      <div className="my-5 w-fit">
                          {!restaurant? (
                              <Button disabled className="bg-orange hover:bg-hoverOrange"><Loader2 className='mr-2 h-4 w-4 animate-spin'></Loader2>please wait</Button>
                            ) : (
                              <Button className="bg-orange hover:bg-hoverOrange">{restaurant? "updated your restaurant":'add your restaurant'}</Button>
                          )
                      }
                      </div>
                  </form>
              </div>
          </div>
    </div>
  )
}

export default Restaurant
// 6:04