// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// export default function AddWorkoutPlanExercise(){

//     const navigate = useNavigate();

//     const [plans,setPlans] = useState([]);
//     const [exercises,setExercises] = useState([]);

//     const [form,setForm] = useState({
//         workout_plan_id:'',
//         exercice_id:'',
//         day_number:'',
//         sets:'',
//         reps:'',
//         rest_time:'',
//         exercise_order:''
//     });

//     useEffect(()=>{

//         getPlans();
//         getExercises();

//     },[]);

//     const getPlans = async()=>{

//         const res = await api.get('/workouts');

//         setPlans(res.data);

//     }

//     const getExercises = async()=>{

//         const res = await api.get('/exercises');

//         setExercises(res.data);

//     }

//     const handleChange=(e)=>{

//         setForm({
//             ...form,
//             [e.target.name]:e.target.value
//         });

//     }

//     const handleSubmit=async(e)=>{

//         e.preventDefault();

//         try{

//             await api.post(
//                 '/workout-plan-exercises',
//                 form
//             );

//             navigate('/workout-plan-exercises');

//         }catch(error){

//             console.log(error);

//         }

//     }

//     return(
//         <div>

//             <h1>Ajouter Workout Plan Exercise</h1>

//             <form onSubmit={handleSubmit}>

//                 <select
//                 name="workout_plan_id"
//                 onChange={handleChange}
//                 required>

//                     <option value="">
//                         Choisir Programme
//                     </option>

//                     {plans.map(plan=>(
//                         <option
//                         key={plan.id}
//                         value={plan.id}>
//                             {plan.title}
//                         </option>
//                     ))}

//                 </select>

//                 <br/><br/>

//                 <select
//                 name="exercice_id"
//                 onChange={handleChange}
//                 required>

//                     <option value="">
//                         Choisir Exercice
//                     </option>

//                     {exercises.map(ex=>(
//                         <option
//                         key={ex.id}
//                         value={ex.id}>
//                             {ex.name}
//                         </option>
//                     ))}

//                 </select>

//                 <br/><br/>

//                 <input
//                 type="number"
//                 name="day_number"
//                 placeholder="Jour"
//                 onChange={handleChange}
//                 />

//                 <br/><br/>

//                 <input
//                 type="number"
//                 name="sets"
//                 placeholder="Sets"
//                 onChange={handleChange}
//                 />

//                 <br/><br/>

//                 <input
//                 type="number"
//                 name="reps"
//                 placeholder="Reps"
//                 onChange={handleChange}
//                 />

//                 <br/><br/>

//                 <input
//                 type="number"
//                 name="rest_time"
//                 placeholder="Rest Time"
//                 onChange={handleChange}
//                 />

//                 <br/><br/>

//                 <input
//                 type="number"
//                 name="exercise_order"
//                 placeholder="Exercise Order"
//                 onChange={handleChange}
//                 />

//                 <br/><br/>

//                 <button type="submit">
//                     Ajouter
//                 </button>

//             </form>

//         </div>
//     )
// }




import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function AddWorkoutPlanExercise() {

    const navigate = useNavigate();

    const [plans, setPlans] = useState([]);
    const [exercises, setExercises] = useState([]);

    const [form, setForm] = useState({
        workout_plan_id: '',
        exercice_id: '',
        day_number: '',
        sets: '',
        reps: '',
        rest_time: '',
        exercise_order: ''
    });

    useEffect(() => {

        getPlans();
        getExercises();

    }, []);

    const getPlans = async () => {

        const res = await api.get('/workouts');

        setPlans(res.data);

    }

    const getExercises = async () => {

        const res = await api.get('/exercises');

        setExercises(res.data);

    }

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    }

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post(
                '/workout-plan-exercises',
                form
            );

            navigate('/workout-plan-exercises');

        } catch (error) {

            console.log(error);

        }

    }

    return (
        <AdminLayout>

            <h1 className="page-title">Ajouter Workout Plan Exercise</h1>
            <p className="page-subtitle">Associer un exercice à un jour de programme</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Programme</label>
                        <select
                            className="form-select"
                            name="workout_plan_id"
                            onChange={handleChange}
                            required>

                            <option value="">
                                Choisir Programme
                            </option>

                            {plans.map(plan => (
                                <option
                                    key={plan.id}
                                    value={plan.id}>
                                    {plan.title}
                                </option>
                            ))}

                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Exercice</label>
                        <select
                            className="form-select"
                            name="exercice_id"
                            onChange={handleChange}
                            required>

                            <option value="">
                                Choisir Exercice
                            </option>

                            {exercises.map(ex => (
                                <option
                                    key={ex.id}
                                    value={ex.id}>
                                    {ex.name}
                                </option>
                            ))}

                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Jour</label>
                        <input
                            className="form-input"
                            type="number"
                            name="day_number"
                            placeholder="Jour"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Sets</label>
                        <input
                            className="form-input"
                            type="number"
                            name="sets"
                            placeholder="Sets"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Reps</label>
                        <input
                            className="form-input"
                            type="number"
                            name="reps"
                            placeholder="Reps"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Rest Time</label>
                        <input
                            className="form-input"
                            type="number"
                            name="rest_time"
                            placeholder="Rest Time"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Exercise Order</label>
                        <input
                            className="form-input"
                            type="number"
                            name="exercise_order"
                            placeholder="Exercise Order"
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
    )
}