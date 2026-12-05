import { useRestaurantStore } from "@/store/useRestaurantStore";
import { Button } from "./ui/button"
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
export type FilterOptionsState={
    id: string;
    label: string;
    }
const filterOptions:FilterOptionsState[] = [
    {id: 'mexican',label:'mexican'},
    {id: 'italian',label:'italian'},
    { id: 'american', label: 'american' },
    { id: 'french', label: 'french' },
    {id:'1', label:'1'}
]
const FilterPage = () => {
    const {setAppliedFilter, appliedFilter, resetAppliedFilter}= useRestaurantStore()
    const appliedFilterHandler = (value: string) => {
        setAppliedFilter(value)
    }
  return (
      <div className="md:w-72">
          <div className="flex items-center justify-between">
              <h1 className="font-medium text-lg">filter by cuisine</h1>
              <Button variant={'link'} onClick={resetAppliedFilter}>reset</Button>
          </div>
          {
              filterOptions.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2 my-5">
                      <Checkbox id={option.id} checked={appliedFilter.includes(option.label)} onClick={()=>appliedFilterHandler(option.label)}></Checkbox>
                      <Label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50">{option.label}</Label>
                  </div>
              ))
    }
    </div>
  )
}

export default FilterPage