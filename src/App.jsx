import { useState } from "react"
import axios from "axios"
import {Loader} from "lucide-react"

function App() {
  const [textInput, setTextInput] = useState("")
  const [selectValue, setSelectValue] = useState("")
  const [result, setResult] = useState("")
  const[loading, setLoading] = useState(false)

  const handleTexrTranslation = async () => {
    setLoading(true)
    try{
      const options = {
  method: 'POST',
  url: 'https://google-translator9.p.rapidapi.com/v2',
  headers: {
    'x-rapidapi-key': '4218e772d8mshd3036d10d2f0012p1a8adbjsnbdbc9d7a30a6',
    'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    q: textInput,
    target: selectValue,
    source: 'en'
   
    
  }
};
const response = await axios.request(options)
setLoading(false)
console.log(response?.data?.data?.translations?.[Number(0)]?.translatedText)
setResult(response?.data?.data?.translations?.[Number(0)]?.translatedText)
    } catch(error) {
      setLoading(false)
       console.log(error?.data)
    }
    

  }
  console.log(textInput)
  console.log(selectValue)
  return (
    <div className="h-screen w-screen bg-purple-400 flex items-center justify-center">
      <div className="flex items-center justify-center flex-col gap-y-10">
        <h1 className="text-5xl text-white-700 font-bold"> Text Translator</h1>
        <div className="flex items-center justify-center flex-col gap-y-5">
          <textarea name="input-text" className="bg-white h-30 w-[500px] border border-slate-700 
        outline-none rounded-lg text-lg px-5 py-2" onChange={(e) => setTextInput(e.target.value)}/>
          <textarea name="input-text" className="bg-white h-30 w-[500px] border border-slate-700 
        outline-none rounded-lg text-lg px-5 py-2" value={result} readOnly  />
        </div>
        <div>
          <label htmlFor="option">Converted Into:</label>
          <select name="value" className="bg-white px-2 py-1 rounded-lg border border-black-700 outline-none
          cursor-pointer" onChange={(e) => setSelectValue(e.target.value)}>
          <option value="">select</option>
           <option value="hi">hindi</option>
            <option value="te">telugu</option>

          </select>
        </div>
        <button className="border border-blue-300 px-20 py-1 bg-blue-400 w-[500px] text-black-100 rounded-lg
         cursor-pointer flex items-center justify-center " onClick={handleTexrTranslation}>
          {
            loading ? (<Loader />) : "Translate"
          }
         </button>
      </div>
    </div>
  )
}
export default App