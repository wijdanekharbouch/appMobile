// import { useEffect,useState } from "react";
// import { useNavigate,useParams } from "react-router-dom";
// import api from "../../services/api";

// export default function EditWorkoutPlanExercise(){

//     const {id} = useParams();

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
//         getItem();

//     },[]);

//     const getPlans = async()=>{

//         const res = await api.get('/workouts');

//         setPlans(res.data);

//     }

//     const getExercises = async()=>{

//         const res = await api.get('/exercises');

//         setExercises(res.data);

//     }

//     const getItem = async()=>{

//         const res = await api.get(
//             `/workout-plan-exercises/${id}`
//         );

//         setForm(res.data);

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

//             await api.put(
//                 `/workout-plan-exercises/${id}`,
//                 form
//             );

//             navigate('/workout-plan-exercises');

//         }catch(error){

//             console.log(error);

//         }

//     }

//     return(
//         <div>

//             <h1>Modifier Workout Plan Exercise</h1>

//             <form onSubmit={handleSubmit}>

//                 <select
//                 name="workout_plan_id"
//                 value={form.workout_plan_id}
//                 onChange={handleChange}>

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
//                 value={form.exercice_id}
//                 onChange={handleChange}>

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
//                 value={form.day_number}
//                 onChange={handleChange}
//                 />

//                 <br/><br/>

//                 <input
//                 type="number"
//                 name="sets"
//                 value={form.sets}
//                 onChange={handleChange}
//                 />

//                 <br/><br/>

//                 <input
//                 type="number"
//                 name="reps"
//                 value={form.reps}
//                 onChange={handleChange}
//                 />

//                 <br/><br/>

//                 <input
//                 type="number"
//                 name="rest_time"
//                 value={form.rest_time}
//                 onChange={handleChange}
//                 />

//                 <br/><br/>

//                 <input
//                 type="number"
//                 name="exercise_order"
//                 value={form.exercise_order}
//                 onChange={handleChange}
//                 />

//                 <br/><br/>

//                 <button type="submit">
//                     Modifier
//                 </button>

//             </form>

//         </div>
//     )
// }


import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function EditWorkoutPlanExercise() {

    const { id } = useParams();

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
        getItem();

    }, []);

    const getPlans = async () => {

        const res = await api.get('/workouts');

        setPlans(res.data);

    }

    const getExercises = async () => {

        const res = await api.get('/exercises');

        setExercises(res.data);

    }

    const getItem = async () => {

        const res = await api.get(
            `/workout-plan-exercises/${id}`
        );

        setForm(res.data);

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

            await api.put(
                `/workout-plan-exercises/${id}`,
                form
            );

            navigate('/workout-plan-exercises');

        } catch (error) {

            console.log(error);

        }

    }

    return (
        <AdminLayout>

            <h1 className="page-title">Modifier Workout Plan Exercise</h1>
            <p className="page-subtitle">Mettre à jour cette association</p>

            <div className="form-card">
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Programme</label>
                        <select
                            className="form-select"
                            name="workout_plan_id"
                            value={form.workout_plan_id}
                            onChange={handleChange}>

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
                            value={form.exercice_id}
                            onChange={handleChange}>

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
                            value={form.day_number}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Sets</label>
                        <input
                            className="form-input"
                            type="number"
                            name="sets"
                            value={form.sets}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Reps</label>
                        <input
                            className="form-input"
                            type="number"
                            name="reps"
                            value={form.reps}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Rest Time</label>
                        <input
                            className="form-input"
                            type="number"
                            name="rest_time"
                            value={form.rest_time}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Exercise Order</label>
                        <input
                            className="form-input"
                            type="number"
                            name="exercise_order"
                            value={form.exercise_order}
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
    )
}