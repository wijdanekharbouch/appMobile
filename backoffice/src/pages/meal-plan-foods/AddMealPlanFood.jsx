// import { useEffect,useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// export default function AddMealPlanFood(){

//     const navigate = useNavigate();

//     const [mealPlans,setMealPlans] = useState([]);
//     const [foods,setFoods] = useState([]);

//     const [meal_plan_id,setMealPlanId] = useState("");
//     const [food_id,setFoodId] = useState("");
//     const [quantity,setQuantity] = useState("");
//     const [meal_time,setMealTime] = useState("");

//     useEffect(()=>{

//         api.get("/meal-plans")
//             .then(res=>setMealPlans(res.data));

//         api.get("/foods")
//             .then(res=>setFoods(res.data));

//     },[]);

//     const handleSubmit = async(e)=>{

//         e.preventDefault();

//         await api.post("/meal-plan-foods",{
//             meal_plan_id,
//             food_id,
//             quantity,
//             meal_time
//         });

//         navigate("/meal-plan-foods");
//     }

//     return(
//         <div>

//             <h1>Add Meal Plan Food</h1>

//             <form onSubmit={handleSubmit}>

//                 <select
//                     value={meal_plan_id}
//                     onChange={(e)=>setMealPlanId(e.target.value)}
//                 >
//                     <option>Meal Plan</option>

//                     {mealPlans.map(plan=>(
//                         <option
//                             key={plan.id}
//                             value={plan.id}
//                         >
//                             {plan.title}
//                         </option>
//                     ))}
//                 </select>

//                 <br/><br/>

//                 <select
//                     value={food_id}
//                     onChange={(e)=>setFoodId(e.target.value)}
//                 >
//                     <option>Food</option>

//                     {foods.map(food=>(
//                         <option
//                             key={food.id}
//                             value={food.id}
//                         >
//                             {food.name}
//                         </option>
//                     ))}
//                 </select>

//                 <br/><br/>

//                 <input
//                     placeholder="Quantity"
//                     value={quantity}
//                     onChange={(e)=>setQuantity(e.target.value)}
//                 />

//                 <br/><br/>

//                 <select
//                     value={meal_time}
//                     onChange={(e)=>setMealTime(e.target.value)}
//                 >
//                     <option value="">Meal Time</option>

//                     <option value="breakfast">
//                         Breakfast
//                     </option>

//                     <option value="lunch">
//                         Lunch
//                     </option>

//                     <option value="dinner">
//                         Dinner
//                     </option>

//                     <option value="snack">
//                         Snack
//                     </option>

//                 </select>

//                 <br/><br/>

//                 <button type="submit">
//                     Save
//                 </button>

//             </form>

//         </div>
//     )
// }


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function AddMealPlanFood() {

    const navigate = useNavigate();

    const [mealPlans, setMealPlans] = useState([]);
    const [foods, setFoods] = useState([]);

    const [meal_plan_id, setMealPlanId] = useState("");
    const [food_id, setFoodId] = useState("");
    const [quantity, setQuantity] = useState("");
    const [meal_time, setMealTime] = useState("");

    useEffect(() => {

        api.get("/meal-plans")
            .then(res => setMealPlans(res.data));

        api.get("/foods")
            .then(res => setFoods(res.data));

    }, []);

    const handleSubmit = async (e) => {

        e.preventDefault();

        await api.post("/meal-plan-foods", {
            meal_plan_id,
            food_id,
            quantity,
            meal_time
        });

        navigate("/meal-plan-foods");
    }

    return (
        <AdminLayout>

            <h1 className="page-title">Add Meal Plan Food</h1>
            <p className="page-subtitle">Associer un aliment à un plan alimentaire</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Meal Plan</label>
                        <select
                            className="form-select"
                            value={meal_plan_id}
                            onChange={(e) => setMealPlanId(e.target.value)}
                        >
                            <option>Meal Plan</option>

                            {mealPlans.map(plan => (
                                <option
                                    key={plan.id}
                                    value={plan.id}
                                >
                                    {plan.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Food</label>
                        <select
                            className="form-select"
                            value={food_id}
                            onChange={(e) => setFoodId(e.target.value)}
                        >
                            <option>Food</option>

                            {foods.map(food => (
                                <option
                                    key={food.id}
                                    value={food.id}
                                >
                                    {food.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Quantity</label>
                        <input
                            className="form-input"
                            placeholder="Quantity"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Meal Time</label>
                        <select
                            className="form-select"
                            value={meal_time}
                            onChange={(e) => setMealTime(e.target.value)}
                        >
                            <option value="">Meal Time</option>

                            <option value="breakfast">
                                Breakfast
                            </option>

                            <option value="lunch">
                                Lunch
                            </option>

                            <option value="dinner">
                                Dinner
                            </option>

                            <option value="snack">
                                Snack
                            </option>

                        </select>
                    </div>

                    <div className="form-actions">
                        <button className="btn btn-primary" type="submit">
                            Save
                        </button>
                    </div>

                </form>
            </div>

        </AdminLayout>
    )
}