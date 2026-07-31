function AgeResult({age}){

return(

<div className="mt-6 text-center">

<h2 className="text-3xl font-bold mb-3">

Your Age

</h2>

<div className="flex justify-around">

<div>

<p className="text-3xl font-bold">
{age.years}
</p>

<p>
Years
</p>

</div>

<div>

<p className="text-3xl font-bold">
{age.months}
</p>

<p>
Months
</p>

</div>

<div>

<p className="text-3xl font-bold">
{age.days}
</p>

<p>
Days
</p>

</div>

</div>

</div>

)

}

export default AgeResult;