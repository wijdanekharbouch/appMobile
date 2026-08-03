// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import api from "../../services/api";

// export default function EditMealPlan() {

//   const { id } = useParams();

//   const navigate = useNavigate();

//   const [title, setTitle] = useState("");
//   const [goal, setGoal] = useState("");
//   const [level, setLevel] = useState("");

//   useEffect(() => {

//     const loadMealPlan = async () => {

//       const res = await api.get(`/meal-plans/${id}`);

//       setTitle(res.data.title);
//       setGoal(res.data.goal);
//       setLevel(res.data.level);
//     };

//     loadMealPlan();

//   }, [id]);

//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     await api.put(`/meal-plans/${id}`, {
//       title,
//       goal,
//       level
//     });

//     navigate("/meal-plans");
//   };

//   return (
//     <div>

//       <h1>Edit Meal Plan</h1>

//       <form onSubmit={handleSubmit}>

//         <input
//           value={title}
//           onChange={(e)=>setTitle(e.target.value)}
//         />

//         <br /><br />

//         <select
//           value={goal}
//           onChange={(e)=>setGoal(e.target.value)}
//         >
//           <option value="lose_weight">Lose Weight</option>
//           <option value="gain_weight">Gain Weight</option>
//           <option value="maintain_weight">Maintain Weight</option>
//         </select>

//         <br /><br />

//         <select
//           value={level}
//           onChange={(e)=>setLevel(e.target.value)}
//         >
//           <option value="beginner">Beginner</option>
//           <option value="intermediate">Intermediate</option>
//           <option value="advanced">Advanced</option>
//         </select>

//         <br /><br />

//         <button type="submit">
//           Update
//         </button>

//       </form>

//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function EditMealPlan() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");

  useEffect(() => {

    const loadMealPlan = async () => {

      const res = await api.get(`/meal-plans/${id}`);

      setTitle(res.data.title);
      setGoal(res.data.goal);
      setLevel(res.data.level);
    };

    loadMealPlan();

  }, [id]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    await api.put(`/meal-plans/${id}`, {
      title,
      goal,
      level
    });

    navigate("/meal-plans");
  };

  return (
    <AdminLayout>

      <h1 className="page-title">Edit Meal Plan</h1>
      <p className="page-subtitle">Mettre à jour ce plan alimentaire</p>

      <div className="form-card">
        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Goal</label>
            <select
              className="form-select"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            >
              <option value="lose_weight">Lose Weight</option>
              <option value="gain_weight">Gain Weight</option>
              <option value="maintain_weight">Maintain Weight</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Level</label>
            <select
              className="form-select"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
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