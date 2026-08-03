// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../../services/api";

// export default function Workouts() {

//     const [workouts, setWorkouts] = useState([]);

//     const getWorkouts = async () => {
//         try {
//             const res = await api.get("/workouts");
//             setWorkouts(res.data);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const deleteWorkout = async (id) => {
//         if (!window.confirm("Supprimer ce programme ?")) return;

//         try {
//             await api.delete(`/workouts/${id}`);
//             getWorkouts();
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     useEffect(() => {
//         getWorkouts();
//     }, []);

//     return (
//         <div style={{ padding: "20px" }}>
//             <h1>Workout Plans</h1>

//             <Link to="/workouts/add">
//                 <button>Ajouter Workout</button>
//             </Link>

//             <table
//                 border="1"
//                 cellPadding="10"
//                 style={{ marginTop: "20px", width: "100%" }}
//             >
//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Titre</th>
//                         <th>Goal</th>
//                         <th>Level</th>
//                         <th>Training Days</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {workouts.map((workout) => (
//                         <tr key={workout.id}>
//                             <td>{workout.id}</td>
//                             <td>{workout.title}</td>
//                             <td>{workout.goal}</td>
//                             <td>{workout.level}</td>
//                             <td>{workout.training_days}</td>

//                             <td>
//                                 <Link
//                                     to={`/workouts/edit/${workout.id}`}
//                                 >
//                                     <button>Modifier</button>
//                                 </Link>

//                                 <button
//                                     onClick={() =>
//                                         deleteWorkout(workout.id)
//                                     }
//                                     style={{
//                                         marginLeft: "10px",
//                                         color: "red"
//                                     }}
//                                 >
//                                     Supprimer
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

export default function Workouts() {

    const [workouts, setWorkouts] = useState([]);

    const getWorkouts = async () => {
        try {
            const res = await api.get("/workouts");
            setWorkouts(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const deleteWorkout = async (id) => {
        if (!window.confirm("Supprimer ce programme ?")) return;

        try {
            await api.delete(`/workouts/${id}`);
            getWorkouts();
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getWorkouts();
    }, []);

    return (
        <AdminLayout>

            <div className="page-header-row">
                <div>
                    <h1 className="page-title">Workout Plans</h1>
                    <p className="page-subtitle">Gérez les programmes d'entraînement</p>
                </div>

                <Link to="/workouts/add">
                    <button className="btn btn-primary">+ Ajouter Workout</button>
                </Link>
            </div>

            <div className="table-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Titre</th>
                            <th>Goal</th>
                            <th>Level</th>
                            <th>Training Days</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {workouts.map((workout) => (
                            <tr key={workout.id}>
                                <td>{workout.id}</td>
                                <td>{workout.title}</td>
                                <td><span className="pill">{workout.goal}</span></td>
                                <td><span className="pill pill-muted">{workout.level}</span></td>
                                <td>{workout.training_days}</td>

                                <td>
                                    <div className="actions-cell">
                                        <Link
                                            to={`/workouts/edit/${workout.id}`}
                                        >
                                            <button className="btn btn-secondary btn-sm">Modifier</button>
                                        </Link>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                deleteWorkout(workout.id)
                                            }
                                        >
                                            Supprimer
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {workouts.length === 0 && (
                    <div className="table-empty">Aucun programme enregistré</div>
                )}
            </div>
        </AdminLayout>
    );
}