// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../../services/api";

// export default function Exercises() {

//     const [exercises, setExercises] = useState([]);

//     const getExercises = async () => {
//         try {
//             const res = await api.get("/exercises");
//             setExercises(res.data);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const deleteExercise = async (id) => {

//         if (!window.confirm("Supprimer cet exercice ?")) {
//             return;
//         }

//         try {

//             await api.delete(`/exercises/${id}`);

//             getExercises();

//         } catch (error) {

//             console.log(error);

//         }
//     };

//     useEffect(() => {
//         getExercises();
//     }, []);

//     return (
//         <div style={{ padding: "20px" }}>

//             <h1>Exercises</h1>

//             <Link to="/exercises/add">
//                 <button>Ajouter Exercice</button>
//             </Link>

//             <table
//                 border="1"
//                 cellPadding="10"
//                 style={{
//                     width: "100%",
//                     marginTop: "20px"
//                 }}
//             >
//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Nom</th>
//                         <th>Muscle</th>
//                         <th>Difficulté</th>
//                         <th>Type</th>
//                         <th>Calories</th>
//                         <th>Durée</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>

//                 <tbody>

//                     {exercises.map((exercise) => (

//                         <tr key={exercise.id}>

//                             <td>{exercise.id}</td>
//                             <td>{exercise.name}</td>
//                             <td>{exercise.muscle_group}</td>
//                             <td>{exercise.defficulty}</td>
//                             <td>{exercise.type}</td>
//                             <td>{exercise.calories_burn}</td>
//                             <td>{exercise.duration}</td>

//                             <td>

//                                 <Link
//                                     to={`/exercises/edit/${exercise.id}`}
//                                 >
//                                     <button>
//                                         Modifier
//                                     </button>
//                                 </Link>

//                                 <button
//                                     onClick={() =>
//                                         deleteExercise(exercise.id)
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

export default function Exercises() {

    const [exercises, setExercises] = useState([]);

    const getExercises = async () => {
        try {
            const res = await api.get("/exercises");
            setExercises(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const deleteExercise = async (id) => {

        if (!window.confirm("Supprimer cet exercice ?")) {
            return;
        }

        try {

            await api.delete(`/exercises/${id}`);

            getExercises();

        } catch (error) {

            console.log(error);

        }
    };

    useEffect(() => {
        getExercises();
    }, []);

    return (
        <AdminLayout>

            <div className="page-header-row">
                <div>
                    <h1 className="page-title">Exercises</h1>
                    <p className="page-subtitle">Gérez la bibliothèque d'exercices</p>
                </div>

                <Link to="/exercises/add">
                    <button className="btn btn-primary">+ Ajouter Exercice</button>
                </Link>
            </div>

            <div className="table-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nom</th>
                            <th>Muscle</th>
                            <th>Difficulté</th>
                            <th>Type</th>
                            <th>Calories</th>
                            <th>Durée</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {exercises.map((exercise) => (

                            <tr key={exercise.id}>

                                <td>{exercise.id}</td>
                                <td>{exercise.name}</td>
                                <td><span className="pill">{exercise.muscle_group}</span></td>
                                <td><span className="pill pill-muted">{exercise.defficulty}</span></td>
                                <td>{exercise.type}</td>
                                <td>{exercise.calories_burn}</td>
                                <td>{exercise.duration}</td>

                                <td>
                                    <div className="actions-cell">
                                        <Link
                                            to={`/exercises/edit/${exercise.id}`}
                                        >
                                            <button className="btn btn-secondary btn-sm">
                                                Modifier
                                            </button>
                                        </Link>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                deleteExercise(exercise.id)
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

                {exercises.length === 0 && (
                    <div className="table-empty">Aucun exercice enregistré</div>
                )}
            </div>

        </AdminLayout>
    );
}