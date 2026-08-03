// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// export default function AddFood() {

//     const navigate = useNavigate();

//     const [food, setFood] = useState({

//         name: "",
//         calories: "",
//         protein: "",
//         carbs: "",
//         fats: "",
//         portion: "",
//         unit: "g",
//         reference_portion: ""

//     });

//     const handleChange = (e) => {

//         setFood({
//             ...food,
//             [e.target.name]: e.target.value
//         });

//     }

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             await api.post("/foods", food);

//             alert("Food ajouté");

//             navigate("/foods");

//         } catch (error) {

//             console.log(error);

//         }
//     }

//     return (

//         <div>

//             <h1>Add Food</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     name="name"
//                     placeholder="Food Name"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="calories"
//                     placeholder="Calories"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="protein"
//                     placeholder="Protein"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="carbs"
//                     placeholder="Carbs"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="fats"
//                     placeholder="Fats"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="text"
//                     name="portion"
//                     placeholder="Portion"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="reference_portion"
//                     placeholder="Reference Portion"
//                     onChange={handleChange}
//                 />

//                 <br /><br />
//                 <input
//                     type="text"
//                     name="unit"
//                     placeholder="unit"
//                     onChange={handleChange}
//                 />
//                 <br/><br/>

//                 <button type="submit">

//                     Save

//                 </button>

//             </form>

//         </div>

//     );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function AddFood() {

    const navigate = useNavigate();

    const [food, setFood] = useState({

        name: "",
        calories: "",
        protein: "",
        carbs: "",
        fats: "",
        portion: "",
        unit: "g",
        reference_portion: ""

    });

    const handleChange = (e) => {

        setFood({
            ...food,
            [e.target.name]: e.target.value
        });

    }

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post("/foods", food);

            alert("Food ajouté");

            navigate("/foods");

        } catch (error) {

            console.log(error);

        }
    }

    return (

        <AdminLayout>

            <h1 className="page-title">Add Food</h1>
            <p className="page-subtitle">Créer un nouvel aliment</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Food Name</label>
                        <input
                            className="form-input"
                            type="text"
                            name="name"
                            placeholder="Food Name"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Calories</label>
                        <input
                            className="form-input"
                            type="number"
                            name="calories"
                            placeholder="Calories"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Protein</label>
                        <input
                            className="form-input"
                            type="number"
                            name="protein"
                            placeholder="Protein"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Carbs</label>
                        <input
                            className="form-input"
                            type="number"
                            name="carbs"
                            placeholder="Carbs"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Fats</label>
                        <input
                            className="form-input"
                            type="number"
                            name="fats"
                            placeholder="Fats"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Portion</label>
                        <input
                            className="form-input"
                            type="text"
                            name="portion"
                            placeholder="Portion"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Reference Portion</label>
                        <input
                            className="form-input"
                            type="number"
                            name="reference_portion"
                            placeholder="Reference Portion"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Unit</label>
                        <input
                            className="form-input"
                            type="text"
                            name="unit"
                            placeholder="unit"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-actions">
                        <button className="btn btn-primary" type="submit">
                            Save
                        </button>
                    </div>

                </form>
            </div>

        </AdminLayout>

    );
}