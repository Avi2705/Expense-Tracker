import {ResponsiveContainer ,BarChart, LineChart,XAxis,YAxis,Tooltip, Area, CartesianGrid, Line, PieChart, Pie} from "recharts"

const CategoryChart = () => {
  return (
    <div className='bg-white rounded-2xl p-6 shadow-lg border border-bg-gray-100'  >

<h3>Category Distributor</h3>
<ResponsiveContainer width="100%" height={260}>
    <PieChart>
        <Pie data={""}  cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
            {/* "".map((entry, index) =(
                <Cell key={`cell - ${index}`} fill={entry.color} />
            )) */}
                   </Pie>
                   <Tooltip formatter={(value)=>`$${value.toFixed(2)}`} />
    </PieChart>
</ResponsiveContainer>
<div  className="grid grid-cols-2 gap-3 mt-6" >
<div className="flex items-center gap-2">
<div className="w-3 h-3 rounded ">
    <span className="text-xs font-semibold to-gray-700">itemname</span>
</div>
</div>
</div>
    </div>
  )
}

export default CategoryChart