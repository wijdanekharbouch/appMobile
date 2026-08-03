// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import api from "../../services/api";

// export default function EditFood() {

//     const { id } = useParams();

//     const navigate = useNavigate();

//     const [food, setFood] = useState({

//         name: "",
//         calories: "",
//         protein: "",
//         carbs: "",
//         fats: "",
//         portion: "",
//         unit: "",
//         reference_portion: ""

//     });

//     const getFood = async () => {

//         try {

//             const res = await api.get(`/foods/${id}`);

//             setFood(res.data);

//         } catch (error) {

//             console.log(error);

//         }
//     }

//     useEffect(() => {

//         getFood();

//     }, []);

//     const handleChange = (e) => {

//         setFood({
//             ...food,
//             [e.target.name]: e.target.value
//         });

//     }

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             await api.put(`/foods/${id}`, food);

//             alert("Food updated");

//             navigate("/foods");

//         } catch (error) {

//             console.log(error);

//         }
//     }

//     return (

//         <div>

//             <h1>Edit Food</h1>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     name="name"
//                     value={food.name}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="calories"
//                     value={food.calories}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="protein"
//                     value={food.protein}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="carbs"
//                     value={food.carbs}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="number"
//                     name="fats"
//                     value={food.fats}
//                     onChange={handleChange}
//                 />

//                 <br /><br />
//                 <input
//                     type="text"
//                     name="portion"
//                     value={food.portion}
//                     onChange={handleChange}
//                 />

// <br /><br />
//                 <input
//                     type="number"
//                     name="reference_portion"
//                     value={food.reference_portion}
//                     onChange={handleChange}
//                 />

// <br /><br />
//                 <input
//                     type="text"
//                     name="unit"
//                     value={food.unit}
//                     onChange={handleChange}
//                 />

//                 <button type="submit">

//                     Update

//                 </button>

//             </form>

//         </div>

//     );
// }




import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function EditFood() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [food, setFood] = useState({

        name: "",
        calories: "",
        protein: "",
        carbs: "",
        fats: "",
        portion: "",
        unit: "",
        reference_portion: ""

    });

    const getFood = async () => {

        try {

            const res = await api.get(`/foods/${id}`);

            setFood(res.data);

        } catch (error) {

            console.log(error);

        }
    }

    useEffect(() => {

        getFood();

    }, []);

    const handleChange = (e) => {

        setFood({
            ...food,
            [e.target.name]: e.target.value
        });

    }

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.put(`/foods/${id}`, food);

            alert("Food updated");

            navigate("/foods");

        } catch (error) {

            console.log(error);

        }
    }

    return (

        <AdminLayout>

            <h1 className="page-title">Edit Food</h1>
            <p className="page-subtitle">Modifier les informations de l'aliment</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Food Name</label>
                        <input
                            className="form-input"
                            type="text"
                            name="name"
                            value={food.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Calories</label>
                        <input
                            className="form-input"
                            type="number"
                            name="calories"
                            value={food.calories}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Protein</label>
                        <input
                            className="form-input"
                            type="number"
                            name="protein"
                            value={food.protein}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Carbs</label>
                        <input
                            className="form-input"
                            type="number"
                            name="carbs"
                            value={food.carbs}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Fats</label>
                        <input
                            className="form-input"
                            type="number"
                            name="fats"
                            value={food.fats}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Portion</label>
                        <input
                            className="form-input"
                            type="text"
                            name="portion"
                            value={food.portion}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Reference Portion</label>
                        <input
                            className="form-input"
                            type="number"
                            name="reference_portion"
                            value={food.reference_portion}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Unit</label>
                        <input
                            className="form-input"
                            type="text"
                            name="unit"
                            value={food.unit}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-actions">
                        <button className="btn btn-primary" type="submit">
                            Update
                        </button>
                    </div>

                </form>
            </div>

        </AdminLayout>

    );
}