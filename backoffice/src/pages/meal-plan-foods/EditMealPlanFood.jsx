// import { useEffect,useState } from "react";
// import { useNavigate,useParams } from "react-router-dom";
// import api from "../../services/api";

// export default function EditMealPlanFood(){

//     const {id} = useParams();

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

//         api.get(`/meal-plan-foods/${id}`)
//             .then(res=>{

//                 setMealPlanId(res.data.meal_plan_id);
//                 setFoodId(res.data.food_id);
//                 setQuantity(res.data.quantity);
//                 setMealTime(res.data.meal_time);
//             });

//     },[id]);

//     const handleSubmit = async(e)=>{

//         e.preventDefault();

//         await api.put(`/meal-plan-foods/${id}`,{
//             meal_plan_id,
//             food_id,
//             quantity,
//             meal_time
//         });

//         navigate("/meal-plan-foods");
//     }

//     return(
//         <div>

//             <h1>Edit Meal Plan Food</h1>

//             <form onSubmit={handleSubmit}>

//                 <select
//                     value={meal_plan_id}
//                     onChange={(e)=>setMealPlanId(e.target.value)}
//                 >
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
//                     value={quantity}
//                     onChange={(e)=>setQuantity(e.target.value)}
//                 />

//                 <br/><br/>

//                 <select
//                     value={meal_time}
//                     onChange={(e)=>setMealTime(e.target.value)}
//                 >
//                     <option value="breakfast">Breakfast</option>
//                     <option value="lunch">Lunch</option>
//                     <option value="dinner">Dinner</option>
//                     <option value="snack">Snack</option>
//                 </select>

//                 <br/><br/>

//                 <button type="submit">
//                     Update
//                 </button>

//             </form>

//         </div>
//     )
// }


import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function EditMealPlanFood() {

    const { id } = useParams();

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

        api.get(`/meal-plan-foods/${id}`)
            .then(res => {

                setMealPlanId(res.data.meal_plan_id);
                setFoodId(res.data.food_id);
                setQuantity(res.data.quantity);
                setMealTime(res.data.meal_time);
            });

    }, [id]);

    const handleSubmit = async (e) => {

        e.preventDefault();

        await api.put(`/meal-plan-foods/${id}`, {
            meal_plan_id,
            food_id,
            quantity,
            meal_time
        });

        navigate("/meal-plan-foods");
    }

    return (
        <AdminLayout>

            <h1 className="page-title">Edit Meal Plan Food</h1>
            <p className="page-subtitle">Mettre à jour cette association</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Meal Plan</label>
                        <select
                            className="form-select"
                            value={meal_plan_id}
                            onChange={(e) => setMealPlanId(e.target.value)}
                        >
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
                            <option value="breakfast">Breakfast</option>
                            <option value="lunch">Lunch</option>
                            <option value="dinner">Dinner</option>
                            <option value="snack">Snack</option>
                        </select>
                    </div>

                    <div className="form-actions">
                        <button className="btn btn-primary" type="submit">
                            Update
                        </button>
                    </div>

                </form>
            </div>

        </AdminLayout>
    )
}