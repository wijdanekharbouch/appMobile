// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../../services/api";

// export default function MealPlans() {

//   const [mealPlans, setMealPlans] = useState([]);

//   const getMealPlans = async () => {
//     const res = await api.get("/meal-plans");
//     setMealPlans(res.data);
//   };

//   const deleteMealPlan = async (id) => {

//     if(!window.confirm("Delete this meal plan ?"))
//       return;

//     await api.delete(`/meal-plans/${id}`);

//     getMealPlans();
//   };

//   useEffect(() => {
//     getMealPlans();
//   }, []);

//   return (
//     <div>
//       <h1>Meal Plans</h1>

//       <Link to="/meal-plans/add">
//         Add Meal Plan
//       </Link>

//       <table border="1" width="100%">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Title</th>
//             <th>Goal</th>
//             <th>Level</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>

//           {mealPlans.map(plan => (

//             <tr key={plan.id}>
//               <td>{plan.id}</td>
//               <td>{plan.title}</td>
//               <td>{plan.goal}</td>
//               <td>{plan.level}</td>

//               <td>

//                 <Link
//                   to={`/meal-plans/edit/${plan.id}`}
//                 >
//                   Edit
//                 </Link>

//                 {" "}

//                 <button
//                   onClick={() => deleteMealPlan(plan.id)}
//                 >
//                   Delete
//                 </button>

//               </td>
//             </tr>

//           ))}

//         </tbody>
//       </table>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function MealPlans() {

  const [mealPlans, setMealPlans] = useState([]);

  const getMealPlans = async () => {
    const res = await api.get("/meal-plans");
    setMealPlans(res.data);
  };

  const deleteMealPlan = async (id) => {

    if (!window.confirm("Delete this meal plan ?"))
      return;

    await api.delete(`/meal-plans/${id}`);

    getMealPlans();
  };

  useEffect(() => {
    getMealPlans();
  }, []);

  return (
    <AdminLayout>

      <div className="page-header-row">
        <div>
          <h1 className="page-title">Meal Plans</h1>
          <p className="page-subtitle">Gérez les plans alimentaires</p>
        </div>

        <Link to="/meal-plans/add">
          <button className="btn btn-primary">+ Add Meal Plan</button>
        </Link>
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Goal</th>
              <th>Level</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {mealPlans.map(plan => (

              <tr key={plan.id}>
                <td>{plan.id}</td>
                <td>{plan.title}</td>
                <td><span className="pill">{plan.goal}</span></td>
                <td><span className="pill pill-muted">{plan.level}</span></td>

                <td>
                  <div className="actions-cell">
                    <Link
                      to={`/meal-plans/edit/${plan.id}`}
                    >
                      <button className="btn btn-secondary btn-sm">Edit</button>
                    </Link>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteMealPlan(plan.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>

            ))}

          </tbody>
        </table>

        {mealPlans.length === 0 && (
          <div className="table-empty">Aucun plan alimentaire enregistré</div>
        )}
      </div>
    </AdminLayout>
  );
}