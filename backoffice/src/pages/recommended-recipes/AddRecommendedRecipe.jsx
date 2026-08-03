// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// export default function AddRecommendedRecipe() {

//     const navigate = useNavigate();

//     const [form, setForm] = useState({
//         name: "",
//         description: "",
//         goal: "lose_weight",
//         meal_type: "breakfast",
//         calories: "",
//         protein: "",
//         carbs: "",
//         fats: "",
//         image: ""
//     });

//     const handleChange = (e) => {
//         setForm({
//             ...form,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         try {

//             await api.post("/recommended-recipes", form);

//             navigate("/recommended-recipes");

//         } catch (error) {
//             console.log(error);
//         }
//     };

//     return (
//         <div style={{ padding: "20px" }}>
//             <h1>Add Recommended Recipe</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     name="name"
//                     placeholder="Recipe Name"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <textarea
//                     name="description"
//                     placeholder="Description"
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <select
//                     name="goal"
//                     onChange={handleChange}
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
//                     name="meal_type"
//                     onChange={handleChange}
//                 >
//                     <option value="breakfast">Breakfast</option>
//                     <option value="lunch">Lunch</option>
//                     <option value="dinner">Dinner</option>
//                     <option value="snack">Snack</option>
//                 </select>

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
//                     name="image"
//                     placeholder="Image URL"
//                     onChange={handleChange}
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

export default function AddRecommendedRecipe() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        description: "",
        goal: "lose_weight",
        meal_type: "breakfast",
        calories: "",
        protein: "",
        carbs: "",
        fats: "",
        image: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            await api.post("/recommended-recipes", form);

            navigate("/recommended-recipes");

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <AdminLayout>
            <h1 className="page-title">Add Recommended Recipe</h1>
            <p className="page-subtitle">Créer une nouvelle recette recommandée</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Recipe Name</label>
                        <input
                            className="form-input"
                            type="text"
                            name="name"
                            placeholder="Recipe Name"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-textarea"
                            name="description"
                            placeholder="Description"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Goal</label>
                        <select
                            className="form-select"
                            name="goal"
                            onChange={handleChange}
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
                        <label className="form-label">Meal Type</label>
                        <select
                            className="form-select"
                            name="meal_type"
                            onChange={handleChange}
                        >
                            <option value="breakfast">Breakfast</option>
                            <option value="lunch">Lunch</option>
                            <option value="dinner">Dinner</option>
                            <option value="snack">Snack</option>
                        </select>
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
                        <label className="form-label">Image URL</label>
                        <input
                            className="form-input"
                            type="text"
                            name="image"
                            placeholder="Image URL"
                            onChange={handleChange}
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