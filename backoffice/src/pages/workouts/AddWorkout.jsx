// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// export default function AddWorkout() {

//     const navigate = useNavigate();

//     const [title, setTitle] = useState("");
//     const [goal, setGoal] = useState("lose_weight");
//     const [level, setLevel] = useState("beginner");
//     const [training_days, setTrainingDays] = useState(3);
//     const [description, setDescription] = useState("");
//     const [image, setImage] = useState("");

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         try {

//             await api.post("/workouts", {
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

//     return (
//         <div style={{ padding: "20px" }}>
//             <h1>Ajouter Workout</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     placeholder="Titre"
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
//                     placeholder="Training Days"
//                     value={training_days}
//                     onChange={(e) =>
//                         setTrainingDays(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <textarea
//                     placeholder="Description"
//                     value={description}
//                     onChange={(e) =>
//                         setDescription(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <input
//                     type="text"
//                     placeholder="Image URL"
//                     value={image}
//                     onChange={(e) =>
//                         setImage(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <button type="submit">
//                     Ajouter
//                 </button>

//             </form>
//         </div>
//     );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function AddWorkout() {

    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [goal, setGoal] = useState("lose_weight");
    const [level, setLevel] = useState("beginner");
    const [training_days, setTrainingDays] = useState(3);
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            await api.post("/workouts", {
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

    return (
        <AdminLayout>

            <h1 className="page-title">Ajouter Workout</h1>
            <p className="page-subtitle">Créer un nouveau programme d'entraînement</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Titre</label>
                        <input
                            className="form-input"
                            type="text"
                            placeholder="Titre"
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
                            placeholder="Training Days"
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
                            placeholder="Description"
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
                            placeholder="Image URL"
                            value={image}
                            onChange={(e) =>
                                setImage(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-actions">
                        <button className="btn btn-primary" type="submit">
                            Ajouter
                        </button>
                    </div>

                </form>
            </div>
        </AdminLayout>
    );
}