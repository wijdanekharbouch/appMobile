// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../../services/api";

// export default function WorkoutPlanExercises() {

//     const [items,setItems] = useState([]);

//     const getData = async () => {
//         try{
//             const res = await api.get('/workout-plan-exercises');
//             setItems(res.data);
//         }catch(error){
//             console.log(error);
//         }
//     }

//     useEffect(()=>{
//         getData();
//     },[]);

//     const deleteItem = async(id)=>{
//         if(!window.confirm('Supprimer ?')) return;

//         try{
//             await api.delete(`/workout-plan-exercises/${id}`);
//             getData();
//         }catch(error){
//             console.log(error);
//         }
//     }

//     return(
//         <div>
//             <h1>Workout Plan Exercises</h1>

//             <Link to="/workout-plan-exercises/add">
//                 Ajouter
//             </Link>

//             <table border="1" cellPadding="10">
//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Plan</th>
//                         <th>Exercice</th>
//                         <th>Jour</th>
//                         <th>Séries</th>
//                         <th>Reps</th>
//                         <th>Repos</th>
//                         <th>Ordre</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>

//                 <tbody>

//                     {items.map(item=>(
//                         <tr key={item.id}>

//                             <td>{item.id}</td>

//                             <td>
//                                 {item.workout_plan?.title}
//                             </td>

//                             <td>
//                                 {item.exercice?.name}
//                             </td>

//                             <td>{item.day_number}</td>
//                             <td>{item.sets}</td>
//                             <td>{item.reps}</td>
//                             <td>{item.rest_time}</td>
//                             <td>{item.exercise_order}</td>

//                             <td>

//                                 <Link
//                                 to={`/workout-plan-exercises/edit/${item.id}`}>
//                                     Modifier
//                                 </Link>

//                                 {" | "}

//                                 <button
//                                 onClick={()=>deleteItem(item.id)}>
//                                     Supprimer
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

export default function WorkoutPlanExercises() {

    const [items, setItems] = useState([]);

    const getData = async () => {
        try {
            const res = await api.get('/workout-plan-exercises');
            setItems(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getData();
    }, []);

    const deleteItem = async (id) => {
        if (!window.confirm('Supprimer ?')) return;

        try {
            await api.delete(`/workout-plan-exercises/${id}`);
            getData();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <AdminLayout>

            <div className="page-header-row">
                <div>
                    <h1 className="page-title">Workout Plan Exercises</h1>
                    <p className="page-subtitle">Associez des exercices à un jour de programme</p>
                </div>

                <Link to="/workout-plan-exercises/add">
                    <button className="btn btn-primary">+ Ajouter</button>
                </Link>
            </div>

            <div className="table-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Plan</th>
                            <th>Exercice</th>
                            <th>Jour</th>
                            <th>Séries</th>
                            <th>Reps</th>
                            <th>Repos</th>
                            <th>Ordre</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {items.map(item => (
                            <tr key={item.id}>

                                <td>{item.id}</td>

                                <td>
                                    {item.workout_plan?.title}
                                </td>

                                <td>
                                    {item.exercice?.name}
                                </td>

                                <td>{item.day_number}</td>
                                <td>{item.sets}</td>
                                <td>{item.reps}</td>
                                <td>{item.rest_time}</td>
                                <td>{item.exercise_order}</td>

                                <td>
                                    <div className="actions-cell">
                                        <Link
                                            to={`/workout-plan-exercises/edit/${item.id}`}>
                                            <button className="btn btn-secondary btn-sm">Modifier</button>
                                        </Link>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deleteItem(item.id)}>
                                            Supprimer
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