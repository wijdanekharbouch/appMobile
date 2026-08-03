// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// export default function AddMealPlan() {

//   const navigate = useNavigate();

//   const [title, setTitle] = useState("");
//   const [goal, setGoal] = useState("");
//   const [level, setLevel] = useState("");

//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     await api.post("/meal-plans", {
//       title,
//       goal,
//       level
//     });

//     navigate("/meal-plans");
//   };

//   return (
//     <div>

//       <h1>Add Meal Plan</h1>

//       <form onSubmit={handleSubmit}>

//         <input
//           placeholder="Title"
//           value={title}
//           onChange={(e)=>setTitle(e.target.value)}
//         />

//         <br /><br />

//         <select
//           value={goal}
//           onChange={(e)=>setGoal(e.target.value)}
//         >
//           <option value="">Goal</option>
//           <option value="lose_weight">Lose Weight</option>
//           <option value="gain_weight">Gain Weight</option>
//           <option value="maintain_weight">Maintain Weight</option>
//         </select>

//         <br /><br />

//         <select
//           value={level}
//           onChange={(e)=>setLevel(e.target.value)}
//         >
//           <option value="">Level</option>
//           <option value="beginner">Beginner</option>
//           <option value="intermediate">Intermediate</option>
//           <option value="advanced">Advanced</option>
//         </select>

//         <br /><br />

//         <button type="submit">
//           Save
//         </button>

//       </form>

//     </div>
//   );
// }



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function AddMealPlan() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    await api.post("/meal-plans", {
      title,
      goal,
      level
    });

    navigate("/meal-plans");
  };

  return (
    <AdminLayout>

      <h1 className="page-title">Add Meal Plan</h1>
      <p className="page-subtitle">Créer un nouveau plan alimentaire</p>

      <div className="form-card">
        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              className="form-input"
              placeholder="Title"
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
              <option value="">Goal</option>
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
              <option value="">Level</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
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