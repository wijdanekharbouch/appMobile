// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../../services/api";

// export default function Foods() {
//     const [foods, setFoods] = useState([]);
//     const getFoods = async () => {
//         try {
//             const res = await api.get("/foods");
//             setFoods(res.data);
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     const deleteFood = async (id) => {
//         if (!window.confirm("Supprimer cet aliment ?")) return;
//         try {
//             await api.delete(`/foods/${id}`);
//             getFoods();
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     useEffect(() => {
//         getFoods();
//     }, []);

//     return (
//         <div>

//             <h1>Foods Management</h1>
//             <Link to="/foods/create">
//                 <button>Ajouter Food</button>
//             </Link>

//             <br />
//             <br />

//             <table border="1" cellPadding="10">

//                 <thead>

//                     <tr>

//                         <th>ID</th>
//                         <th>Name</th>
//                         <th>Calories</th>
//                         <th>Protein</th>
//                         <th>Carbs</th>
//                         <th>Fats</th>
//                         <th>portion</th>
//                         <th>reference_portion</th>
//                         <th>unit</th>
//                         <th>Actions</th>

//                     </tr>

//                 </thead>

//                 <tbody>

//                     {foods.map(food => (

//                         <tr key={food.id}>

//                             <td>{food.id}</td>
//                             <td>{food.name}</td>
//                             <td>{food.calories}</td>
//                             <td>{food.protein}</td>
//                             <td>{food.carbs}</td>
//                             <td>{food.fats}</td>
//                             <td>{food.portion}</td>
//                             <td>{food.reference_portion}</td>
//                             <td>{food.unit}</td>

//                             <td>

//                                 <Link to={`/foods/edit/${food.id}`}>
//                                     <button>Edit</button>
//                                 </Link>

//                                 <button
//                                     onClick={() => deleteFood(food.id)}
//                                 >
//                                     Delete
//                                 </button>

//                             </td>

//                         </tr>

//                     ))}

//                 </tbody>

//             </table>

//         </div>
//     );
// }



import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function Foods() {
    const [foods, setFoods] = useState([]);
    const getFoods = async () => {
        try {
            const res = await api.get("/foods");
            setFoods(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    const deleteFood = async (id) => {
        if (!window.confirm("Supprimer cet aliment ?")) return;
        try {
            await api.delete(`/foods/${id}`);
            getFoods();
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getFoods();
    }, []);

    return (
        <AdminLayout>

            <div className="page-header-row">
                <div>
                    <h1 className="page-title">Foods Management</h1>
                    <p className="page-subtitle">Gérez les aliments disponibles dans l'application</p>
                </div>

                <Link to="/foods/create">
                    <button className="btn btn-primary">+ Ajouter Food</button>
                </Link>
            </div>

            <div className="table-card">
                <table className="data-table">

                    <thead>

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Calories</th>
                            <th>Protein</th>
                            <th>Carbs</th>
                            <th>Fats</th>
                            <th>portion</th>
                            <th>reference_portion</th>
                            <th>unit</th>
                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {foods.map(food => (

                            <tr key={food.id}>

                                <td>{food.id}</td>
                                <td>{food.name}</td>
                                <td>{food.calories}</td>
                                <td>{food.protein}</td>
                                <td>{food.carbs}</td>
                                <td>{food.fats}</td>
                                <td>{food.portion}</td>
                                <td>{food.reference_portion}</td>
                                <td>{food.unit}</td>

                                <td>
                                    <div className="actions-cell">
                                        <Link to={`/foods/edit/${food.id}`}>
                                            <button className="btn btn-secondary btn-sm">Edit</button>
                                        </Link>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deleteFood(food.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

                {foods.length === 0 && (
                    <div className="table-empty">Aucun aliment enregistré</div>
                )}
            </div>

        </AdminLayout>
    );
}