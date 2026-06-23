import React from "react";
import { Plus } from "lucide-react";
import StateCard from "./components/StateCard.jsx";
import SpendingCard from "./components/SpendingCard.jsx"
import CategoryChart from "./components/CategoryChart.jsx";
const App = () => {
  return (
    <div className="min-h-screen  bg-gray-200">
      <div className=" bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 lg:py-6  flex justify-between">
          <div>
            <h1 className="text-3xl font-bold lg:text-4xl mb-1">
              Expense-Tracker
            </h1>
            <p className="text-gray-700">Manage your finance with ease</p>
          </div>
          <div className="flex  items-center gap-3">
            <button className="px-4 py-2 bg-gray-600 text-white rounded-xl font-semibold hover:shadow-2xl transition-all flex items-center gap-2 ">
              <Plus className="w-4 h-4" /> Add Expense{" "}
            </button>
          </div>
        </div>
      </div>

<div className="max-w-7xl mx-auto px-6 py-6" >
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8" >
<StateCard/>
  </div>
  <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
<div className="lg:col-span-3" >
<SpendingCard/>
</div>
<div className="lg:col-span-2" >
<CategoryChart/>
</div>
  </div>
</div>

    </div>
  );
};

export default App;
