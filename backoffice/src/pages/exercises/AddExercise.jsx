// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// export default function AddExercise() {

//     const navigate = useNavigate();

//     const [name, setName] = useState("");
//     const [description, setDescription] = useState("");
//     const [muscle_group, setMuscleGroup] = useState("Chest");
//     const [defficulty, setDefficulty] = useState("Beginner");
//     const [type, setType] = useState("Strength");
//     const [calories_burn, setCaloriesBurn] = useState("");
//     const [duration, setDuration] = useState("");
//     const [image, setImage] = useState("");

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             await api.post("/exercises", {
//                 name,
//                 description,
//                 muscle_group,
//                 defficulty,
//                 type,
//                 calories_burn,
//                 duration,
//                 image
//             });

//             navigate("/exercises");

//         } catch (error) {

//             console.log(error.response?.data);

//         }
//     };

//     return (

//         <div style={{ padding: "20px" }}>

//             <h1>Ajouter Exercice</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     placeholder="Nom"
//                     value={name}
//                     onChange={(e) =>
//                         setName(e.target.value)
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

//                 <select
//                     value={muscle_group}
//                     onChange={(e) =>
//                         setMuscleGroup(e.target.value)
//                     }
//                 >
//                     <option value="Chest">Chest</option>
//                     <option value="Back">Back</option>
//                     <option value="Shoulders">Shoulders</option>
//                     <option value="Biceps">Biceps</option>
//                     <option value="Triceps">Triceps</option>
//                     <option value="Legs">Legs</option>
//                     <option value="Abs">Abs</option>
//                     <option value="Cardio">Cardio</option>
//                 </select>

//                 <br /><br />

//                 <select
//                     value={defficulty}
//                     onChange={(e) =>
//                         setDefficulty(e.target.value)
//                     }
//                 >
//                     <option value="Beginner">
//                         Beginner
//                     </option>

//                     <option value="Intermediate">
//                         Intermediate
//                     </option>

//                     <option value="Advanced">
//                         Advanced
//                     </option>
//                 </select>

//                 <br /><br />

//                 <select
//                     value={type}
//                     onChange={(e) =>
//                         setType(e.target.value)
//                     }
//                 >
//                     <option value="Strength">
//                         Strength
//                     </option>

//                     <option value="Cardio">
//                         Cardio
//                     </option>

//                     <option value="Stretching">
//                         Stretching
//                     </option>
//                 </select>

//                 <br /><br />

//                 <input
//                     type="text"
//                     placeholder="Calories Burn"
//                     value={calories_burn}
//                     onChange={(e) =>
//                         setCaloriesBurn(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <input
//                     type="text"
//                     placeholder="Duration"
//                     value={duration}
//                     onChange={(e) =>
//                         setDuration(e.target.value)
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

export default function AddExercise() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [muscle_group, setMuscleGroup] = useState("Chest");
    const [defficulty, setDefficulty] = useState("Beginner");
    const [type, setType] = useState("Strength");
    const [calories_burn, setCaloriesBurn] = useState("");
    const [duration, setDuration] = useState("");
    const [image, setImage] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post("/exercises", {
                name,
                description,
                muscle_group,
                defficulty,
                type,
                calories_burn,
                duration,
                image
            });

            navigate("/exercises");

        } catch (error) {

            console.log(error.response?.data);

        }
    };

    return (

        <AdminLayout>

            <h1 className="page-title">Ajouter Exercice</h1>
            <p className="page-subtitle">Créer un nouvel exercice dans la bibliothèque</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Nom</label>
                        <input
                            className="form-input"
                            type="text"
                            placeholder="Nom"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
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
                        <label className="form-label">Muscle Group</label>
                        <select
                            className="form-select"
                            value={muscle_group}
                            onChange={(e) =>
                                setMuscleGroup(e.target.value)
                            }
                        >
                            <option value="Chest">Chest</option>
                            <option value="Back">Back</option>
                            <option value="Shoulders">Shoulders</option>
                            <option value="Biceps">Biceps</option>
                            <option value="Triceps">Triceps</option>
                            <option value="Legs">Legs</option>
                            <option value="Abs">Abs</option>
                            <option value="Cardio">Cardio</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Difficulté</label>
                        <select
                            className="form-select"
                            value={defficulty}
                            onChange={(e) =>
                                setDefficulty(e.target.value)
                            }
                        >
                            <option value="Beginner">
                                Beginner
                            </option>

                            <option value="Intermediate">
                                Intermediate
                            </option>

                            <option value="Advanced">
                                Advanced
                            </option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Type</label>
                        <select
                            className="form-select"
                            value={type}
                            onChange={(e) =>
                                setType(e.target.value)
                            }
                        >
                            <option value="Strength">
                                Strength
                            </option>

                            <option value="Cardio">
                                Cardio
                            </option>

                            <option value="Stretching">
                                Stretching
                            </option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Calories Burn</label>
                        <input
                            className="form-input"
                            type="text"
                            placeholder="Calories Burn"
                            value={calories_burn}
                            onChange={(e) =>
                                setCaloriesBurn(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Duration</label>
                        <input
                            className="form-input"
                            type="text"
                            placeholder="Duration"
                            value={duration}
                            onChange={(e) =>
                                setDuration(e.target.value)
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