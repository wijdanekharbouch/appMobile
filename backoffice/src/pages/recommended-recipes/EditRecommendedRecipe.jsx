// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import api from "../../services/api";

// export default function EditRecommendedRecipe() {

//     const { id } = useParams();

//     const navigate = useNavigate();

//     const [form, setForm] = useState({
//         name: "",
//         description: "",
//         goal: "",
//         meal_type: "",
//         calories: "",
//         protein: "",
//         carbs: "",
//         fats: "",
//         image: ""
//     });

//     const getRecipe = async () => {

//         try {

//             const res = await api.get(
//                 `/recommended-recipes/${id}`
//             );

//             setForm(res.data);

//         } catch (error) {
//             console.log(error);
//         }
//     };

//     useEffect(() => {
//         getRecipe();
//     }, []);

//     const handleChange = (e) => {
//         setForm({
//             ...form,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             await api.put(
//                 `/recommended-recipes/${id}`,
//                 form
//             );

//             navigate("/recommended-recipes");

//         } catch (error) {
//             console.log(error);
//         }
//     };

//     return (
//         <div style={{ padding: "20px" }}>

//             <h1>Edit Recommended Recipe</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     name="name"
//                     value={form.name}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <textarea
//                     name="description"
//                     value={form.description}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <select
//                     name="goal"
//                     value={form.goal}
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
//                     value={form.meal_type}
//                     onChange={handleChange}
//                 >
//                     <option value="breakfast">
//                         Breakfast
//                     </option>

//                     <option value="lunch">
//                         Lunch
//                     </option>

//                     <option value="dinner">
//                         Dinner
//                     </option>

//                     <option value="snack">
//                         Snack
//                     </option>
//                 </select>

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="calories"
//                     value={form.calories}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="protein"
//                     value={form.protein}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="carbs"
//                     value={form.carbs}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="fats"
//                     value={form.fats}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="text"
//                     name="image"
//                     value={form.image || ""}
//                     onChange={handleChange}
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

export default function EditRecommendedRecipe() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        description: "",
        goal: "",
        meal_type: "",
        calories: "",
        protein: "",
        carbs: "",
        fats: "",
        image: ""
    });

    const getRecipe = async () => {

        try {

            const res = await api.get(
                `/recommended-recipes/${id}`
            );

            setForm(res.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getRecipe();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.put(
                `/recommended-recipes/${id}`,
                form
            );

            navigate("/recommended-recipes");

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <AdminLayout>

            <h1 className="page-title">Edit Recommended Recipe</h1>
            <p className="page-subtitle">Mettre à jour cette recette recommandée</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Name</label>
                        <input
                            className="form-input"
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-textarea"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Goal</label>
                        <select
                            className="form-select"
                            name="goal"
                            value={form.goal}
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
                            value={form.meal_type}
                            onChange={handleChange}
                        >
                            <option value="breakfast">
                                Breakfast
                            </option>

                            <option value="lunch">
                                Lunch
                            </option>

                            <option value="dinner">
                                Dinner
                            </option>

                            <option value="snack">
                                Snack
                            </option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Calories</label>
                        <input
                            className="form-input"
                            type="number"
                            name="calories"
                            value={form.calories}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Protein</label>
                        <input
                            className="form-input"
                            type="number"
                            name="protein"
                            value={form.protein}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Carbs</label>
                        <input
                            className="form-input"
                            type="number"
                            name="carbs"
                            value={form.carbs}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Fats</label>
                        <input
                            className="form-input"
                            type="number"
                            name="fats"
                            value={form.fats}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Image</label>
                        <input
                            className="form-input"
                            type="text"
                            name="image"
                            value={form.image || ""}
                            onChange={handleChange}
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