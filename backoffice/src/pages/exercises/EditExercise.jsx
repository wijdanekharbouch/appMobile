// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import api from "../../services/api";

// export default function EditExercise() {

//     const { id } = useParams();

//     const navigate = useNavigate();

//     const [name, setName] = useState("");
//     const [description, setDescription] = useState("");
//     const [muscle_group, setMuscleGroup] = useState("");
//     const [defficulty, setDefficulty] = useState("");
//     const [type, setType] = useState("");
//     const [calories_burn, setCaloriesBurn] = useState("");
//     const [duration, setDuration] = useState("");
//     const [image, setImage] = useState("");

//     const getExercise = async () => {

//         try {

//             const res = await api.get(
//                 `/exercises/${id}`
//             );

//             const exercise = res.data;

//             setName(exercise.name);
//             setDescription(exercise.description);
//             setMuscleGroup(exercise.muscle_group);
//             setDefficulty(exercise.defficulty);
//             setType(exercise.type);
//             setCaloriesBurn(exercise.calories_burn);
//             setDuration(exercise.duration);
//             setImage(exercise.image);

//         } catch (error) {

//             console.log(error);

//         }
//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             await api.put(`/exercises/${id}`, {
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

//     useEffect(() => {
//         getExercise();
//     }, []);

//     return (

//         <div style={{ padding: "20px" }}>

//             <h1>Modifier Exercice</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     value={name}
//                     onChange={(e) =>
//                         setName(e.target.value)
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
//                     value={muscle_group}
//                     onChange={(e) =>
//                         setMuscleGroup(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <input
//                     type="text"
//                     value={defficulty}
//                     onChange={(e) =>
//                         setDefficulty(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <input
//                     type="text"
//                     value={type}
//                     onChange={(e) =>
//                         setType(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <input
//                     type="text"
//                     value={calories_burn}
//                     onChange={(e) =>
//                         setCaloriesBurn(e.target.value)
//                     }
//                 />

//                 <br /><br />

//                 <input
//                     type="text"
//                     value={duration}
//                     onChange={(e) =>
//                         setDuration(e.target.value)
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

export default function EditExercise() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [muscle_group, setMuscleGroup] = useState("");
    const [defficulty, setDefficulty] = useState("");
    const [type, setType] = useState("");
    const [calories_burn, setCaloriesBurn] = useState("");
    const [duration, setDuration] = useState("");
    const [image, setImage] = useState("");

    const getExercise = async () => {

        try {

            const res = await api.get(
                `/exercises/${id}`
            );

            const exercise = res.data;

            setName(exercise.name);
            setDescription(exercise.description);
            setMuscleGroup(exercise.muscle_group);
            setDefficulty(exercise.defficulty);
            setType(exercise.type);
            setCaloriesBurn(exercise.calories_burn);
            setDuration(exercise.duration);
            setImage(exercise.image);

        } catch (error) {

            console.log(error);

        }
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.put(`/exercises/${id}`, {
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

    useEffect(() => {
        getExercise();
    }, []);

    return (

        <AdminLayout>

            <h1 className="page-title">Modifier Exercice</h1>
            <p className="page-subtitle">Mettre à jour cet exercice</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Nom</label>
                        <input
                            className="form-input"
                            type="text"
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
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Muscle Group</label>
                        <input
                            className="form-input"
                            type="text"
                            value={muscle_group}
                            onChange={(e) =>
                                setMuscleGroup(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Difficulté</label>
                        <input
                            className="form-input"
                            type="text"
                            value={defficulty}
                            onChange={(e) =>
                                setDefficulty(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Type</label>
                        <input
                            className="form-input"
                            type="text"
                            value={type}
                            onChange={(e) =>
                                setType(e.target.value)
                            }
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Calories Burn</label>
                        <input
                            className="form-input"
                            type="text"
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