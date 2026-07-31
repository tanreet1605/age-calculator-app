function Input({
label,
type,
placeholder,
value,
onChange
}){

return(

<div className="mb-4">

<label className="block mb-2">
{label}
</label>

<input

type={type}

placeholder={placeholder}

value={value}

onChange={onChange}

className="w-full border p-2 rounded focus:outline-purple-500"

/>
</div>

)
}

export default Input;