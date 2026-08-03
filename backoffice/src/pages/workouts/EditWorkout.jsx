// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import api from "../../services/api";

// export default function EditWorkout() {

//     const { id } = useParams();

//     const navigate = useNavigate();

//     const [title, setTitle] = useState("");
//     const [goal, setGoal] = useState("");
//     const [level, setLevel] = useState("");
//     const [training_days, setTrainingDays] = useState("");
//     const [description, setDescription] = useState("");
//     const [image, setImage] = useState("");

//     const getWorkout = async () => {

//         try {

//             const res = await api.get(
//                 `/workouts/${id}`
//             );

//             const workout = res.data;

//             setTitle(workout.title);
//             setGoal(workout.goal);
//             setLevel(workout.level);
//             setTrainingDays(workout.training_days);
//             setDescription(workout.description);
//             setImage(workout.image);

//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             await api.put(`/workouts/${id}`, {
//                 title,
//                 goal,
//                 level,
//                 training_days,
//                 description,
//                 image
//             });

//             navigate("/workouts");

//         } catch (error) {
//             console.log(error.response?.data);
//         }
//     };

//     useEffect(() => {
//         getWorkout();
//     }, []);

//     return (
//         <div style={{ padding: "20px" }}>
//             <h1>Modifier Workout</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     value={title}
//                     onChange={(e) =>
//                         setTitle(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <select
//                     value={goal}
//                     onChange={(e) =>
//                         setGoal(e.target.value)
//                     }
//                 >
//                     <option value="lose_weight">
//                         Lose Weight
//                     </option>

//                     <option value="gain_weight">
//                         Gain Weight
//                     </option>

//                     <option value="maintain_weight">
//                         Maintain Weight
//                     </option>
//                 </select>

//                 <br /><br />

//                 <select
//                     value={level}
//                     onChange={(e) =>
//                         setLevel(e.target.value)
//                     }
//                 >
//                     <option value="beginner">
//                         Beginner
//                     </option>

//                     <option value="intermediate">
//                         Intermediate
//                     </option>

//                     <option value="advanced">
//                         Advanced
//                     </option>
//                 </select>

//                 <br /><br />

//                 <input
//                     type="number"
//                     value={training_days}
//                     onChange={(e) =>
//                         setTrainingDays(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <textarea
//                     value={description}
//                     onChange={(e) =>
//                         setDescription(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <input
//                     type="text"
//                     value={image}
//                     onChange={(e) =>
//                         setImage(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <button type="submit">
//                     Modifier
//                 </button>

//             </form>
//         </div>
//     );
// }



import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function EditWorkout() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [goal, setGoal] = useState("");
    const [level, setLevel] = useState("");
    const [training_days, setTrainingDays] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");

    const getWorkout = async () => {

        try {

            const res = await api.get(
                `/workouts/${id}`
            );

            const workout = res.data;

            setTitle(workout.title);
            setGoal(workout.goal);
            setLevel(workout.level);
            setTrainingDays(workout.training_days);
            setDescription(workout.description);
            setImage(workout.image);

        } catch (error) {
            console.log(error);
        }
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.put(`/workouts/${id}`, {
                title,
                goal,
                level,
                training_days,
                description,
                image
            });

            navigate("/workouts");

        } catch (error) {
            console.log(error.response?.data);
        }
    };

    useEffect(() => {
        getWorkout();
    }, []);

    return (
        <AdminLayout>

            <h1 className="page-title">Modifier Workout</h1>
            <p className="page-subtitle">Mettre à jour ce programme d'entraînement</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Titre</label>
                        <input
                            className="form-input"
                            type="text"
                            value={title}
                            onChange={(e) =>
                                setTitle(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Goal</label>
                        <select
                            className="form-select"
                            value={goal}
                            onChange={(e) =>
                                setGoal(e.target.value)
                            }
                        >
                            <option value="lose_weight">
                                Lose Weight
                            </option>

                            <option value="gain_weight">
                                Gain Weight
                            </option>

                            <option value="maintain_weight">
                                Maintain Weight
                            </option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Level</label>
                        <select
                            className="form-select"
                            value={level}
                            onChange={(e) =>
                                setLevel(e.target.value)
                            }
                        >
                            <option value="beginner">
                                Beginner
                            </option>

                            <option value="intermediate">
                                Intermediate
                            </option>

                            <option value="advanced">
                                Advanced
                            </option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Training Days</label>
                        <input
                            className="form-input"
                            type="number"
                            value={training_days}
                            onChange={(e) =>
                                setTrainingDays(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-textarea"
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Image URL</label>
                        <input
                            className="form-input"
                            type="text"
                            value={image}
                            onChange={(e) =>
                                setImage(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-actions">
                        <button className="btn btn-primary" type="submit">
                            Modifier
                        </button>
                    </div>

                </form>
            </div>
        </AdminLayout>
    );
}