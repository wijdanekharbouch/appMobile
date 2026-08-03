// import { useEffect,useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../../services/api";

// export default function MealPlanFoods(){

//     const [items,setItems] = useState([]);

//     const getItems = async()=>{

//         const res = await api.get("/meal-plan-foods");

//         setItems(res.data);
//     }

//     const deleteItem = async(id)=>{

//         if(!window.confirm("Delete ?"))
//             return;

//         await api.delete(`/meal-plan-foods/${id}`);

//         getItems();
//     }

//     useEffect(()=>{
//         getItems();
//     },[]);

//     return(
//         <div>

//             <h1>Meal Plan Foods</h1>

//             <Link to="/meal-plan-foods/add">
//                 Add
//             </Link>

//             <table border="1" width="100%">
//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Meal Plan</th>
//                         <th>Food</th>
//                         <th>Quantity</th>
//                         <th>Meal Time</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>

//                 <tbody>

//                     {items.map(item=>(
//                         <tr key={item.id}>

//                             <td>{item.id}</td>

//                             <td>
//                                 {item.meal_plan?.title}
//                             </td>

//                             <td>
//                                 {item.food?.name}
//                             </td>

//                             <td>
//                                 {item.quantity}
//                             </td>

//                             <td>
//                                 {item.meal_time}
//                             </td>

//                             <td>

//                                 <Link
//                                     to={`/meal-plan-foods/edit/${item.id}`}
//                                 >
//                                     Edit
//                                 </Link>

//                                 {" "}

//                                 <button
//                                     onClick={() => deleteItem(item.id)}
//                                 >
//                                     Delete
//                                 </button>

//                             </td>

//                         </tr>
//                     ))}

//                 </tbody>
//             </table>

//         </div>
//     )
// }



import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function MealPlanFoods() {

    const [items, setItems] = useState([]);

    const getItems = async () => {

        const res = await api.get("/meal-plan-foods");

        setItems(res.data);
    }

    const deleteItem = async (id) => {

        if (!window.confirm("Delete ?"))
            return;

        await api.delete(`/meal-plan-foods/${id}`);

        getItems();
    }

    useEffect(() => {
        getItems();
    }, []);

    return (
        <AdminLayout>

            <div className="page-header-row">
                <div>
                    <h1 className="page-title">Meal Plan Foods</h1>
                    <p className="page-subtitle">Associez des aliments à un plan alimentaire</p>
                </div>

                <Link to="/meal-plan-foods/add">
                    <button className="btn btn-primary">+ Add</button>
                </Link>
            </div>

            <div className="table-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Meal Plan</th>
                            <th>Food</th>
                            <th>Quantity</th>
                            <th>Meal Time</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {items.map(item => (
                            <tr key={item.id}>

                                <td>{item.id}</td>

                                <td>
                                    {item.meal_plan?.title}
                                </td>

                                <td>
                                    {item.food?.name}
                                </td>

                                <td>
                                    {item.quantity}
                                </td>

                                <td>
                                    <span className="pill pill-muted">{item.meal_time}</span>
                                </td>

                                <td>
                                    <div className="actions-cell">
                                        <Link
                                            to={`/meal-plan-foods/edit/${item.id}`}
                                        >
                                            <button className="btn btn-secondary btn-sm">Edit</button>
                                        </Link>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deleteItem(item.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>

                            </tr>
                        ))}

                    </tbody>
                </table>

                {items.length === 0 && (
                    <div className="table-empty">Aucune association enregistrée</div>
                )}
            </div>

        </AdminLayout>
    )
}