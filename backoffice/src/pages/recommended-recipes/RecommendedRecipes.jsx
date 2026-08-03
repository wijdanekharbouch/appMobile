// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../../services/api";
// import Sidebar from "../../components/Sidebar";

// export default function RecommendedRecipes() {

//     const [recipes, setRecipes] = useState([]);

//     const getRecipes = async () => {
//         try {
//             const res = await api.get("/recommended-recipes");
//             setRecipes(res.data);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const deleteRecipe = async (id) => {
//         if (!window.confirm("Supprimer cette recette ?")) return;

//         try {
//             await api.delete(`/recommended-recipes/${id}`);
//             getRecipes();
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     useEffect(() => {
//         getRecipes();
//     }, []);

//     return (
//         <div style={{ padding: "20px" }}>
//             <h1>Recommended Recipes</h1>

//             <Link to="/recommended-recipes/add">
//                 <button>Ajouter une recette</button>
//             </Link>

//             <table
//                 border="1"
//                 cellPadding="10"
//                 style={{ marginTop: "20px", width: "100%" }}
//             >
//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Name</th>
//                         <th>Goal</th>
//                         <th>Meal Type</th>
//                         <th>Calories</th>
//                         <th>Protein</th>
//                         <th>Carbs</th>
//                         <th>Fats</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {recipes.map((recipe) => (
//                         <tr key={recipe.id}>
//                             <td>{recipe.id}</td>
//                             <td>{recipe.name}</td>
//                             <td>{recipe.goal}</td>
//                             <td>{recipe.meal_type}</td>
//                             <td>{recipe.calories}</td>
//                             <td>{recipe.protein}</td>
//                             <td>{recipe.carbs}</td>
//                             <td>{recipe.fats}</td>

//                             <td>
//                                 <Link
//                                     to={`/recommended-recipes/edit/${recipe.id}`}
//                                 >
//                                     <button>Edit</button>
//                                 </Link>

//                                 <button
//                                     onClick={() => deleteRecipe(recipe.id)}
//                                     style={{
//                                         marginLeft: "10px",
//                                         color: "red"
//                                     }}
//                                 >
//                                     Delete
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

export default function RecommendedRecipes() {

    const [recipes, setRecipes] = useState([]);

    const getRecipes = async () => {
        try {
            const res = await api.get("/recommended-recipes");
            setRecipes(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const deleteRecipe = async (id) => {
        if (!window.confirm("Supprimer cette recette ?")) return;

        try {
            await api.delete(`/recommended-recipes/${id}`);
            getRecipes();
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getRecipes();
    }, []);

    return (
        <AdminLayout>

            <div className="page-header-row">
                <div>
                    <h1 className="page-title">Recommended Recipes</h1>
                    <p className="page-subtitle">Gérez les recettes recommandées aux utilisateurs</p>
                </div>

                <Link to="/recommended-recipes/add">
                    <button className="btn btn-primary">+ Ajouter une recette</button>
                </Link>
            </div>

            <div className="table-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Goal</th>
                            <th>Meal Type</th>
                            <th>Calories</th>
                            <th>Protein</th>
                            <th>Carbs</th>
                            <th>Fats</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {recipes.map((recipe) => (
                            <tr key={recipe.id}>
                                <td>{recipe.id}</td>
                                <td>{recipe.name}</td>
                                <td><span className="pill">{recipe.goal}</span></td>
                                <td><span className="pill pill-muted">{recipe.meal_type}</span></td>
                                <td>{recipe.calories}</td>
                                <td>{recipe.protein}</td>
                                <td>{recipe.carbs}</td>
                                <td>{recipe.fats}</td>

                                <td>
                                    <div className="actions-cell">
                                        <Link
                                            to={`/recommended-recipes/edit/${recipe.id}`}
                                        >
                                            <button className="btn btn-secondary btn-sm">Edit</button>
                                        </Link>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deleteRecipe(recipe.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {recipes.length === 0 && (
                    <div className="table-empty">Aucune recette enregistrée</div>
                )}
            </div>
        </AdminLayout>
    );
}