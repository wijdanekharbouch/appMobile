// import { useEffect, useState } from "react";
// import AdminLayout from "../layouts/AdminLayout";
// import api from "../services/api";

// export default function Dashboard() {

//     const [stats, setStats] = useState(null);

//     const getStats = async () => {

//         try {

//             const res = await api.get("/admin/dashboard");

//             setStats(res.data);

//         } catch (error) {

//             console.log(error);

//         }

//     };

//     useEffect(() => {

//         getStats();

//     }, []);

//     return (

//         <AdminLayout>

//             <h1>Dashboard</h1>

//             <div
//                 style={{
//                     display: "grid",
//                     gridTemplateColumns:
//                         "repeat(auto-fit,minmax(220px,1fr))",
//                     gap: "20px",
//                     marginTop: "20px"
//                 }}
//             >

//                 <div className="card">
//                     <h2>{stats?.users || 0}</h2>
//                     <p>Total Users</p>
//                 </div>

//                 <div className="card">
//                     <h2>{stats?.foods || 0}</h2>
//                     <p>Total Foods</p>
//                 </div>

//                 <div className="card">
//                     <h2>{stats?.exercises || 0}</h2>
//                     <p>Total Exercises</p>
//                 </div>

//                 <div className="card">
//                     <h2>{stats?.workouts || 0}</h2>
//                     <p>Total Workout Plans</p>
//                 </div>

//                 <div className="card">
//                     <h2>{stats?.mealPlans || 0}</h2>
//                     <p>Total Meal Plans</p>
//                 </div>

//                 <div className="card">
//                     <h2>
//                         {stats?.recommendedRecipes || 0}
//                     </h2>

//                     <p>Recommended Recipes</p>
//                 </div>

//             </div>

//         </AdminLayout>

//     );
// }




import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import api from "../services/api";

export default function Dashboard() {

    const [stats, setStats] = useState(null);

    const getStats = async () => {

        try {

            const res = await api.get("/admin/dashboard");

            setStats(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        getStats();

    }, []);

    return (

        <AdminLayout>

            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">Vue d'ensemble de la plateforme Sehtifit</p>

            <div className="stats-grid">

                <div className="card">
                    <h2>{stats?.users || 0}</h2>
                    <p>Total Users</p>
                </div>

                <div className="card">
                    <h2>{stats?.foods || 0}</h2>
                    <p>Total Foods</p>
                </div>

                <div className="card">
                    <h2>{stats?.exercises || 0}</h2>
                    <p>Total Exercises</p>
                </div>

                <div className="card">
                    <h2>{stats?.workouts || 0}</h2>
                    <p>Total Workout Plans</p>
                </div>

                <div className="card">
                    <h2>{stats?.mealPlans || 0}</h2>
                    <p>Total Meal Plans</p>
                </div>

                <div className="card">
                    <h2>
                        {stats?.recommendedRecipes || 0}
                    </h2>

                    <p>Recommended Recipes</p>
                </div>

            </div>

        </AdminLayout>

    );
}